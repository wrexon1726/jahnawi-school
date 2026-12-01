/*
 * The one place both form APIs go through: read the request safely, stop bots and repeats,
 * validate with the same rules as the browser, save to Google Sheets and answer with a clear
 * status and message. Server-only — imported by src/app/api/{contact,admission}/route.js.
 *
 *   400 invalid JSON · 413 too large · 415 not JSON · 422 field errors (with `errors`)
 *   429 too many tries · 502/503/504 storage problems · 200 { ok, reference }
 */
import { createHash, randomInt } from "node:crypto";
import { siteConfig } from "@/config/site";
import { validateForm } from "@/lib/forms";
import { FormError, appendRow } from "@/lib/sheets";

const MAX_BYTES = 32 * 1024;
const RATE_WINDOW = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT = 5; // submissions per form, per visitor, per window
const DEDUPE_WINDOW = 10 * 60 * 1000;
const DEADLINE = 20_000; // give up before the host's function timeout

const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const fail = (status, error, extra = {}, headers) => json({ ok: false, error, ...extra }, status, headers);

// ---------- In-memory guards (per server instance — a best effort, not a firewall) --------
const attempts = new Map(); // "form:ip" → timestamps
const recent = new Map(); // "form:hash" → { reference, at }

function sweep(now) {
  for (const [key, times] of attempts) if (times.every((t) => now - t > RATE_WINDOW)) attempts.delete(key);
  for (const [key, entry] of recent) if (now - entry.at > DEDUPE_WINDOW) recent.delete(key);
}

/** Seconds until this visitor may try again, or 0 */
function rateLimited(key, now) {
  const times = (attempts.get(key) ?? []).filter((t) => now - t < RATE_WINDOW);
  attempts.set(key, times);
  if (times.length < RATE_LIMIT) return 0;
  return Math.ceil((RATE_WINDOW - (now - times[0])) / 1000);
}

function clientIp(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

// ---------- Helpers --------------------------------------------------------------------
const REFERENCE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I

/** "ADM-261201-K7QX" — easy to read out on the phone */
function makeReference(prefix) {
  const date = new Date().toLocaleDateString("en-CA", { timeZone: siteConfig.timeZone }).replace(/-/g, "").slice(2);
  const code = Array.from({ length: 4 }, () => REFERENCE_CHARS[randomInt(REFERENCE_CHARS.length)]).join("");
  return `${prefix}-${date}-${code}`;
}

/** "2026-12-01 14:05:09" in the school's time zone — sorts correctly as text */
export const timestamp = () => new Date().toLocaleString("sv-SE", { timeZone: siteConfig.timeZone });

const PHONE = /^\+91 \d{5} \d{5}$/;

/** Free text that starts like a formula is prefixed, so it can't run if the sheet is exported to CSV */
export const safeCell = (value) =>
  typeof value === "string" && /^[=+\-@\t\r]/.test(value) && !PHONE.test(value) ? `'${value}` : (value ?? "");

function withDeadline(promise) {
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(
      () =>
        reject(new FormError(504, "Saving your form took too long. Please try again.", "[forms] Deadline exceeded")),
      DEADLINE,
    );
  });
  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
}

/**
 * Handles one form POST.
 *   form        "contact" | "admission" — for logs and limits
 *   fields      the form's field rules (src/lib/forms.js)
 *   tab         the spreadsheet tab to write to
 *   headers     the tab's header row
 *   toRow       (data, meta) → the row, in header order; meta = { reference, submittedAt, page }
 *   prefix      reference prefix, e.g. "ADM"
 */
export async function handleSubmission(request, { form, fields, tab, headers, toRow, prefix }) {
  // 1. A JSON body of a sensible size
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return fail(415, "Please send the form as JSON.");
  }
  if (Number(request.headers.get("content-length") || 0) > MAX_BYTES) {
    return fail(413, "This form is too long to send. Please shorten the longer answers and try again.");
  }

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) {
      return fail(413, "This form is too long to send. Please shorten the longer answers and try again.");
    }
    body = JSON.parse(text);
  } catch {
    return fail(400, "We couldn’t read your form. Please refresh the page and try again.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return fail(400, "We couldn’t read your form. Please refresh the page and try again.");
  }

  // 2. Bots fill the hidden "website" field: answer as if it worked, save nothing
  if (body.website) {
    console.warn(`[forms:${form}] Honeypot triggered — submission dropped`);
    return json({ ok: true, reference: makeReference(prefix) });
  }

  // 3. Too many tries from one visitor
  const now = Date.now();
  sweep(now);
  const ip = clientIp(request);
  const wait = rateLimited(`${form}:${ip}`, now);
  if (wait) {
    const minutes = Math.ceil(wait / 60);
    return fail(
      429,
      `You’ve sent this form several times in a few minutes. Please wait about ${minutes} minute${minutes > 1 ? "s" : ""} and try again.`,
      {},
      { "Retry-After": String(wait) },
    );
  }

  // 4. The same rules as the browser
  const { ok, data, errors } = validateForm(fields, body);
  if (!ok) {
    return fail(422, "Please check the highlighted fields and try again.", { errors });
  }

  // 5. A double-click or a resend of the same answers gets the same reference, not a second row
  const hash = createHash("sha256").update(JSON.stringify(data)).digest("hex");
  const previous = recent.get(`${form}:${hash}`);
  if (previous) return json({ ok: true, reference: previous.reference, duplicate: true });

  attempts.get(`${form}:${ip}`).push(now);

  // 6. Save
  const reference = makeReference(prefix);
  const page = String(body.page ?? "").slice(0, 200);
  try {
    const row = toRow(data, { reference, submittedAt: timestamp(), page }).map(safeCell);
    await withDeadline(appendRow({ tab, headers, row }));
    recent.set(`${form}:${hash}`, { reference, at: now });
    console.info(`[forms:${form}] Saved ${reference}`);
    return json({ ok: true, reference });
  } catch (error) {
    const formError =
      error instanceof FormError
        ? error
        : new FormError(
            500,
            "Something went wrong while saving your form. Please try again.",
            String(error?.stack ?? error),
          );
    console.error(`[forms:${form}] ${formError.message}`);
    return fail(
      formError.status,
      formError.publicMessage,
      {},
      formError.retryAfter ? { "Retry-After": String(formError.retryAfter) } : undefined,
    );
  }
}
