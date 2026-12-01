import { RiGraduationCapLine, RiMailLine, RiMapPin2Line, RiPhoneLine, RiTimeLine } from "@remixicon/react";
import ContactForm from "@/components/sections/contact/ContactForm";
import Button from "@/components/ui/Button";
import DevHint from "@/components/ui/DevHint";
import { siteConfig } from "@/config/site";
import { formatAddress, telHref } from "@/utils/format";

/** Details and map on the left, the enquiry form on the right */
export default function ContactSection() {
  const { contact, address, mapUrl, mapEmbedUrl } = siteConfig;

  const details = [
    {
      Icon: RiMapPin2Line,
      label: "Visit us",
      value: formatAddress(address),
      href: mapUrl,
      action: "Get directions",
    },
    { Icon: RiPhoneLine, label: "Call the office", value: contact.phone, href: telHref(contact.phone), hint: "phone" },
    { Icon: RiMailLine, label: "Email", value: contact.email, href: `mailto:${contact.email}`, hint: "email" },
    { Icon: RiTimeLine, label: "Office hours", value: contact.hours, hint: "office hours" },
  ];

  return (
    <section className="section">
      <div className="container grid items-start gap-grid lg:grid-cols-12">
        <div className="flex flex-col gap-grid lg:col-span-5">
          <ul className="flex flex-col gap-3" data-reveal="stagger">
            {details.map(({ Icon, label, value, href, action, hint }) =>
              value ? (
                <li key={label} className="flex items-start gap-4 card p-5 md:p-6">
                  <span className="center size-12 shrink-0 rounded-full bg-brand text-paper">
                    <Icon size={22} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-caption text-muted">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="mt-0.5 block font-semibold wrap-break-word text-ink transition-colors hover:text-brand"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-semibold text-ink">{value}</p>
                    )}
                    {action && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-caption font-semibold text-brand underline-offset-4 hover:underline"
                      >
                        {action} ↗
                      </a>
                    )}
                  </div>
                </li>
              ) : (
                hint && (
                  <li key={label}>
                    <DevHint>the school {hint}</DevHint>
                  </li>
                )
              ),
            )}
          </ul>

          {mapEmbedUrl && (
            <div className="overflow-hidden rounded-card border border-line bg-surface" data-reveal>
              <iframe
                src={mapEmbedUrl}
                title={`Map showing ${siteConfig.legalName}, ${address.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-4/3 w-full"
              />
            </div>
          )}

          <div className="flex items-center gap-4 rounded-card bg-brand p-5 tone-dark md:p-6" data-reveal>
            <span className="center size-12 shrink-0 rounded-full bg-paper/10 text-mint">
              <RiGraduationCapLine size={24} aria-hidden />
            </span>
            <p className="flex-1 text-body">
              <span className="block font-semibold">Looking to apply?</span>
              <span className="text-caption text-paper/70">Use the online enrolment form instead.</span>
            </p>
            <Button href="/admissions#apply" variant="light" size="sm" arrow={false}>
              Apply
            </Button>
          </div>
        </div>

        <div className="card shadow-card lg:col-span-7" data-reveal>
          <h2 className="h3">Send us a message</h2>
          <p className="mt-2 mb-8 text-body text-muted">
            Questions about admissions, the hostel, fees or anything else — we’ll get back to you.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
