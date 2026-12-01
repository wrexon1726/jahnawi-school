import { RiCheckLine } from "@remixicon/react";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { stages } from "@/data/academics";
import { cn } from "@/utils/cn";

/** Each stage in its own row, photo and text alternating sides */
export default function AcademicsStages() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Stages of learning"
          title={
            <>
              From first words to <em>big</em> ideas
            </>
          }
          text="Every stage has its own goals and teaching style, and each one prepares children for the next."
          className="mx-auto"
        />

        <div className="mt-stack flex flex-col gap-grid">
          {stages.map((stage, index) => (
            <article
              key={stage.name}
              className="grid items-center gap-grid overflow-hidden rounded-panel border border-line bg-paper p-3 md:grid-cols-2 md:p-4"
            >
              <Photo
                photo={stage.photo}
                sizes="(min-width: 48rem) 40vw, 100vw"
                className={cn("aspect-16/11 rounded-media", index % 2 && "md:order-last")}
                data-img-effect
              />
              <div className="p-4 md:p-8 lg:p-12">
                <p className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand px-3.5 py-1.5 text-eyebrow text-paper">{stage.grades}</span>
                  <span className="rounded-full bg-surface px-3.5 py-1.5 text-eyebrow text-muted">{stage.ages}</span>
                </p>
                <h3 className="mt-5" data-heading-effect>
                  {stage.name}
                </h3>
                <p className="mt-4 text-body-lg text-muted" data-para-effect>
                  {stage.text}
                </p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2" data-reveal="stagger">
                  {stage.focus.map((item) => (
                    <li key={item} className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-body">
                      <span className="center size-6 shrink-0 rounded-full bg-brand-soft text-brand">
                        <RiCheckLine size={15} aria-hidden />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
