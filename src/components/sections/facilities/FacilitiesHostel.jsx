import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { hostelRoutine } from "@/data/facilities";
import { photos } from "@/data/photos";

/** The residential side of the school */
export default function FacilitiesHostel() {
  return (
    <section id="hostel" className="section bg-brand tone-dark">
      <div className="container grid items-center gap-stack lg:grid-cols-12 lg:gap-grid">
        <div className="relative lg:col-span-6">
          <Photo
            photo={photos.studentsClassroom}
            sizes="(min-width: 64rem) 45vw, 100vw"
            className="aspect-4/3 rounded-media"
            data-img-effect
          />
          <p className="absolute top-4 left-4 rounded-full bg-paper px-4 py-2 text-caption font-semibold text-brand shadow-card">
            Residential school
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Badge tone="dark" data-reveal="fade">
            Hostel
          </Badge>
          <h2 className="mt-6" data-heading-effect>
            A second <em>home</em> on campus
          </h2>
          <p className="mt-6 text-body-lg text-paper/75" data-para-effect>
            Jahnawi Vidya Mandir is a residential school. Students who live in the hostel follow a calm, supervised
            routine that balances study, play and rest.
          </p>
          <ol className="mt-8 flex flex-col" data-reveal="stagger">
            {hostelRoutine.map((item, index) => (
              <li key={item} className="relative flex gap-4 pb-5 last:pb-0">
                {index < hostelRoutine.length - 1 && (
                  <span aria-hidden className="absolute top-8 bottom-0 left-[0.9375rem] w-px bg-paper/20" />
                )}
                <span className="center size-8 shrink-0 rounded-full border border-paper/25 bg-paper/10 text-caption font-semibold text-mint">
                  {index + 1}
                </span>
                <span className="pt-1 text-body text-paper/85">{item}</span>
              </li>
            ))}
          </ol>
          <Button href="/contact" variant="light" className="mt-8" data-reveal="fade">
            Ask about the hostel
          </Button>
        </div>
      </div>
    </section>
  );
}
