import PageAnimations from "@/components/animation/PageAnimations";
import { FacilitiesCampus, FacilitiesGrid, FacilitiesHostel } from "@/components/sections/facilities";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/data/photos";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/facilities");

export default function FacilitiesPage() {
  return (
    <>
      <JsonLd data={pageSchema("/facilities")} />
      <PageHero
        path="/facilities"
        title={
          <>
            A safe, <em>caring</em> campus
          </>
        }
        text="Classrooms, play areas and a residential hostel in a quiet corner of Gola — built around the everyday needs of children."
        photo={photos.campusCourtyard}
      />
      <FacilitiesGrid />
      <FacilitiesHostel />
      <FacilitiesCampus />
      <PageAnimations />
    </>
  );
}
