import { RiCustomerService2Line } from "@remixicon/react";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";
import { photos } from "@/data/photos";

/** Photo on the left, questions on the right — the same list is published as FAQPage data */
export default function HomeFaq() {
  return (
    <section id="faq" className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="FAQs"
          title={
            <>
              Frequently asked <em>questions</em>
            </>
          }
          className="mx-auto"
        />

        <div className="mt-stack grid items-start gap-grid lg:grid-cols-12">
          <div className="relative lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)] lg:col-span-5">
            <Photo
              photo={photos.campusCourtyard}
              sizes="(min-width: 64rem) 36vw, 100vw"
              className="aspect-4/3 rounded-media lg:aspect-4/5"
              data-img-effect
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-card bg-paper/95 p-4 shadow-float backdrop-blur md:inset-x-5 md:bottom-5">
              <span className="center size-12 shrink-0 rounded-full bg-brand text-paper">
                <RiCustomerService2Line size={22} aria-hidden />
              </span>
              <p className="flex-1 text-caption">
                <span className="block font-semibold text-ink">Still have a question?</span>
                <span className="text-muted">The school office is happy to help.</span>
              </p>
              <Button href="/contact" size="sm" arrow={false} className="max-sm:hidden">
                Contact
              </Button>
            </div>
          </div>

          <Accordion items={faqs} className="lg:col-span-7" />
        </div>
      </div>
    </section>
  );
}
