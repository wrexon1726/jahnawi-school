import SectionHeading from "@/components/ui/SectionHeading";
import { facilities } from "@/data/facilities";

export default function FacilitiesGrid() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="On campus"
          title={
            <>
              Everything a child needs to <em>thrive</em>
            </>
          }
          text="A simple, well-kept campus where children can study, play and — for our hostel students — live in safety."
          className="mx-auto"
        />

        <ul className="mt-stack grid gap-grid sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
          {facilities.map(({ title, text, Icon }) => (
            <li
              key={title}
              className="group card transition-[translate,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand hover:shadow-card"
            >
              <span className="center size-13 rounded-2xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-paper">
                <Icon size={24} aria-hidden />
              </span>
              <h3 className="h5 mt-6">{title}</h3>
              <p className="mt-2 text-body text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
