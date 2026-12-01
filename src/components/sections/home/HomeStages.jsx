import { RiCheckLine } from "@remixicon/react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { stages } from "@/data/academics";

/** LKG to Grade 8 in three stages */
export default function HomeStages() {
  return (
    <section className="section bg-surface">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Academics"
            title={
              <>
                Learning that grows <em>with</em> your child
              </>
            }
            text="Three stages, one caring school — each building on the last, from first letters to secondary-school readiness."
          />
          <Button href="/academics" variant="outline" className="self-start md:self-auto" data-reveal="fade">
            Explore academics
          </Button>
        </div>

        <ul className="mt-stack grid gap-grid md:grid-cols-3" data-reveal="stagger">
          {stages.map((stage) => (
            <li key={stage.name} className="flex flex-col overflow-hidden rounded-card border border-line bg-paper">
              <Photo photo={stage.photo} sizes="(min-width: 48rem) 30vw, 100vw" className="aspect-16/10" />
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-soft px-3 py-1 text-eyebrow text-brand">{stage.grades}</span>
                  <span className="text-caption text-muted">{stage.ages}</span>
                </div>
                <h3 className="h4 mt-4">{stage.name}</h3>
                <p className="mt-3 text-body text-muted">{stage.text}</p>
                <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-line pt-5 text-caption">
                  {stage.focus.map((item) => (
                    <li key={item} className="flex gap-1.5">
                      <RiCheckLine size={16} aria-hidden className="mt-0.5 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
