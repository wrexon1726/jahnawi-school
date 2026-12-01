import {
  AcademicsApproach,
  AcademicsAssessment,
  AcademicsStages,
  AcademicsSubjects,
} from "@/components/sections/academics";
import PageAnimations from "@/components/animation/PageAnimations";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/data/photos";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/academics");

export default function AcademicsPage() {
  return (
    <>
      <JsonLd data={pageSchema("/academics")} />
      <PageHero
        path="/academics"
        title={
          <>
            Strong foundations, <em>joyful</em> learning
          </>
        }
        text="A CBSE-pattern curriculum from LKG to Grade 8, taught through activity, attention and everyday values."
        actions={<Button href="/admissions#apply">Apply for admission</Button>}
        photo={photos.studentsClassroom}
      />
      <AcademicsStages />
      <AcademicsSubjects />
      <AcademicsApproach />
      <AcademicsAssessment />
      <PageAnimations />
    </>
  );
}
