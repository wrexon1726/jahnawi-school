import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { activities } from "@/data/activities";

export default function LifeActivities() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Clubs & activities"
          title={
            <>
              Every child finds their <em>spark</em>
            </>
          }
          text="Beyond lessons, the week is full of chances to create, move, perform and explore."
          className="mx-auto"
        />

        <ul className="mt-stack grid gap-grid md:grid-cols-3" data-reveal="stagger">
          {activities.map((activity) => (
            <li
              key={activity.title}
              className="group flex flex-col items-center card text-center transition-[translate,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand hover:shadow-card"
            >
              <div className="center size-28 rounded-full bg-brand-soft transition-colors duration-300 group-hover:bg-mint/60">
                <Image src={activity.icon} alt="" width={80} height={80} className="size-20 mix-blend-multiply" />
              </div>
              <h3 className="h4 mt-6">{activity.title}</h3>
              <p className="mt-3 max-w-xs text-body text-muted">{activity.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
