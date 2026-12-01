/*
 * The two website forms — contact and admission — defined once and validated by the same code
 * in the browser (instant feedback) and in the API routes (the rules that actually count).
 *
 *   validateForm(contactFields, values)                  → { ok, data, errors }
 *   validateForm(admissionFields, values, { only: [...] }) one step of the admission form
 *
 * A field: { label, type, required, requiredMessage, max, min, options, multiline, control, placeholder, autoComplete, hint }
 *   type      text · name · email · phone · pin · date · select · checkbox
 *   control   "radio" to show a select as radio buttons
 */
import { siteConfig } from "@/config/site";

const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

// ---------- Contact form ---------------------------------------------------------------
export const contactSubjects = ["Admissions", "Hostel", "Fees", "Academics", "Visit the school", "Something else"];

export const contactFields = {
  name: { label: "Your name", type: "name", required: true, max: 80, autoComplete: "name" },
  phone: {
    label: "Mobile number",
    requiredMessage: "Please enter your mobile number.",
    type: "phone",
    required: true,
    autoComplete: "tel",
    placeholder: "98765 43210",
  },
  email: {
    label: "Email",
    type: "email",
    max: 120,
    autoComplete: "email",
    placeholder: "name@example.com",
  },
  subject: {
    label: "Subject",
    requiredMessage: "Please choose a subject.",
    type: "select",
    options: contactSubjects,
    required: true,
  },
  message: {
    label: "Message",
    requiredMessage: "Please write your message.",
    type: "text",
    multiline: true,
    required: true,
    min: 10,
    max: 2000,
    placeholder: "How can we help?",
  },
};

// ---------- Admission form -------------------------------------------------------------
export const admissionFields = {
  // Student
  studentName: {
    label: "Student’s full name",
    requiredMessage: "Please enter the student’s full name.",
    type: "name",
    required: true,
    max: 80,
  },
  dateOfBirth: {
    label: "Date of birth",
    requiredMessage: "Please enter the date of birth.",
    type: "date",
    required: true,
    minAge: 2,
    maxAge: 16,
  },
  gender: {
    label: "Gender",
    requiredMessage: "Please choose the gender.",
    type: "select",
    control: "radio",
    options: ["Female", "Male", "Other"],
    required: true,
  },
  classApplying: {
    label: "Class applying for",
    requiredMessage: "Please choose the class.",
    type: "select",
    options: siteConfig.admissions.classes,
    required: true,
  },
  session: {
    label: "Academic session",
    requiredMessage: "Please choose the session.",
    type: "select",
    options: siteConfig.admissions.sessions,
    required: true,
  },
  boarding: {
    label: "Day scholar or hostel?",
    requiredMessage: "Please choose day scholar or hostel.",
    type: "select",
    control: "radio",
    options: ["Day scholar", "Residential (hostel)"],
    required: true,
  },
  previousSchool: { label: "Previous school", type: "text", max: 120, hint: "Leave empty for LKG" },
  previousClass: { label: "Last class attended", type: "text", max: 40 },
  bloodGroup: {
    label: "Blood group",
    type: "select",
    options: ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−", "Not known"],
  },
  medicalNotes: {
    label: "Allergies or medical needs",
    type: "text",
    multiline: true,
    max: 500,
    placeholder: "Anything the school should know to keep your child safe",
  },

  // Parents & guardian
  fatherName: { label: "Father’s name", type: "name", max: 80 },
  fatherOccupation: { label: "Father’s occupation", type: "text", max: 80 },
  fatherPhone: { label: "Father’s mobile", type: "phone", autoComplete: "tel" },
  motherName: { label: "Mother’s name", type: "name", max: 80 },
  motherOccupation: { label: "Mother’s occupation", type: "text", max: 80 },
  motherPhone: { label: "Mother’s mobile", type: "phone", autoComplete: "tel" },
  guardianName: { label: "Guardian’s name", type: "name", max: 80, hint: "If the child lives with a guardian" },
  guardianRelation: { label: "Relation to the child", type: "text", max: 40 },
  primaryPhone: {
    label: "Mobile number for school calls",
    requiredMessage: "Please enter a mobile number we can call.",
    type: "phone",
    required: true,
    autoComplete: "tel",
    hint: "We’ll call this number about the application",
  },
  alternatePhone: { label: "Alternate mobile", type: "phone" },
  email: { label: "Email", type: "email", max: 120, autoComplete: "email" },

  // Address & more
  address: {
    label: "Address",
    requiredMessage: "Please enter your address.",
    type: "text",
    multiline: true,
    required: true,
    max: 250,
    autoComplete: "street-address",
    placeholder: "House, street, village / mohalla",
  },
  city: {
    label: "Town / village",
    requiredMessage: "Please enter the town or village.",
    type: "text",
    required: true,
    max: 60,
    autoComplete: "address-level2",
  },
  district: { label: "District", requiredMessage: "Please enter the district.", type: "text", required: true, max: 60 },
  state: {
    label: "State",
    requiredMessage: "Please choose the state.",
    type: "select",
    options: INDIAN_STATES,
    required: true,
  },
  pinCode: {
    label: "PIN code",
    requiredMessage: "Please enter the PIN code.",
    type: "pin",
    required: true,
    autoComplete: "postal-code",
  },
  heardFrom: {
    label: "How did you hear about us?",
    type: "select",
    options: ["Family or friends", "School signboard / visit", "Social media", "Internet search", "Other"],
  },
  notes: {
    label: "Anything else?",
    type: "text",
    multiline: true,
    max: 1000,
    placeholder: "Questions for the school, siblings studying here, etc.",
  },
  consent: {
    label:
      "I confirm these details are correct and agree that the school may contact me about this application, as described in the privacy policy.",
    type: "checkbox",
    required: true,
  },
};

