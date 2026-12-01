import { RiFileList3Line, RiPhoneLine, RiShieldCheckLine, RiTimerLine } from "@remixicon/react";
import AdmissionForm from "@/components/sections/admissions/AdmissionForm";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { telHref } from "@/utils/format";

const notes = [
  { Icon: RiTimerLine, text: "Takes about five minutes — your answers are saved as you go." },
  { Icon: RiFileList3Line, text: "Keep your child’s date of birth and previous school details handy." },
  { Icon: RiShieldCheckLine, text: "Your details are shared only with the school office." },
];

/** The enrolment form, with help alongside */
export default function AdmissionsApply() {
  const { contact, admissions } = siteConfig;

  return (
    <section id="apply" className="section">
      <div className="container grid items-start gap-stack lg:grid-cols-12 lg:gap-grid">
        <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)] lg:col-span-4 lg:pr-6">
          <Badge data-reveal="fade">Enrolment form · {admissions.session}</Badge>
          <h2 data-heading-effect>
            Apply <em>online</em>
          </h2>
          <p className="text-body-lg text-muted" data-para-effect>
            Tell us about your child and your family. The school office will call you to arrange the next steps.
          </p>
          <ul className="flex flex-col gap-4" data-reveal="stagger">
            {notes.map(({ Icon, text }) => (
              <li key={text} className="flex gap-3 text-body">
                <span className="center size-9 shrink-0 rounded-full bg-brand-soft text-brand">
                  <Icon size={18} aria-hidden />
                </span>
                <span className="pt-1.5">{text}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-card bg-surface p-5" data-reveal>
            <p className="font-semibold">Prefer to talk to someone?</p>
            <p className="mt-1 text-caption text-muted">The office can help you fill in the form over the phone.</p>
            {contact.phone ? (
              <Button href={telHref(contact.phone)} variant="outline" size="sm" icon={RiPhoneLine} className="mt-4">
                {contact.phone}
              </Button>
            ) : (
              <Button href="/contact" variant="outline" size="sm" className="mt-4">
                Contact the school
              </Button>
            )}
          </div>
        </div>

        <div className="lg:col-span-8">
          <AdmissionForm />
        </div>
      </div>
    </section>
  );
}
