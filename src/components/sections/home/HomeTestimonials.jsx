import { RiDoubleQuotesL, RiStarFill } from "@remixicon/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/utils/cn";

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

/** Parent voices — the first card in green, as in the design */
export default function HomeTestimonials() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          title={
            <>
              Voices from our <em>school</em> family
            </>
          }
          text="What parents tell us about their children’s days at Jahnawi School."
          className="mx-auto"
        />

        <ul className="mt-stack grid gap-grid md:grid-cols-2" data-reveal="stagger">
          {testimonials.map((item, index) => {
            const featured = index === 0;
            return (
              <li
                key={item.name}
                className={cn(
                  "flex flex-col justify-between gap-8 rounded-card border p-6 md:p-8",
                  featured ? "border-brand bg-brand tone-dark" : "border-line bg-paper",
                )}
              >
                <figure className="flex h-full flex-col justify-between gap-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <RiDoubleQuotesL size={32} aria-hidden className={featured ? "text-mint" : "text-brand"} />
                      <div aria-hidden className="flex gap-0.5 text-accent">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <RiStarFill key={star} size={16} aria-hidden />
                        ))}
                      </div>
                    </div>
                    <h3 className="h5 mt-5">{item.title}</h3>
                    <blockquote className={cn("mt-3 text-body", featured ? "text-paper/80" : "text-muted")}>
                      <p>“{item.quote}”</p>
                    </blockquote>
                  </div>
                  <figcaption
                    className={cn(
                      "flex items-center gap-3 border-t pt-5",
                      featured ? "border-paper/15" : "border-line",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "center size-11 rounded-full text-caption font-semibold",
                        featured ? "bg-paper text-brand" : "bg-brand-soft text-brand",
                      )}
                    >
                      {initials(item.name)}
                    </span>
                    <span>
                      <span className="block font-semibold">{item.name}</span>
                      <span className={cn("text-caption", featured ? "text-paper/70" : "text-muted")}>{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
