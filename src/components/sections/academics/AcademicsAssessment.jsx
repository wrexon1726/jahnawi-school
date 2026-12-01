import SectionHeading from "@/components/ui/SectionHeading";
import { assessment } from "@/data/academics";

export default function AcademicsAssessment() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Assessment"
          title={
            <>
              Progress you can <em>see</em>
            </>
          }
          text="Assessment at Jahnawi School is regular, fair and shared with parents — so no child falls behind unnoticed."
          className="mx-auto"
        />

        <ol className="mt-stack grid gap-grid sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
          {assessment.map((item, index) => (
            <li key={item.title} className="relative overflow-hidden card">
              <span
                aria-hidden
                className="absolute -top-3 -right-1 text-[5rem] leading-none font-semibold text-surface"
              >
                {index + 1}
              </span>
              <span className="relative center size-10 rounded-full bg-brand text-cta text-paper">{index + 1}</span>
              <h3 className="h5 relative mt-6">{item.title}</h3>
              <p className="relative mt-2 text-body text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
