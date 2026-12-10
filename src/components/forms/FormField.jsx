"use client";

import { RiArrowDownSLine, RiErrorWarningFill } from "@remixicon/react";
import { cn } from "@/utils/cn";

const today = () => new Date().toISOString().slice(0, 10);
const yearsAgo = (years) => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date.toISOString().slice(0, 10);
};

const INPUT_PROPS = {
  name: { type: "text", autoCapitalize: "words" },
  email: { type: "email", inputMode: "email", autoCapitalize: "off", spellCheck: false },
  phone: { type: "tel", inputMode: "tel", maxLength: 16 },
  pin: { type: "text", inputMode: "numeric", maxLength: 6, pattern: "[0-9]*" },
  text: { type: "text" },
};

/**
 * One form field drawn from its rule in src/lib/forms.js — label, hint, input and error
 * message, wired up for screen readers (aria-invalid, aria-describedby).
 *   <FormField form="contact" name="email" rule={contactFields.email} value=… error=… onChange=… onBlur=… />
 * onChange(name, value) · onBlur(name)
 */
export default function FormField({ form, name, rule, value, error, onChange, onBlur, disabled, className }) {
  const id = `${form}-${name}`;
  const hintId = rule.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const shared = {
    id,
    name,
    disabled,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
    "aria-required": rule.required || undefined,
    onBlur: () => onBlur?.(name),
  };

  const optional = !rule.required && <span className="font-normal text-muted"> (optional)</span>;
  const required = rule.required && (
    <span aria-hidden className="text-error">
      {" "}
      *
    </span>
  );

  const messages = (
    <>
      {rule.hint && !error && (
        <p id={hintId} className="text-caption text-muted">
          {rule.hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-caption text-error">
          <RiErrorWarningFill size={16} aria-hidden className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </>
  );

  // Tick box with its sentence as the label
  if (rule.type === "checkbox") {
    return (
      <div className={cn("flex flex-col gap-2", className)}>
        <label
          htmlFor={id}
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-card border p-4 text-body transition-colors",
            error ? "border-error bg-error-soft" : "border-line bg-surface hover:border-brand/40",
          )}
        >
          <input
            type="checkbox"
            {...shared}
            checked={Boolean(value)}
            onChange={(event) => onChange(name, event.target.checked)}
            className="mt-1 size-5 shrink-0 accent-brand"
          />
          <span>
            {rule.label}
            {required}
          </span>
        </label>
        {messages}
      </div>
    );
  }

  // A short list of choices as pill radio buttons
  if (rule.control === "radio") {
    return (
      <fieldset
        className={cn("flex flex-col gap-2", className)}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
      >
        <legend className="mb-2 text-caption font-medium text-ink">
          {rule.label}
          {required}
          {optional}
        </legend>
        <div className="flex flex-wrap gap-2">
          {rule.options.map((option) => {
            const checked = value === option;
            return (
              <label
                key={option}
                className={cn(
                  "relative flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border px-5 text-body transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand",
                  checked
                    ? "border-brand bg-brand text-paper"
                    : error
                      ? "border-error bg-error-soft"
                      : "border-line bg-paper hover:border-brand/40",
                )}
              >
                <input
                  type="radio"
                  name={name}
                  id={option === rule.options[0] ? id : undefined}
                  value={option}
                  checked={checked}
                  disabled={disabled}
                  onChange={() => onChange(name, option)}
                  onBlur={() => onBlur?.(name)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={cn(
                    "size-4 rounded-full border-2",
                    checked ? "border-paper bg-paper ring-2 ring-brand ring-inset" : "border-line",
                  )}
                />
                {option}
              </label>
            );
          })}
        </div>
        {messages}
      </fieldset>
    );
  }

  let control;
  if (rule.type === "select") {
    const options = Array.isArray(rule.options) ? rule.options : [];
    const empty = options.length === 0;
    control = (
      <div className="relative">
        <select
          {...shared}
          disabled={disabled || empty}
          value={value ?? ""}
          onChange={(event) => onChange(name, event.target.value)}
          className={cn("field appearance-none pr-11", !value && "text-muted")}
        >
          <option value="">{empty && rule.emptyOption ? rule.emptyOption : "Select…"}</option>
          {options.map((option) => (
            <option key={option} value={option} className="text-ink">
              {option}
            </option>
          ))}
        </select>
        <RiArrowDownSLine
          size={20}
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted"
        />
      </div>
    );
  } else if (rule.multiline) {
    control = (
      <textarea
        {...shared}
        rows={4}
        maxLength={rule.max}
        placeholder={rule.placeholder}
        autoComplete={rule.autoComplete}
        value={value ?? ""}
        onChange={(event) => onChange(name, event.target.value)}
        className="field resize-y"
      />
    );
  } else if (rule.type === "date") {
    control = (
      <input
        type="date"
        {...shared}
        min={rule.maxAge ? yearsAgo(rule.maxAge + 1) : undefined}
        max={today()}
        value={value ?? ""}
        onChange={(event) => onChange(name, event.target.value)}
        className="field"
      />
    );
  } else {
    control = (
      <input
        {...INPUT_PROPS[rule.type]}
        {...shared}
        maxLength={rule.max ?? INPUT_PROPS[rule.type]?.maxLength}
        placeholder={rule.placeholder}
        autoComplete={rule.autoComplete ?? "off"}
        value={value ?? ""}
        onChange={(event) => onChange(name, event.target.value)}
        className="field"
      />
    );
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-caption font-medium text-ink">
        {rule.label}
        {required}
        {optional}
      </label>
      {control}
      {rule.multiline && rule.max && (
        <p className="-mt-1 text-right text-caption text-muted" aria-hidden>
          {(value ?? "").length}/{rule.max}
        </p>
      )}
      {messages}
    </div>
  );
}
