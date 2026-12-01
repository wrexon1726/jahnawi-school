import { handleSubmission } from "@/lib/formHandler";
import { admissionFields, ageOn } from "@/lib/forms";

/*
 * Admission enrolment form → the "Admissions" tab of the Google Sheet (GOOGLE_SHEET_ADMISSION_TAB
 * to rename it). Credentials and error handling: src/lib/sheets.js and src/lib/formHandler.js.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = [
  "Submitted at",
  "Reference",
  "Status",
  "Student name",
  "Date of birth",
  "Age",
  "Gender",
  "Class applying for",
  "Session",
  "Day / hostel",
  "Previous school",
  "Last class attended",
  "Blood group",
  "Medical notes",
  "Father's name",
  "Father's occupation",
  "Father's mobile",
  "Mother's name",
  "Mother's occupation",
  "Mother's mobile",
  "Guardian's name",
  "Guardian's relation",
  "Contact mobile",
  "Alternate mobile",
  "Email",
  "Address",
  "Town / village",
  "District",
  "State",
  "PIN code",
  "Heard about us",
  "Notes",
  "Consent",
];

export async function POST(request) {
  return handleSubmission(request, {
    form: "admission",
    fields: admissionFields,
    tab: process.env.GOOGLE_SHEET_ADMISSION_TAB || "Admissions",
    headers,
    prefix: "ADM",
    toRow: (data, { reference, submittedAt }) => [
      submittedAt,
      reference,
      "New",
      data.studentName,
      data.dateOfBirth,
      String(ageOn(data.dateOfBirth)),
      data.gender,
      data.classApplying,
      data.session,
      data.boarding,
      data.previousSchool,
      data.previousClass,
      data.bloodGroup,
      data.medicalNotes,
      data.fatherName,
      data.fatherOccupation,
      data.fatherPhone,
      data.motherName,
      data.motherOccupation,
      data.motherPhone,
      data.guardianName,
      data.guardianRelation,
      data.primaryPhone,
      data.alternatePhone,
      data.email,
      data.address,
      data.city,
      data.district,
      data.state,
      data.pinCode,
      data.heardFrom,
      data.notes,
      data.consent ? "Yes" : "No",
    ],
  });
}