/** The admission form's steps, in order */
export const admissionSteps = [
  {
    id: "student",
    title: "Student",
    description: "About the child joining the school",
    fields: [
      "studentName",
      "dateOfBirth",
      "gender",
      "classApplying",
      "session",
      "boarding",
      "previousSchool",
      "previousClass",
      "bloodGroup",
      "medicalNotes",
    ],
  },
  {
    id: "parents",
    title: "Parents",
    description: "Parents or guardian, and how to reach you",
    fields: [
      "fatherName",
      "fatherOccupation",
      "fatherPhone",
      "motherName",
      "motherOccupation",
      "motherPhone",
      "guardianName",
      "guardianRelation",
      "primaryPhone",
      "alternatePhone",
      "email",
    ],
  },
  {
    id: "address",
    title: "Address",
    description: "Where the family lives",
    fields: ["address", "city", "district", "state", "pinCode", "heardFrom", "notes"],
  },
  { id: "review", title: "Review", description: "Check everything and send", fields: ["consent"] },
];

export const admissionDefaults = {
  session: siteConfig.admissions.session,
  district: siteConfig.address.district,
  state: siteConfig.address.state,
};

/** Rules that look at more than one field */
function checkAdmission(data, errors) {
  if (!data.fatherName && !data.motherName && !data.guardianName) {
    errors.fatherName ??= "Please add at least one parent’s or the guardian’s name.";
  }
  if (data.guardianName && !data.guardianRelation) {
    errors.guardianRelation ??= "Please add how the guardian is related to the child.";
  }
}

const FORM_CHECKS = new Map([[admissionFields, checkAdmission]]);

// ---------- Validation -----------------------------------------------------------------
const NAME = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const PIN = /^[1-9]\d{5}$/;
// Control characters other than tab and newline
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** "098765 43210", "+91-98765-43210" → "+91 98765 43210"; null when it isn't an Indian mobile */
export function normalizePhone(value) {
  let digits = value.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : null;
}

/** Whole years between a YYYY-MM-DD date and today */
export function ageOn(isoDate, today = new Date()) {
  const [y, m, d] = isoDate.split("-").map(Number);
  let age = today.getFullYear() - y;
  if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) age--;
  return age;
}

function isRealDate(isoDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** "Your name" → "your name", but "PIN code" stays */
const lower = (label) => (/^[A-Z]{2}/.test(label) ? label : label.charAt(0).toLowerCase() + label.slice(1));

/** One field → [clean value, error message or ""] */
export function checkField(rule, raw) {
  if (rule.type === "checkbox") {
    const checked = raw === true || raw === "true" || raw === "on";
    return [checked, rule.required && !checked ? "Please tick this box to continue." : ""];
  }

  let value = typeof raw === "string" || typeof raw === "number" ? String(raw) : "";
  value = value.replace(CONTROL, "");
  value = rule.multiline
    ? value
        .replace(/\r\n?/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
    : value.replace(/\s+/g, " ").trim();

  if (!value) {
    if (!rule.required) return ["", ""];
    return ["", rule.requiredMessage ?? `Please ${rule.type === "select" ? "choose" : "enter"} ${lower(rule.label)}.`];
  }

  if (rule.max && value.length > rule.max) return [value, `Please keep this under ${rule.max} characters.`];
  if (rule.min && value.length < rule.min) return [value, `Please write at least ${rule.min} characters.`];

  switch (rule.type) {
    case "name":
      return NAME.test(value) ? [value, ""] : [value, "Please use letters only — no numbers or symbols."];
    case "email":
      return EMAIL.test(value)
        ? [value.toLowerCase(), ""]
        : [value, "Enter a valid email address, like name@example.com."];
    case "phone": {
      const phone = normalizePhone(value);
      return phone ? [phone, ""] : [value, "Enter a valid 10-digit mobile number."];
    }
    case "pin":
      return PIN.test(value) ? [value, ""] : [value, "Enter a valid 6-digit PIN code."];
    case "date": {
      if (!isRealDate(value)) return [value, "Enter a valid date."];
      const age = ageOn(value);
      if (age < 0 || new Date(value) > new Date()) return [value, "The date of birth can’t be in the future."];
      if ((rule.minAge && age < rule.minAge) || (rule.maxAge && age > rule.maxAge)) {
        return [value, `Please check the date — the child should be ${rule.minAge}–${rule.maxAge} years old.`];
      }
      return [value, ""];
    }
    case "select":
      return rule.options.includes(value) ? [value, ""] : [value, "Please choose an option from the list."];
    default:
      return [value, ""];
  }
}

/**
 * Checks `values` against a form's fields (or `only` some of them) and returns the cleaned data
 * and an { field: message } map of problems.
 */
export function validateForm(fields, values = {}, { only } = {}) {
  const data = {};
  const errors = {};
  const keys = only ?? Object.keys(fields);

  for (const key of keys) {
    const [value, error] = checkField(fields[key], values?.[key]);
    data[key] = value;
    if (error) errors[key] = error;
  }

  // Cross-field rules run when every field they read is part of this check
  const check = FORM_CHECKS.get(fields);
  if (check) {
    const crossErrors = {};
    check({ ...values, ...data }, crossErrors);
    for (const [key, message] of Object.entries(crossErrors)) {
      if (keys.includes(key)) errors[key] ??= message;
    }
  }

  return { ok: Object.keys(errors).length === 0, data, errors };
}
