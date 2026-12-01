import Badge from "@/components/ui/Badge";
import Photo from "@/components/ui/Photo";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/photos";

export default function AboutStory() {
  const { school } = siteConfig;

  return (
    <section className="section">
      <div className="container grid items-center gap-stack lg:grid-cols-12 lg:gap-grid">
        <div className="lg:col-span-6 lg:pr-12">
          <Badge data-reveal="fade">Our story</Badge>
          <h2 className="mt-6" data-heading-effect>
            Rooted in Gola, growing since <em>{school.established}</em>
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-body-lg text-muted" data-para-effect>
            <p>{siteConfig.summary}</p>
            <p>
              What began as a small school has grown into a trusted place of learning for families across Ramgarh
              district. Day scholars and hostel students study side by side, guided by teachers who see their work as a
              calling — to help each child learn well, behave well and grow in confidence.
            </p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-grid border-t border-line pt-8" data-reveal="stagger">
            {[
              ["Established", school.established],
              ["Classes", school.classes],
              ["Curriculum", school.curriculum],
              ["School type", school.kind],
            ].map(([term, detail]) => (
              <div key={term}>
                <dt className="text-caption text-muted">{term}</dt>
                <dd className="mt-1 font-semibold text-ink">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative pb-16 lg:col-span-6">
          <Photo
            photo={photos.campusMorning}
            sizes="(min-width: 64rem) 40vw, 100vw"
            className="aspect-4/3 w-[86%] rounded-media"
            data-img-effect
          />
          <Photo
            photo={photos.classroomGathering}
            sizes="(min-width: 64rem) 24vw, 60vw"
            className="absolute right-0 bottom-0 aspect-4/3 w-[58%] rounded-card border-4 border-paper shadow-float"
            data-reveal
          />
        </div>
      </div>
    </section>
  );
}
