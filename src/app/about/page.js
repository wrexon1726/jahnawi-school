import PageAnimations from "@/components/animation/PageAnimations";
import { AboutMotto, AboutStats, AboutStory, AboutValues } from "@/components/sections/about";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/data/photos";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/about");

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageSchema("/about")} />
      <PageHero
        path="/about"
        title={
          <>
            A caring school with a <em>purpose</em>
          </>
        }
        text="For more than two decades, Jahnawi Vidya Mandir has helped the children of Gola and Ramgarh grow in knowledge, discipline and humility."
        actions={
          <>
            <Button href="/admissions">Admissions</Button>
            <Button href="/contact" variant="outline" arrow={false}>
              Visit the school
            </Button>
          </>
        }
        photo={photos.campusFront}
      />
      <AboutStory />
      <AboutMotto />
      <AboutValues />
      <AboutStats />
      <PageAnimations />
    </>
  );
}
