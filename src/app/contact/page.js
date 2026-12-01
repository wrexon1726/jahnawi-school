import PageAnimations from "@/components/animation/PageAnimations";
import { ContactSection } from "@/components/sections/contact";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageSchema("/contact")} />
      <PageHero
        path="/contact"
        title={
          <>
            We’d love to <em>hear</em> from you
          </>
        }
        text="Send the school office a message, plan a visit to the campus in Gola, or ask anything about admissions."
      />
      <ContactSection />
      <PageAnimations />
    </>
  );
}
