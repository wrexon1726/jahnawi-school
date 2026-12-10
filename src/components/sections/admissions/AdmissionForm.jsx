"use client";

import { RiArrowLeftLine, RiArrowRightLine, RiCheckLine, RiHistoryLine, RiSendPlaneLine } from "@remixicon/react";
import { useRef, useState, useSyncExternalStore } from "react";
import FormField from "@/components/forms/FormField";
import { FormAlert, FormSuccess } from "@/components/forms/FormStatus";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { getDistrictsForState } from "@/data/indianDistricts";
import {
  admissionDefaults,
  admissionFields,
  admissionSteps,
  checkField,
  resolveOptions,
  validateForm,
} from "@/lib/forms";
import { submitForm } from "@/lib/submitForm";
import { cn } from "@/utils/cn";

/*
 * The enrolment form: four steps, each checked before moving on, saved to the "Admissions"
 * tab of the school's Google Sheet via /api/admission. Answers are kept as a draft in this
 * browser (7 days), so a parent who closes the tab can pick up where they left off.
 */

const DRAFT_KEY = "jahnawi-admission-draft";
const DRAFT_DAYS = 7;

const STUDENT_FIELDS = admissionSteps[0].fields;

const blank = () => ({
  ...Object.fromEntries(
    Object.entries(admissionFields).map(([name, rule]) => [name, rule.type === "checkbox" ? false : ""]),
  ),
  ...admissionDefaults,
});

// ---------- Draft (localStorage, read without effects) -------------------------------------
const subscribe = (callback) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};
const readDraft = () => {
  try {
    return localStorage.getItem(DRAFT_KEY);
  } catch {
    return null;
  }
};
const writeDraft = (values, step) => {
  try {
    const { consent: _consent, ...rest } = values;
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: Date.now(), step, values: rest }));
  } catch {
    // Private mode or storage full — the form still works, just without a draft
  }
};
const clearDraft = () => {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing to clear
  }
};
function parseDraft(raw) {
  if (!raw) return null;
  try {
    const draft = JSON.parse(raw);
    if (!draft?.values || Date.now() - draft.savedAt > DRAFT_DAYS * 86_400_000) return null;
    return draft;
  } catch {
    return null;
  }
}

const stepOf = (name) =>
  Math.max(
    0,
    admissionSteps.findIndex((step) => step.fields.includes(name)),
  );

