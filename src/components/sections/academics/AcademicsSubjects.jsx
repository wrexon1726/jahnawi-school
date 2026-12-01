import SectionHeading from "@/components/ui/SectionHeading";
import { subjects } from "@/data/academics";

export default function AcademicsSubjects() {
  return (
    <section className="section bg-surface">
      <div className="container grid gap-stack lg:grid-cols-12 lg:gap-grid">
        <SectionHeading
          eyebrow="Subjects"
          title={
            <>
              A full, <em>balanced</em> timetable
            </>
          }
          text="Languages, mathematics and sciences sit alongside art, music, sport and values — because children learn best when the whole child is engaged."
          className="lg:col-span-4"
        />

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8" data-reveal="stagger">
          {subjects.map(({ name, Icon }) => (
            <li
              key={name}
              className="group flex items-center gap-3 rounded-card border border-line bg-paper p-4 transition-colors duration-300 hover:border-brand md:p-5"
            >
              <span className="center size-11 shrink-0 rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-paper">
                <Icon size={20} aria-hidden />
              </span>
              <span className="text-body leading-tight font-medium">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
