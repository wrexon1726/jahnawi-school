import PageAnimations from "@/components/animation/PageAnimations";
import { LifeActivities, LifeCelebrations, LifeGalleryTeaser } from "@/components/sections/student-life";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/data/photos";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/student-life");

export default function StudentLifePage() {
  return (
    <>
      <JsonLd data={pageSchema("/student-life")} />
      <PageHero
        path="/student-life"
        title={
          <>
            Learning that goes <em>beyond</em> books
          </>
        }
        text="Arts, sports, clubs, festivals and national celebrations — the moments children remember long after school."
        photo={photos.culturalProgramme}
      />
      <LifeActivities />
      <LifeCelebrations />
      <LifeGalleryTeaser />
      <PageAnimations />
    </>
  );
}