function scrollToForm(element) {
  if (!element) return;
  if (window.lenis) window.lenis.scrollTo(element, { offset: -120, duration: 0.8 });
  else element.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function AdmissionForm() {
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [alert, setAlert] = useState("");
  const [reference, setReference] = useState("");
  const [touched, setTouched] = useState(false);
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const honeypot = useRef(null);

  const draft = parseDraft(useSyncExternalStore(subscribe, readDraft, () => null));
  const showDraft = draft && !touched && status === "idle";

  const current = admissionSteps[step];
  const isReview = current.id === "review";
  const sending = status === "sending";

  const goTo = (index) => {
    setStep(index);
    setFurthest((value) => Math.max(value, index));
    setAlert("");
    scrollToForm(formRef.current);
    // Move focus to the new step's heading for keyboard and screen-reader users
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  const showErrors = (found, message) => {
    setErrors(found);
    setAlert(message);
    const first = admissionSteps.flatMap((s) => s.fields).find((name) => found[name]);
    if (!first) return;
    const target = stepOf(first);
    if (target !== step) setStep(target);
    requestAnimationFrame(() => document.getElementById(`admission-${first}`)?.focus());
  };

  const setError = (name, message) =>
    setErrors((existing) => {
      const next = { ...existing };
      if (message) next[name] = message;
      else delete next[name];
      return next;
    });

  const handleChange = (name, value) => {
    const next = { ...values, [name]: value };
    if (name === "state") {
      const allowed = getDistrictsForState(value);
      if (!allowed.includes(next.district)) next.district = "";
      if (errors.district) setError("district", "");
    }
    setValues(next);
    setTouched(true);
    writeDraft(next, step);
    if (errors[name]) setError(name, checkField(admissionFields[name], value, next)[1]);
  };

  const handleBlur = (name) => {
    const value = values[name];
    if (value && typeof value === "string") setError(name, checkField(admissionFields[name], value, values)[1]);
  };

  const restoreDraft = () => {
    // Optional chaining: the React Compiler reads these while rendering to memoise this handler
    const restored = { ...blank(), ...draft?.values };
    const districts = getDistrictsForState(restored.state);
    if (restored.district && !districts.includes(restored.district)) {
      const match = districts.find((item) => item.toLowerCase() === restored.district.trim().toLowerCase());
      restored.district = match ?? "";
    }
    setValues(restored);
    setTouched(true);
    const index = Math.min(draft?.step ?? 0, admissionSteps.length - 1);
    setStep(index);
    setFurthest(index);
  };

  const discardDraft = () => {
    clearDraft();
    setTouched(true);
  };

  const next = () => {
    const check = validateForm(admissionFields, values, { only: current.fields });
    if (!check.ok) {
      showErrors(check.errors, "Please check the highlighted fields before continuing.");
      return;
    }
    setErrors({});
    writeDraft(values, step + 1);
    goTo(step + 1);
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (!isReview) return next();
    if (sending) return;

    const check = validateForm(admissionFields, values);
    if (!check.ok) {
      showErrors(check.errors, "Some details need attention — we’ve taken you to the first one.");
      return;
    }

    setAlert("");
    setStatus("sending");
    const result = await submitForm("/api/admission", {
      ...values,
      website: honeypot.current?.value ?? "",
      page: window.location.pathname,
    });

    if (result.ok) {
      clearDraft();
      setReference(result.reference);
      setStatus("sent");
      scrollToForm(formRef.current);
      return;
    }

    setStatus("idle");
    if (Object.keys(result.errors ?? {}).length) showErrors(result.errors, result.error);
    else setAlert(result.error);
  }

  /** Same family, another child: keep parent and address details */
  const applyAgain = () => {
    const keep = { ...values };
    STUDENT_FIELDS.forEach((name) => (keep[name] = blank()[name]));
    keep.consent = false;
    setValues(keep);
    setErrors({});
    setStatus("idle");
    setStep(0);
    setFurthest(0);
  };

  const field = (name, className) => {
    const baseRule = admissionFields[name];
    const rule =
      typeof baseRule.options === "function" ? { ...baseRule, options: resolveOptions(baseRule, values) } : baseRule;
    return (
      <FormField
        form="admission"
        name={name}
        rule={rule}
        value={values[name]}
        error={errors[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={sending}
        className={className}
      />
    );
  };

  const group = (title, children, note) => (
    <fieldset className="grid gap-5 border-t border-line pt-6 first:border-0 first:pt-0 md:grid-cols-6">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden className="h6 md:col-span-6">
        {title}
        {note && <span className="ml-2 text-caption font-normal text-muted">{note}</span>}
      </p>
      {children}
    </fieldset>
  );

  if (status === "sent") {
    return (
      <div ref={formRef} className="card shadow-card">
        <FormSuccess
          title={`Application received for ${values.studentName}`}
          reference={reference}
          actions={
            <>
              <Button onClick={applyAgain} arrow={false}>
                Apply for another child
              </Button>
              <Button href="/" variant="outline" arrow={false}>
                Back to home
              </Button>
            </>
          }
        >
          <ol className="mt-2 flex flex-col gap-2 text-left">
            {[
              `The school office will call you on ${values.primaryPhone} to arrange a visit.`,
              "Bring your child and the documents listed on this page to the interaction.",
              "The seat is confirmed after verification and the admission formalities.",
            ].map((item, index) => (
              <li key={item} className="flex gap-3">
                <span className="center size-6 shrink-0 rounded-full bg-brand text-[0.75rem] font-semibold text-paper">
                  {index + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </FormSuccess>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={sending}
      className="flex flex-col gap-8 card shadow-card md:gap-10"
    >
      {/* Steps */}
      <ol className="grid grid-cols-4 gap-2" aria-label="Form progress">
        {admissionSteps.map((item, index) => {
          const done = index < step;
          const active = index === step;
          const reachable = index <= furthest && !sending;
          return (
            <li key={item.id}>
              <button
                type="button"
                disabled={!reachable || active}
                onClick={() => goTo(index)}
                aria-current={active ? "step" : undefined}
                className="group flex w-full flex-col gap-3 text-left disabled:cursor-default"
              >
                <span
                  className={cn(
                    "h-1 w-full rounded-full transition-colors duration-500",
                    index <= step ? "bg-brand" : "bg-line",
                  )}
                />
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "center size-8 shrink-0 rounded-full text-caption font-semibold transition-colors",
                      active && "bg-brand text-paper",
                      done && "bg-brand-soft text-brand",
                      !active && !done && "bg-surface text-muted",
                    )}
                  >
                    {done ? <RiCheckLine size={16} aria-hidden /> : index + 1}
                  </span>
                  <span className="max-sm:sr-only">
                    <span className={cn("block text-caption font-semibold", active ? "text-ink" : "text-muted")}>
                      {item.title}
                    </span>
                    <span className="hidden text-[0.75rem] leading-tight text-muted lg:block">{item.description}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {showDraft && (
        <div className="flex flex-col gap-4 rounded-card border border-brand/25 bg-brand-soft p-4 sm:flex-row sm:items-center">
          <RiHistoryLine size={24} aria-hidden className="shrink-0 text-brand" />
          <p className="flex-1 text-body">
            <span className="font-semibold">Welcome back!</span> You have an unfinished application
            {draft.values.studentName ? ` for ${draft.values.studentName}` : ""}. Continue where you left off?
          </p>
          <div className="flex gap-2">
            <Button size="sm" arrow={false} onClick={restoreDraft}>
              Continue
            </Button>
            <Button size="sm" variant="outline" arrow={false} onClick={discardDraft}>
              Start fresh
            </Button>
          </div>
        </div>
      )}

      <div>
        <p className="text-caption text-muted">
          Step {step + 1} of {admissionSteps.length}
        </p>
        <h3 ref={headingRef} tabIndex={-1} className="h4 mt-1 outline-none">
          {isReview ? "Review and send" : `${current.title} details`}
        </h3>
        <p className="mt-1 text-body text-muted">{current.description}</p>
      </div>

      {/* Step panels */}
      {current.id === "student" && (
        <div className="grid gap-5 md:grid-cols-6">
          {field("studentName", "md:col-span-6")}
          {field("dateOfBirth", "md:col-span-3")}
          {field("gender", "md:col-span-3")}
          {field("classApplying", "md:col-span-3")}
          {field("session", "md:col-span-3")}
          {field("boarding", "md:col-span-6")}
          {field("previousSchool", "md:col-span-4")}
          {field("previousClass", "md:col-span-2")}
          {field("bloodGroup", "md:col-span-2")}
          {field("medicalNotes", "md:col-span-6")}
        </div>
      )}

      {current.id === "parents" && (
        <div className="flex flex-col gap-6">
          {group(
            "Father",
            <>
              {field("fatherName", "md:col-span-2")}
              {field("fatherOccupation", "md:col-span-2")}
              {field("fatherPhone", "md:col-span-2")}
            </>,
          )}
          {group(
            "Mother",
            <>
              {field("motherName", "md:col-span-2")}
              {field("motherOccupation", "md:col-span-2")}
              {field("motherPhone", "md:col-span-2")}
            </>,
          )}
          {group(
            "Guardian",
            <>
              {field("guardianName", "md:col-span-3")}
              {field("guardianRelation", "md:col-span-3")}
            </>,
            "Only if the child lives with a guardian",
          )}
          {group(
            "How we reach you",
            <>
              {field("primaryPhone", "md:col-span-3")}
              {field("alternatePhone", "md:col-span-3")}
              {field("email", "md:col-span-6")}
            </>,
          )}
        </div>
      )}

      {current.id === "address" && (
        <div className="grid gap-5 md:grid-cols-6">
          {field("address", "md:col-span-6")}
          {field("state", "md:col-span-3")}
          {field("district", "md:col-span-3")}
          {field("city", "md:col-span-3")}
          {field("pinCode", "md:col-span-3")}
          {field("heardFrom", "md:col-span-6")}
          {field("notes", "md:col-span-6")}
        </div>
      )}

      {isReview && (
        <div className="flex flex-col gap-4">
          {admissionSteps.slice(0, -1).map((section, index) => {
            const filled = section.fields.filter((name) => values[name]);
            return (
              <section key={section.id} className="rounded-card border border-line">
                <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
                  <h4 className="h6">{section.title}</h4>
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    disabled={sending}
                    className="text-caption font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    Edit<span className="sr-only"> {section.title.toLowerCase()} details</span>
                  </button>
                </div>
                <dl className="grid gap-x-6 gap-y-3 px-5 py-4 sm:grid-cols-2">
                  {filled.map((name) => (
                    <div key={name} className={cn(admissionFields[name].multiline && "sm:col-span-2")}>
                      <dt className="text-caption text-muted">{admissionFields[name].label}</dt>
                      <dd className="text-body font-medium wrap-break-word whitespace-pre-line">
                        {checkField(admissionFields[name], values[name], values)[0]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
          {field("consent")}
        </div>
      )}

      {/* Honeypot: hidden from people, filled in by bots — the API quietly drops those */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="admission-website">Website</label>
        <input ref={honeypot} id="admission-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6">
        <FormAlert>{alert}</FormAlert>
        <div className="flex flex-wrap-reverse items-center justify-between gap-3">
          {step > 0 ? (
            <Button
              variant="outline"
              arrow={false}
              disabled={sending}
              onClick={() => goTo(step - 1)}
              className="max-sm:w-full"
            >
              <RiArrowLeftLine size={18} aria-hidden className="-ml-1" />
              Back
            </Button>
          ) : (
            <p className="text-caption text-muted">
              Fields marked <span className="text-error">*</span> are required.
            </p>
          )}
          {isReview ? (
            <Button type="submit" disabled={sending} arrow={!sending} icon={RiSendPlaneLine} className="max-sm:w-full">
              {sending ? (
                <>
                  <span
                    aria-hidden
                    className="size-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper"
                  />
                  Sending application…
                </>
              ) : (
                "Submit application"
              )}
            </Button>
          ) : (
            <Button type="submit" icon={RiArrowRightLine} className="max-sm:w-full">
              Continue
            </Button>
          )}
        </div>
        <p className="text-caption text-muted">
          Your answers are saved in this browser until you send them. Applying online registers your interest for the{" "}
          {siteConfig.admissions.session} session; a seat is confirmed at the school office.
        </p>
      </div>
    </form>
  );
}
