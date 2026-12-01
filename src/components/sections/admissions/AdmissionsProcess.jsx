import SectionHeading from "@/components/ui/SectionHeading";
import { admissionSteps } from "@/data/admissions";

export default function AdmissionsProcess() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="How to apply"
          title={
            <>
              Four simple steps to <em>join</em> us
            </>
          }
          text="Most families finish the online form in about five minutes. The school office takes it from there."
          className="mx-auto"
        />

        <ol className="relative mt-stack grid gap-grid md:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
          {admissionSteps.map((step, index) => (
            <li key={step.title} className="relative card">
              <div className="flex items-center gap-4">
                <span className="center size-12 shrink-0 rounded-full bg-brand text-cta text-paper">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < admissionSteps.length - 1 && (
                  <span aria-hidden className="h-px flex-1 border-t border-dashed border-brand/30 max-lg:hidden" />
                )}
              </div>
              <h3 className="h5 mt-6">{step.title}</h3>
              <p className="mt-2 text-body text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
