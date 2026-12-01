import { RiEyeLine, RiFocus3Line } from "@remixicon/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { mission, values, vision } from "@/data/about";

export default function AboutValues() {
  return (
    <section className="section bg-surface">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Mission & values"
          title={
            <>
              What we stand <em>for</em>
            </>
          }
          className="mx-auto"
        />

        <div className="mt-stack grid gap-grid md:grid-cols-2" data-reveal="stagger">
          {[
            { title: "Our mission", text: mission, Icon: RiFocus3Line },
            { title: "Our vision", text: vision, Icon: RiEyeLine },
          ].map(({ title, text, Icon }) => (
            <div key={title} className="flex flex-col gap-5 card md:flex-row md:gap-6">
              <span className="center size-14 shrink-0 rounded-2xl bg-brand text-paper">
                <Icon size={26} aria-hidden />
              </span>
              <div>
                <h3 className="h4">{title}</h3>
                <p className="mt-3 text-body-lg text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <ul className="mt-grid grid gap-grid sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
          {values.map(({ title, text, Icon }) => (
            <li key={title} className="card">
              <span className="center size-12 rounded-full bg-brand-soft text-brand">
                <Icon size={22} aria-hidden />
              </span>
              <h3 className="h5 mt-5">{title}</h3>
              <p className="mt-2 text-body text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
