import PageAnimations from "@/components/animation/PageAnimations";
import { AdmissionsApply, AdmissionsFaq, AdmissionsInfo, AdmissionsProcess } from "@/components/sections/admissions";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { admissionFaqs } from "@/data/faqs";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/admissions");

export default function AdmissionsPage() {
  return (
    <>
      <JsonLd data={pageSchema("/admissions", { faqs: admissionFaqs })} />
      <PageHero
        path="/admissions"
        title={
          <>
            Admissions open for <em>{siteConfig.admissions.session}</em>
          </>
        }
        text={`Apply online for ${siteConfig.admissions.classes[0]} to ${siteConfig.admissions.classes.at(-1)} — day scholars and hostel students welcome.`}
        actions={
          <>
            <Button href="#apply">Start your application</Button>
            <Button href="#documents" variant="outline" arrow={false}>
              Documents required
            </Button>
          </>
        }
      />
      <AdmissionsProcess />
      <AdmissionsInfo />
      <AdmissionsApply />
      <AdmissionsFaq />
      <PageAnimations />
    </>
  );
}
