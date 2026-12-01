/*
 * Posts a form to one of the API routes and always resolves — never throws — with either
 * { ok: true, reference } or { ok: false, error, errors?, status? }, where `error` is a message
 * ready to show a parent: offline, timed out, server down, too many tries, invalid fields.
 */

const TIMEOUT = 30_000;

const STATUS_MESSAGES = {
  400: "We couldn’t read your form. Please refresh the page and try again.",
  404: "The form service couldn’t be found. Please refresh the page and try again.",
  413: "This form is too long to send. Please shorten the longer answers and try again.",
  429: "You’ve sent this form several times in a few minutes. Please wait a little and try again.",
};

function messageFor(status) {
  if (STATUS_MESSAGES[status]) return STATUS_MESSAGES[status];
  if (status >= 500) return "Our server had a problem saving your form. Please try again in a few minutes.";
  return "Something went wrong. Please try again.";
}

export async function submitForm(endpoint, payload) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return { ok: false, error: "You seem to be offline. Check your internet connection, then send the form again." };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    // Hosts can answer with an HTML error page — read JSON only if it is JSON
    const result = await response.json().catch(() => null);

    if (response.ok && result?.ok) return { ok: true, reference: result.reference };
    return {
      ok: false,
      status: response.status,
      error: result?.error || messageFor(response.status),
      errors: result?.errors ?? {},
    };
  } catch (error) {
    if (error?.name === "AbortError") {
      return {
        ok: false,
        error:
          "The server took too long to answer. Please check your connection and try again — if you’ve already sent it once, the school may have received it.",
      };
    }
    return { ok: false, error: "We couldn’t reach the server. Check your internet connection and try again." };
  } finally {
    clearTimeout(timer);
  }
}
