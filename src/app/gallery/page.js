import PageAnimations from "@/components/animation/PageAnimations";
import { GalleryGrid } from "@/components/sections/gallery";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/gallery");

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={pageSchema("/gallery")} />
      <PageHero
        path="/gallery"
        title={
          <>
            Life at Jahnawi, in <em>pictures</em>
          </>
        }
        text="Our campus, our classrooms and the celebrations that fill the school year."
      />
      <GalleryGrid />
      <PageAnimations />
    </>
  );
}
