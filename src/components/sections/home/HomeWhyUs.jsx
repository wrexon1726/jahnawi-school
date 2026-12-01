import Image from "next/image";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { reasons } from "@/data/parents";
import { cn } from "@/utils/cn";

/** Three reasons, the middle card highlighted — as in the design */
export default function HomeWhyUs() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Why choose us"
          title={
            <>
              A school that gives every child a <em>strong</em> start
            </>
          }
          text="Small-town warmth with big ambitions: we help children from Gola and nearby villages learn well, behave well and believe in themselves."
          className="mx-auto"
        />

        <ul className="mt-stack grid gap-grid md:grid-cols-3" data-reveal="stagger">
          {reasons.map((reason, index) => {
            const featured = index === 1;
            return (
              <li
                key={reason.title}
                className={cn(
                  "group flex flex-col items-center card text-center transition-[translate,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand hover:shadow-card",
                  featured && "border-brand shadow-card ring-4 ring-brand-soft",
                )}
              >
                <div className="center size-24 rounded-full bg-brand-soft">
                  <Image src={reason.icon} alt="" width={64} height={64} className="size-16 mix-blend-multiply" />
                </div>
                <h3 className="h5 mt-6">{reason.title}</h3>
                <p className="mt-3 max-w-xs text-body text-muted">{reason.text}</p>
                <Button
                  href={reason.href}
                  variant={featured ? "solid" : "soft"}
                  size="sm"
                  className="mt-7 w-full max-w-60"
                  aria-label={`Read more: ${reason.title}`}
                >
                  Read more
                </Button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
