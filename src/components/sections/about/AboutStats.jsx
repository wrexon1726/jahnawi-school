import { stats } from "@/data/stats";

/** Key facts as big figures */
export default function AboutStats() {
  return (
    <section className="section">
      <div className="container">
        <ul className="grid grid-cols-2 gap-y-10 lg:grid-cols-4" data-reveal="stagger">
          {stats.map((stat) => (
            <li key={stat.label} className="border-line px-4 text-center odd:max-lg:border-r not-first:lg:border-l">
              <p className="text-stat text-brand">{stat.value}</p>
              <p className="mx-auto mt-3 max-w-40 text-caption text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
