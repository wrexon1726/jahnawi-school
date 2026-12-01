import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { photos } from "@/data/photos";

const strip = [photos.culturalProgramme, photos.diwaliRangoli, photos.flagHoisting, photos.classroomGathering];

/** A row of photos leading to the gallery */
export default function LifeGalleryTeaser() {
  return (
    <section className="section">
      <div className="container">
        <div className="grid items-center gap-stack overflow-hidden rounded-panel bg-brand p-6 tone-dark md:p-12 lg:grid-cols-12 lg:gap-grid">
          <div className="lg:col-span-5">
            <h2 data-heading-effect>
              More moments in the <em>gallery</em>
            </h2>
            <p className="mt-5 text-body-lg text-paper/75" data-para-effect>
              See our campus, classrooms and celebrations in pictures.
            </p>
            <Button href="/gallery" variant="light" className="mt-8" data-reveal="fade">
              Open the gallery
            </Button>
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:col-span-7" data-reveal="stagger">
            {strip.map((photo, index) => (
              <li key={photo.src} className={index % 2 ? "translate-y-6" : undefined}>
                <Photo photo={photo} sizes="(min-width: 64rem) 25vw, 50vw" className="aspect-4/3 rounded-card" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
