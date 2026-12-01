import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { admissionFaqs } from "@/data/faqs";

export default function AdmissionsFaq() {
  return (
    <section className="section border-t border-line">
      <div className="container grid gap-stack lg:grid-cols-12 lg:gap-grid">
        <SectionHeading
          eyebrow="Admission FAQs"
          title={
            <>
              Questions parents <em>often</em> ask
            </>
          }
          className="lg:col-span-4"
        />
        <Accordion items={admissionFaqs} className="lg:col-span-8" />
      </div>
    </section>
  );
}
