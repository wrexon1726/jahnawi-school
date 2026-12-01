import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { celebrations } from "@/data/activities";

export default function LifeCelebrations() {
  return (
    <section className="section bg-surface">
      <div className="container">
        <SectionHeading
          eyebrow="Events & celebrations"
          title={
            <>
              A year full of <em>colour</em>
            </>
          }
          text="Festivals, national days and cultural programmes bring students, teachers and families together."
        />

        <ul className="mt-stack grid gap-grid md:grid-cols-2" data-reveal="stagger">
          {celebrations.map((item) => (
            <li key={item.title} className="group overflow-hidden rounded-card border border-line bg-paper">
              <div className="overflow-hidden">
                <Photo
                  photo={item.photo}
                  sizes="(min-width: 48rem) 45vw, 100vw"
                  className="aspect-16/9 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="h4">{item.title}</h3>
                <p className="mt-3 text-body text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
