/*
 * Google Sheets — where the website's forms are saved. Server-only: imported by the API routes.
 *
 * .env.local (or the host's environment variables):
 *   GOOGLE_SHEET_ID         the spreadsheet's ID (or its full URL)
 *   GOOGLE_CLIENT_EMAIL     the service account's email
 *   GOOGLE_PRIVATE_KEY      the service account's private key, with \n for line breaks
 * The older NEXT_PUBLIC_GOOGLE_* names still work, but rename them: anything NEXT_PUBLIC_ can
 * end up in the browser. Share the spreadsheet with the service account's email as an Editor.
 *
 * Each form writes to its own tab, created on first use with a bold, frozen header row.
 */
import { auth, sheets } from "@googleapis/sheets";

const TIMEOUT = 10_000;

/** Server-side variables, falling back to the legacy NEXT_PUBLIC_ names */
const env = (name) => (process.env[name] || process.env[`NEXT_PUBLIC_${name}`] || "").trim();

/** An error with a status for the response, a message for the parent and a note for the logs */
export class FormError extends Error {
  constructor(status, publicMessage, logMessage = publicMessage, { retryAfter } = {}) {
    super(logMessage);
    this.status = status;
    this.publicMessage = publicMessage;
    this.retryAfter = retryAfter;
  }
}

const UNAVAILABLE = "Online forms aren’t available right now. Please call or visit the school office.";

