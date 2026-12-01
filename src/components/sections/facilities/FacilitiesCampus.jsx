import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { photos } from "@/data/photos";

const views = [
  { photo: photos.campusBuilding, caption: "The classroom block", className: "md:col-span-7 md:row-span-2" },
  { photo: photos.campusCorridor, caption: "Classrooms along the verandah", className: "md:col-span-5" },
  { photo: photos.campusMorning, caption: "The courtyard before assembly", className: "md:col-span-5" },
];

/** Three views of the campus */
export default function FacilitiesCampus() {
  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our campus"
            title={
              <>
                Come and <em>see</em> for yourself
              </>
            }
            text="The best way to know a school is to walk through it. Parents are welcome to visit during school hours."
          />
          <Button href="/contact" variant="outline" className="self-start md:self-auto" data-reveal="fade">
            Plan a visit
          </Button>
        </div>

        <ul className="mt-stack grid gap-grid md:grid-cols-12" data-reveal="stagger">
          {views.map((view) => (
            <li key={view.caption} className={view.className}>
              <figure className="relative h-full overflow-hidden rounded-media">
                <Photo
                  photo={view.photo}
                  sizes="(min-width: 48rem) 50vw, 100vw"
                  className="aspect-4/3 h-full md:aspect-auto md:min-h-64"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-4 py-2 text-caption font-medium shadow-card backdrop-blur">
                  {view.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
