import { RiCheckboxCircleLine, RiInformationLine } from "@remixicon/react";
import Badge from "@/components/ui/Badge";
import { ageGuide, documents } from "@/data/admissions";

/** Age guide and the documents checklist, side by side */
export default function AdmissionsInfo() {
  return (
    <section id="documents" className="section bg-surface">
      <div className="container grid gap-grid lg:grid-cols-2">
        <div className="flex flex-col card" data-reveal>
          <Badge className="bg-surface shadow-none">Age guide</Badge>
          <h2 className="h3 mt-5">Which class is right for my child?</h2>
          <p className="mt-3 text-body text-muted">Age as on 31 March of the admission year.</p>
          <table className="mt-6 w-full text-left text-body">
            <thead>
              <tr className="border-b border-line text-caption text-muted">
                <th scope="col" className="pb-3 font-medium">
                  Class
                </th>
                <th scope="col" className="pb-3 font-medium">
                  Age
                </th>
              </tr>
            </thead>
            <tbody>
              {ageGuide.map((row) => (
                <tr key={row.className} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3.5 pr-4 font-semibold">
                    {row.className}
                  </th>
                  <td className="py-3.5 text-muted">{row.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-auto flex gap-2 pt-6 text-caption text-muted">
            <RiInformationLine size={18} aria-hidden className="shrink-0 text-brand" />
            The school office confirms the final class after meeting your child.
          </p>
        </div>

        <div className="card border-brand bg-brand tone-dark" data-reveal>
          <Badge tone="dark">Documents</Badge>
          <h2 className="h3 mt-5">What to bring to the school office</h2>
          <p className="mt-3 text-body text-paper/70">Originals for verification, with one photocopy of each.</p>
          <ul className="mt-6 flex flex-col gap-3">
            {documents.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl bg-paper/5 px-4 py-3 text-body">
                <RiCheckboxCircleLine size={20} aria-hidden className="mt-0.5 shrink-0 text-mint" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
