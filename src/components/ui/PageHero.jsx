import { RiArrowRightSLine } from "@remixicon/react";
import { Link } from "next-view-transitions";
import Photo from "@/components/ui/Photo";
import { getRoute } from "@/lib/seo";
import { cn } from "@/utils/cn";

/**
 * The opening of every inner page: breadcrumb, h1 (wrap the accent word in <em>), intro,
 * optional actions and a wide photo under the panel.
 *   <PageHero path="/about" title={<>Our <em>story</em></>} text="…" photo={photos.campusFront} />
 */
export default function PageHero({ path, title, text, actions, photo, className }) {
  const route = getRoute(path);

  return (
    <section className={cn("pt-page", className)}>
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-panel bg-surface px-6 py-14 text-center md:px-16 md:py-20">
          {/* Soft green glows, as in the CTA banner */}
          <span
            aria-hidden
            className="absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-brand/15 blur-3xl md:size-96"
          />
          <span
            aria-hidden
            className="absolute -right-20 -bottom-28 -z-10 size-72 rounded-full bg-mint/50 blur-3xl md:size-96"
          />

          <nav aria-label="Breadcrumb" className="flex justify-center" data-reveal="fade">
            <ol className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-eyebrow shadow-card">
              <li>
                <Link href="/" className="text-muted transition-colors hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-muted">
                <RiArrowRightSLine size={14} />
              </li>
              <li aria-current="page" className="text-brand">
                {route.label}
              </li>
            </ol>
          </nav>

          <h1 className="mx-auto mt-6 max-w-4xl" data-heading-effect>
            {title}
          </h1>
          {text && (
            <p className="mx-auto mt-5 max-w-2xl text-body-lg text-muted" data-para-effect>
              {text}
            </p>
          )}
          {actions && (
            <div className="mt-8 flex flex-wrap justify-center gap-3" data-reveal="fade">
              {actions}
            </div>
          )}
        </div>

        {photo && (
          <Photo
            photo={photo}
            priority
            sizes="(min-width: 80rem) 80rem, 100vw"
            className="mt-grid aspect-4/3 rounded-media md:aspect-21/8"
            data-img-effect
          />
        )}
      </div>
    </section>
  );
}
