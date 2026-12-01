import { RiCalendarEventLine, RiMapPin2Line } from "@remixicon/react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/photos";

/** A big campus photo with the green event card over it — the design's "ceremony" block */
export default function HomeLife() {
  return (
    <section className="section pt-0">
      <div className="container">
        <div className="relative overflow-hidden rounded-panel">
          <Photo
            photo={photos.flagHoisting}
            sizes="(min-width: 80rem) 80rem, 100vw"
            className="aspect-4/5 md:aspect-21/9"
            imageClassName="object-[50%_35%]"
            data-img-effect
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent md:hidden"
          />

          <div className="absolute inset-x-3 bottom-3 md:inset-x-auto md:bottom-8 md:left-8 md:max-w-md">
            <div className="rounded-card bg-brand/95 p-6 tone-dark backdrop-blur md:p-8" data-reveal>
              <p className="text-eyebrow text-mint">Life beyond the classroom</p>
              <h2 className="h3 mt-3">National days, festivals & cultural programmes</h2>
              <ul className="mt-5 flex flex-col gap-2 text-caption text-paper/80">
                <li className="flex items-center gap-2">
                  <RiCalendarEventLine size={16} aria-hidden className="text-mint" />
                  Independence Day, Republic Day, Diwali and more
                </li>
                <li className="flex items-center gap-2">
                  <RiMapPin2Line size={16} aria-hidden className="text-mint" />
                  On campus, {siteConfig.address.city}, {siteConfig.address.district}
                </li>
              </ul>
              <Button href="/student-life" variant="light" size="sm" className="mt-6">
                See student life
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
