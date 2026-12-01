"use client";

import { RiSendPlaneLine } from "@remixicon/react";
import { useRef, useState } from "react";
import FormField from "@/components/forms/FormField";
import { FormAlert, FormSuccess } from "@/components/forms/FormStatus";
import Button from "@/components/ui/Button";
import { checkField, contactFields, validateForm } from "@/lib/forms";
import { submitForm } from "@/lib/submitForm";

const EMPTY = { name: "", phone: "", email: "", subject: "", message: "" };

const focusField = (name) => document.getElementById(`contact-${name}`)?.focus();

/** Saved to the "Contact Enquiries" tab of the school's Google Sheet via /api/contact */
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [alert, setAlert] = useState("");
  const [reference, setReference] = useState("");
  const honeypot = useRef(null);

  const setError = (name, message) =>
    setErrors((current) => {
      const next = { ...current };
      if (message) next[name] = message;
      else delete next[name];
      return next;
    });

  const handleChange = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    // Once a field has shown an error, re-check it as the parent types
    if (errors[name]) setError(name, checkField(contactFields[name], value)[1]);
  };

  const handleBlur = (name) => {
    if (values[name]) setError(name, checkField(contactFields[name], values[name])[1]);
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    setAlert("");

    const check = validateForm(contactFields, values);
    if (!check.ok) {
      setErrors(check.errors);
      setAlert("Please check the highlighted fields.");
      focusField(Object.keys(check.errors)[0]);
      return;
    }

    setStatus("sending");
    const result = await submitForm("/api/contact", {
      ...values,
      website: honeypot.current?.value ?? "",
      page: window.location.pathname,
    });

    if (result.ok) {
      setReference(result.reference);
      setStatus("sent");
      return;
    }

    setStatus("idle");
    setAlert(result.error);
    if (Object.keys(result.errors ?? {}).length) {
      setErrors(result.errors);
      focusField(Object.keys(result.errors)[0]);
    }
  }

  if (status === "sent") {
    return (
      <FormSuccess
        title="Message received — thank you!"
        reference={reference}
        actions={
          <Button
            variant="outline"
            arrow={false}
            onClick={() => {
              setValues(EMPTY);
              setErrors({});
              setStatus("idle");
            }}
          >
            Send another message
          </Button>
        }
      >
        <p>The school office will call or write back to you soon.</p>
      </FormSuccess>
    );
  }

  const sending = status === "sending";
  const field = (name, className) => (
    <FormField
      form="contact"
      name={name}
      rule={contactFields[name]}
      value={values[name]}
      error={errors[name]}
      onChange={handleChange}
      onBlur={handleBlur}
      disabled={sending}
      className={className}
    />
  );

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={sending} className="grid gap-5 md:grid-cols-2">
      {field("name", "md:col-span-2")}
      {field("phone")}
      {field("email")}
      {field("subject", "md:col-span-2")}
      {field("message", "md:col-span-2")}

      {/* Honeypot: hidden from people, filled in by bots — the API quietly drops those */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input ref={honeypot} id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 md:col-span-2">
        <FormAlert>{alert}</FormAlert>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-caption text-muted">
            Fields marked <span className="text-error">*</span> are required.
          </p>
          <Button type="submit" disabled={sending} arrow={!sending} icon={RiSendPlaneLine} className="max-sm:w-full">
            {sending ? (
              <>
                <span
                  aria-hidden
                  className="size-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper"
                />
                Sending…
              </>
            ) : (
              "Send message"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
