import { RiCheckboxCircleFill, RiErrorWarningFill } from "@remixicon/react";
import { siteConfig } from "@/config/site";
import { telHref } from "@/utils/format";

/** The message above the submit button when sending fails */
export function FormAlert({ children }) {
  if (!children) return null;
  const { phone } = siteConfig.contact;

  return (
    <div role="alert" className="flex gap-3 rounded-card border border-error/30 bg-error-soft p-4 text-body text-error">
      <RiErrorWarningFill size={22} aria-hidden className="mt-0.5 shrink-0" />
      <div>
        <p>{children}</p>
        {phone && (
          <p className="mt-1 text-caption">
            You can also call the school office on{" "}
            <a href={telHref(phone)} className="font-semibold underline underline-offset-2">
              {phone}
            </a>
            .
          </p>
        )}
      </div>
    </div>
  );
}

/** The thank-you panel that replaces a form once it's saved */
export function FormSuccess({ title, reference, children, actions }) {
  return (
    <div role="status" className="flex flex-col items-center gap-5 py-6 text-center md:py-10">
      <span className="center size-18 rounded-full bg-success-soft text-success">
        <RiCheckboxCircleFill size={40} aria-hidden />
      </span>
      <h3 className="h3">{title}</h3>
      {reference && (
        <div className="flex flex-col items-center gap-1.5">
          <p className="text-caption text-muted">Your reference number</p>
          <p className="rounded-full border border-dashed border-brand/40 bg-brand-soft px-5 py-2.5 font-mono text-body-lg font-semibold tracking-wider text-brand">
            {reference}
          </p>
          <p className="text-caption text-muted">Please keep it handy when the school calls you.</p>
        </div>
      )}
      <div className="max-w-md text-body text-muted">{children}</div>
      {actions && <div className="mt-2 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}
