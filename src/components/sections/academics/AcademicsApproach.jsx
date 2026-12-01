import Badge from "@/components/ui/Badge";
import Photo from "@/components/ui/Photo";
import { approach } from "@/data/academics";
import { photos } from "@/data/photos";

/** How we teach — green panel with numbered points */
export default function AcademicsApproach() {
  return (
    <section className="section bg-brand tone-dark">
      <div className="container grid items-center gap-stack lg:grid-cols-12 lg:gap-grid">
        <div className="lg:col-span-5">
          <Badge tone="dark" data-reveal="fade">
            How we teach
          </Badge>
          <h2 className="mt-6" data-heading-effect>
            Lessons children <em>remember</em>
          </h2>
          <p className="mt-6 text-body-lg text-paper/75" data-para-effect>
            We follow the CBSE pattern, and we teach it the way children learn: by seeing, doing, asking and practising
            — with a teacher who knows them well.
          </p>
          <Photo
            photo={photos.classroomTribute}
            sizes="(min-width: 64rem) 36vw, 100vw"
            className="mt-stack aspect-16/10 rounded-media"
            data-img-effect
          />
        </div>

        <ol className="flex flex-col gap-3 lg:col-span-6 lg:col-start-7" data-reveal="stagger">
          {approach.map((item, index) => (
            <li key={item.title} className="flex gap-5 rounded-card border border-paper/15 bg-paper/5 p-6 md:p-7">
              <span className="text-stat text-mint md:text-[2.75rem]">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="h5">{item.title}</h3>
                <p className="mt-2 text-body text-paper/75">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
