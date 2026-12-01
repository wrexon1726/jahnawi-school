import { Link } from "next-view-transitions";
import PageAnimations from "@/components/animation/PageAnimations";
import LegalBody from "@/components/sections/legal/LegalBody";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/terms");

export default function TermsPage() {
  const { legalName, name } = siteConfig;

  return (
    <>
      <JsonLd data={pageSchema("/terms")} />
      <PageHero
        path="/terms"
        title={
          <>
            Terms of <em>use</em>
          </>
        }
        text={`The simple rules for using the ${name} website and its online forms.`}
      />
      <LegalBody updated="1 December 2026">
        <h2>About this website</h2>
        <p>
          This website is run by {legalName} to share information about the school with parents and the community. By
          using it, you agree to these terms.
        </p>

        <h2>Information on the website</h2>
        <p>
          We try to keep everything here accurate and up to date, but details such as classes, facilities, events and
          admission dates can change. Please confirm anything important with the school office before relying on it.
        </p>

        <h2>Online forms</h2>
        <ul>
          <li>Please give true and complete information, and only submit details you are entitled to share.</li>
          <li>
            Sending the admission form registers your interest. It does not guarantee a seat — admission is confirmed
            only after the interaction, document verification and the formalities at the school office.
          </li>
          <li>The reference number you receive confirms that your form reached us.</li>
          <li>Please don’t use the forms to send spam, advertising or anything unlawful.</li>
        </ul>

        <h2>Photos and content</h2>
        <p>
          The text, photos and logo on this website belong to the school. Please ask before reusing them. If you see a
          photo of your child that you would like removed, contact us and we will take it down.
        </p>

        <h2>Links to other websites</h2>
        <p>
          Some links, such as maps, lead to other websites. We are not responsible for their content or privacy
          practices.
        </p>

        <h2>Your privacy</h2>
        <p>
          How we handle the information you send is explained in our <Link href="/privacy-policy">privacy policy</Link>.
        </p>

        <h2>Questions</h2>
        <p>
          If you have any questions about these terms, please reach out through the{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </LegalBody>
      <PageAnimations />
    </>
  );
}
