import { Link } from "next-view-transitions";
import PageAnimations from "@/components/animation/PageAnimations";
import LegalBody from "@/components/sections/legal/LegalBody";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/privacy-policy");

export default function PrivacyPolicyPage() {
  const { legalName, name } = siteConfig;

  return (
    <>
      <JsonLd data={pageSchema("/privacy-policy")} />
      <PageHero
        path="/privacy-policy"
        title={
          <>
            Privacy <em>policy</em>
          </>
        }
        text={`How ${name} handles the information you share through this website.`}
      />
      <LegalBody updated="1 December 2026">
        <h2>Who we are</h2>
        <p>
          This website belongs to {legalName} (“{name}”, “the school”, “we”), a co-educational residential school in
          Gola, Ramgarh, Jharkhand. This policy explains what we collect through the website, why, and what choices you
          have.
        </p>

        <h2>What we collect</h2>
        <p>We only collect what you choose to send us through the two forms on this website:</p>
        <ul>
          <li>
            <strong>Contact form</strong> — your name, mobile number, email (optional), the subject and your message.
          </li>
          <li>
            <strong>Admission enrolment form</strong> — the student’s name, date of birth, gender, class and session
            applied for, day or hostel preference, previous school, blood group and any medical notes you add; parents’
            or guardian’s names, occupations and mobile numbers; email; and the family’s address.
          </li>
        </ul>
        <p>
          We also record the date and time of each submission. The website does not use advertising or tracking cookies;
          the map on the contact page is provided by Google, which may set its own cookies. Your browser may keep an
          unfinished admission form on your own device so you can continue it later; it is deleted when you send the
          form, and you can clear it at any time by choosing “Start fresh”.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry or call you about your child’s application.</li>
          <li>To arrange a campus visit, the interaction with your child and document verification.</li>
          <li>To keep the child safe — for example, medical notes are shared only with the staff who need them.</li>
        </ul>
        <p>We never sell your information or use it for marketing by anyone else.</p>

        <h2>Where it is kept</h2>
        <p>
          Form submissions are stored in a private Google Sheets spreadsheet that only authorised school staff can open.
          Information is sent to it over an encrypted (HTTPS) connection. Google acts as our storage provider under its
          own security and privacy terms.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Enquiries are kept for up to one year. Applications are kept for the admission session they relate to; if your
          child joins the school, the details become part of the student’s school record.
        </p>

        <h2>Children’s information</h2>
        <p>
          The admission form is meant to be filled in by a parent or guardian. We ask only for the details we need to
          consider an application and to care for the child.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us to show you, correct or delete the information you sent through this website by contacting the
          school office through the <Link href="/contact">contact page</Link>. Please quote your reference number if you
          have one.
        </p>

        <h2>Changes to this policy</h2>
        <p>If we change how we handle information, we will update this page and the date at the top.</p>
      </LegalBody>
      <PageAnimations />
    </>
  );
}
