import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/photos";
import { establishedYears } from "@/data/stats";

const figures = [
  { value: `${establishedYears}+`, label: "Years of care, learning and values", progress: "w-[85%]" },
  { value: "10", label: "Classes, from LKG to Grade 8", progress: "w-[65%]" },
];

/** The green "since 1999" panel */
export default function HomeAbout() {
  const { school } = siteConfig;

  return (
    <section className="section bg-brand tone-dark">
      <div className="container grid gap-stack lg:grid-cols-12 lg:gap-grid">
        <div className="flex flex-col gap-stack lg:col-span-5">
          <Photo
            photo={photos.studentsClassroom}
            sizes="(min-width: 64rem) 36vw, 100vw"
            className="aspect-4/3 rounded-media lg:aspect-auto lg:min-h-96 lg:flex-1"
            data-img-effect
          />
          <div className="grid grid-cols-2 gap-grid" data-reveal="stagger">
            {figures.map((figure) => (
              <div key={figure.label} className="border-paper/20 not-first:border-l not-first:pl-grid">
                <p className="text-stat">{figure.value}</p>
                <p className="mt-3 max-w-44 text-caption text-paper/70">{figure.label}</p>
                <div className="mt-5 h-0.5 bg-paper/15">
                  <div className={`h-full bg-mint ${figure.progress}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start lg:col-span-7 lg:pl-16">
          <Badge tone="dark" data-reveal="fade">
            Since {school.established}
          </Badge>
          <h2 className="mt-6 max-w-xl" data-heading-effect>
            The right start turns <em>dreams</em> into lifelong achievement.
          </h2>
          <p className="mt-6 max-w-xl text-body-lg text-paper/75" data-para-effect>
            Founded in {school.established} in Gola, Ramgarh, {siteConfig.legalName} has spent more than two decades
            nurturing children from {school.classes} with care, creativity and strong values. Our motto,{" "}
            <span lang="sa">“{school.motto.original}”</span> — {school.motto.meaning.toLowerCase()} — guides how we
            teach and how our students grow.
          </p>
          <Button href="/about" variant="light" className="mt-8" data-reveal="fade">
            Our story
          </Button>
          <Photo
            photo={photos.culturalProgramme}
            sizes="(min-width: 64rem) 45vw, 100vw"
            className="mt-stack aspect-16/10 w-full rounded-media"
            data-img-effect
          />
        </div>
      </div>
    </section>
  );
}
