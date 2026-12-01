import { RiArrowRightUpLine } from "@remixicon/react";
import { Link } from "next-view-transitions";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { parentQuestions } from "@/data/parents";

/** The green list of first questions — the design's "news" block */
export default function HomeParents() {
  return (
    <section className="section bg-brand tone-dark">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="For parents"
            title={
              <>
                Everything parents ask us <em>first</em>
              </>
            }
          />
          <Button href="/contact" variant="ghost" className="self-start md:self-auto" data-reveal="fade">
            Ask a question
          </Button>
        </div>

        <ul className="mt-stack flex flex-col gap-3" data-reveal="stagger">
          {parentQuestions.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="group flex items-center gap-4 rounded-card border border-paper/15 bg-paper/5 px-4 py-4 transition-colors duration-300 hover:bg-paper hover:text-ink md:gap-8 md:px-6 md:py-5"
              >
                <span className="w-24 shrink-0 rounded-full border border-paper/20 px-3 py-1.5 text-center text-eyebrow text-paper/80 transition-colors group-hover:border-line group-hover:text-brand max-sm:hidden">
                  {item.topic}
                </span>
                <span className="h6 flex-1">{item.title}</span>
                <span className="rounded-full bg-brand px-4 py-2 text-cta text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:hidden">
                  Read more
                </span>
                <span
                  aria-hidden
                  className="center size-9 shrink-0 rounded-full border border-paper/25 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-paper"
                >
                  <RiArrowRightUpLine size={18} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
