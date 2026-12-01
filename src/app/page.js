import {
  HomeAbout,
  HomeFaq,
  HomeHero,
  HomeLife,
  HomeParents,
  HomeStages,
  HomeTestimonials,
  HomeWhyUs,
} from "@/components/sections/home";
import PageAnimations from "@/components/animation/PageAnimations";
import JsonLd from "@/components/seo/JsonLd";
import { faqs } from "@/data/faqs";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={pageSchema("/", { faqs })} />
      <HomeHero />
      <HomeAbout />
      <HomeWhyUs />
      <HomeLife />
      <HomeStages />
      <HomeTestimonials />
      <HomeParents />
      <HomeFaq />
      <PageAnimations />
    </>
  );
}