function readConfig() {
  const idOrUrl = env("GOOGLE_SHEET_ID");
  const spreadsheetId = idOrUrl.match(/\/d\/([\w-]+)/)?.[1] ?? idOrUrl;
  const clientEmail = env("GOOGLE_CLIENT_EMAIL");
  const privateKey = env("GOOGLE_PRIVATE_KEY")
    .replace(/^(['"])([\s\S]*)\1$/, "$2") // pasted with its quotes
    .replace(/\\n/g, "\n");

  const missing = [
    !spreadsheetId && "GOOGLE_SHEET_ID",
    !clientEmail && "GOOGLE_CLIENT_EMAIL",
    !privateKey && "GOOGLE_PRIVATE_KEY",
  ].filter(Boolean);

  if (missing.length) {
    throw new FormError(503, UNAVAILABLE, `[sheets] Missing environment variables: ${missing.join(", ")}`);
  }
  if (!privateKey.includes("BEGIN PRIVATE KEY")) {
    throw new FormError(
      503,
      UNAVAILABLE,
      "[sheets] GOOGLE_PRIVATE_KEY doesn't look like a PEM key (-----BEGIN PRIVATE KEY----- …)",
    );
  }
  return { spreadsheetId, clientEmail, privateKey };
}

// One API client per credential set, reused across requests
let cached;
function getApi(config) {
  const key = `${config.clientEmail}:${config.spreadsheetId}`;
  if (cached?.key !== key) {
    const client = new auth.GoogleAuth({
      credentials: { client_email: config.clientEmail, private_key: config.privateKey },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    cached = { key, api: sheets({ version: "v4", auth: client }) };
  }
  return cached.api;
}

/** 'Admissions' → "'Admissions'" for A1 ranges */
const quote = (tab) => `'${tab.replace(/'/g, "''")}'`;

const readyTabs = new Set();

/** Makes sure the tab exists and has its header row — once per server instance */
async function ensureTab(api, spreadsheetId, tab, headers) {
  const cacheKey = `${spreadsheetId}:${tab}`;
  if (readyTabs.has(cacheKey)) return;

  const { data } = await api.spreadsheets.get(
    { spreadsheetId, fields: "sheets.properties(sheetId,title)" },
    { timeout: TIMEOUT },
  );
  const existing = data.sheets?.find((sheet) => sheet.properties?.title === tab);
  let sheetId = existing?.properties?.sheetId;
  let needsHeader = !existing;

  if (!existing) {
    try {
      const created = await api.spreadsheets.batchUpdate(
        {
          spreadsheetId,
          requestBody: {
            requests: [{ addSheet: { properties: { title: tab, gridProperties: { frozenRowCount: 1 } } } }],
          },
        },
        { timeout: TIMEOUT },
      );
      sheetId = created.data.replies?.[0]?.addSheet?.properties?.sheetId;
    } catch (error) {
      // Another request created it a moment ago
      if (!/already exists/i.test(error?.message ?? "")) throw error;
    }
  } else {
    const head = await api.spreadsheets.values.get({ spreadsheetId, range: `${quote(tab)}!1:1` }, { timeout: TIMEOUT });
    needsHeader = !head.data.values?.length;
  }

  if (needsHeader) {
    await api.spreadsheets.values.update(
      {
        spreadsheetId,
        range: `${quote(tab)}!A1`,
        valueInputOption: "RAW",
        requestBody: { values: [headers] },
      },
      { timeout: TIMEOUT },
    );
    if (sheetId !== undefined) {
      await api.spreadsheets
        .batchUpdate(
          {
            spreadsheetId,
            requestBody: {
              requests: [
                {
                  repeatCell: {
                    range: { sheetId, startRowIndex: 0, endRowIndex: 1 },
                    cell: {
                      userEnteredFormat: {
                        textFormat: { bold: true },
                        backgroundColor: { red: 0.9, green: 0.94, blue: 0.92 },
                      },
                    },
                    fields: "userEnteredFormat(textFormat,backgroundColor)",
                  },
                },
                {
                  updateSheetProperties: {
                    properties: { sheetId, gridProperties: { frozenRowCount: 1 } },
                    fields: "gridProperties.frozenRowCount",
                  },
                },
              ],
            },
          },
          { timeout: TIMEOUT },
        )
        .catch((error) => console.warn("[sheets] Couldn't style the header row:", error?.message)); // cosmetic only
    }
  }

  readyTabs.add(cacheKey);
}

/** Turns whatever Google (or the network) threw into a FormError */
function toFormError(error, clientEmail) {
  if (error instanceof FormError) return error;

  const status = error?.status ?? error?.response?.status ?? (typeof error?.code === "number" ? error.code : 0);
  const code = typeof error?.code === "string" ? error.code : "";
  const message = error?.response?.data?.error?.message || error?.message || String(error);
  const log = (note) => `[sheets] ${note} — ${message}`;

  if (/DECODER|PEM|private key|asn1|invalid_grant|invalid_client|Invalid JWT|account not found/i.test(message)) {
    return new FormError(
      503,
      UNAVAILABLE,
      log("Google rejected the credentials: check GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY"),
    );
  }
  if (
    ["TimeoutError", "AbortError", "ETIMEDOUT", "ECONNABORTED", "ESOCKETTIMEDOUT"].includes(code) ||
    /timed? ?out/i.test(message)
  ) {
    return new FormError(504, "The connection timed out while saving your form. Please try again.", log("Timed out"));
  }
  if (["ENOTFOUND", "EAI_AGAIN", "ECONNRESET", "ECONNREFUSED", "EPIPE"].includes(code)) {
    return new FormError(
      502,
      "We couldn’t reach our records service. Please try again in a moment.",
      log(`Network error ${code}`),
    );
  }
  if (status === 401) {
    return new FormError(503, UNAVAILABLE, log("Unauthorised: check the service account credentials"));
  }
  if (status === 403) {
    const note = /has not been used|is disabled|SERVICE_DISABLED/i.test(message)
      ? "The Google Sheets API is disabled: enable it in the service account's Google Cloud project"
      : `No access: share the spreadsheet with ${clientEmail} as an Editor`;
    return new FormError(503, UNAVAILABLE, log(note));
  }
  if (status === 404) {
    return new FormError(503, UNAVAILABLE, log("Spreadsheet not found: check GOOGLE_SHEET_ID"));
  }
  if (status === 429) {
    return new FormError(
      503,
      "We’re receiving a lot of forms right now. Please try again in a minute.",
      log("Rate limited by Google"),
      { retryAfter: 60 },
    );
  }
  if (status >= 500) {
    return new FormError(
      502,
      "Our records service is having a problem. Please try again in a few minutes.",
      log(`Google error ${status}`),
    );
  }
  return new FormError(
    500,
    "Something went wrong while saving your form. Please try again.",
    log(`Unexpected error ${status || code}`),
  );
}

const isMissingRange = (error) =>
  /Unable to parse range|not found/i.test(error?.message ?? "") && (error?.status ?? 0) === 400;

/**
 * Appends one row to a tab — creating the tab and its header row if needed. Values are
 * stored exactly as given (RAW), so nothing a visitor types is run as a formula.
 */
export async function appendRow({ tab, headers, row }) {
  const config = readConfig();
  const api = getApi(config);

  const append = async () => {
    await ensureTab(api, config.spreadsheetId, tab, headers);
    await api.spreadsheets.values.append(
      {
        spreadsheetId: config.spreadsheetId,
        range: `${quote(tab)}!A1`,
        valueInputOption: "RAW",
        insertDataOption: "INSERT_ROWS",
        requestBody: { values: [row] },
      },
      { timeout: TIMEOUT },
    );
  };

  try {
    await append();
  } catch (error) {
    // The tab was renamed or deleted after this server first saw it: set it up again, once
    if (isMissingRange(error)) {
      readyTabs.delete(`${config.spreadsheetId}:${tab}`);
      try {
        await append();
        return;
      } catch (retryError) {
        throw toFormError(retryError, config.clientEmail);
      }
    }
    throw toFormError(error, config.clientEmail);
  }
}
