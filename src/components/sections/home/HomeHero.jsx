import { RiCompass3Line } from "@remixicon/react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/photos";
import { establishedYears } from "@/data/stats";

const faces = [photos.studentsClassroom, photos.flagHoisting, photos.diwaliRangoli];

export default function HomeHero() {
  const { admissions, school } = siteConfig;

  return (
    <section className="pt-page pb-section">
      <div className="container grid items-center gap-stack lg:grid-cols-12 lg:gap-grid">
        <div className="flex flex-col items-start lg:col-span-6 lg:pr-8">
          <Badge data-reveal="fade">
            {admissions.open ? `Admissions open · ${admissions.session}` : "Educate · Inspire · Grow"}
          </Badge>
          <h1 className="mt-6" data-heading-effect>
            Where young minds grow into <em>confident</em> learners
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-muted" data-para-effect>
            A co-educational residential and day school in Gola, Ramgarh — teaching {school.classes} on the{" "}
            {school.curriculum} since {school.established}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal="fade">
            <Button href="/admissions#apply">Apply now</Button>
            <Button href="/facilities" variant="outline" icon={RiCompass3Line}>
              Explore campus
            </Button>
          </div>

          <div
            className="mt-12 flex w-full flex-wrap items-center gap-x-10 gap-y-6 border-t border-line pt-8"
            data-reveal="fade"
          >
            <div>
              <p className="text-stat text-ink">{establishedYears}+</p>
              <p className="mt-2 text-caption text-muted">Years of nurturing learners</p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-line bg-paper py-1.5 pr-5 pl-1.5 shadow-card">
              <div className="flex -space-x-2.5">
                {faces.map((face) => (
                  <Photo
                    key={face.src}
                    photo={{ ...face, alt: "" }}
                    sizes="48px"
                    className="size-10 rounded-full border-2 border-paper"
                  />
                ))}
              </div>
              <p className="text-caption leading-tight">
                <span className="block font-semibold text-ink">LKG – Grade 8</span>
                <span className="text-muted">Co-ed · Day & hostel</span>
              </p>
            </div>
          </div>
        </div>

        <div className="relative pb-10 lg:col-span-6 lg:pb-0">
          <Photo
            photo={photos.campusFront}
            priority
            sizes="(min-width: 64rem) 45vw, 100vw"
            className="aspect-[4/3.4] rounded-media lg:ml-auto lg:w-[88%]"
            data-img-effect
          />
          <Photo
            photo={photos.studentsClassroom}
            sizes="(min-width: 48rem) 18rem, 50vw"
            className="absolute bottom-0 left-4 aspect-4/3 w-[46%] rounded-card border-4 border-paper shadow-float lg:bottom-10 lg:left-0 lg:w-[42%]"
            data-reveal
          />
          <p
            className="absolute top-5 right-5 rounded-full bg-paper/95 px-4 py-2 text-caption font-medium shadow-card backdrop-blur"
            data-reveal="fade"
          >
            <span className="text-brand">{school.curriculum}</span> · Since {school.established}
          </p>
        </div>
      </div>
    </section>
  );
}
