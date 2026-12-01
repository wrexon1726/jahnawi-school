import { handleSubmission } from "@/lib/formHandler";
import { contactFields } from "@/lib/forms";

/*
 * Contact form → the "Contact Enquiries" tab of the Google Sheet (GOOGLE_SHEET_CONTACT_TAB to
 * rename it). Credentials and error handling: src/lib/sheets.js and src/lib/formHandler.js.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = ["Submitted at", "Reference", "Name", "Mobile", "Email", "Subject", "Message", "Page", "Status"];

export async function POST(request) {
  return handleSubmission(request, {
    form: "contact",
    fields: contactFields,
    tab: process.env.GOOGLE_SHEET_CONTACT_TAB || "Contact Enquiries",
    headers,
    prefix: "ENQ",
    toRow: (data, { reference, submittedAt, page }) => [
      submittedAt,
      reference,
      data.name,
      data.phone,
      data.email,
      data.subject,
      data.message,
      page,
      "New",
    ],
  });
}
