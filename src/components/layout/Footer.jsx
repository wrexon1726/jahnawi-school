import { RiMailLine, RiMapPin2Line, RiPhoneLine, RiTimeLine } from "@remixicon/react";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import DevHint from "@/components/ui/DevHint";
import NavLink from "@/components/ui/NavLink";
import SocialLinks from "@/components/ui/SocialLinks";
import { navigation, siteConfig } from "@/config/site";
import { formatAddress, telHref } from "@/utils/format";

const parentLinks = [
  { label: "Admission process", href: "/admissions" },
  { label: "Enrol online", href: "/admissions#apply" },
  { label: "Documents required", href: "/admissions#documents" },
  { label: "Hostel", href: "/facilities#hostel" },
  { label: "Parents’ questions", href: "/#faq" },
];

/** The "Start your journey" card that sits across the white page and the green footer */
function CtaBanner() {
  const { admissions } = siteConfig;

  return (
    <div className="relative isolate overflow-hidden rounded-panel border border-line bg-paper px-6 py-14 text-center shadow-float md:px-16 md:py-20">
      <span
        aria-hidden
        className="absolute top-1/2 -left-32 -z-10 size-80 -translate-y-1/2 rounded-full bg-brand/20 blur-3xl"
      />
      <span
        aria-hidden
        className="absolute top-1/2 -right-32 -z-10 size-80 -translate-y-1/2 rounded-full bg-mint/70 blur-3xl"
      />

      {admissions.open && (
        <p className="mx-auto mb-5 w-fit rounded-full bg-brand-soft px-3.5 py-1.5 text-eyebrow text-brand">
          Admissions open · {admissions.session}
        </p>
      )}
      <h2 className="mx-auto max-w-2xl" data-heading-effect>
        Start your child’s journey toward a <em>brighter</em> future
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-body-lg text-muted" data-para-effect>
        Join a caring school community in Gola where every child is known, encouraged and prepared for what comes next.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3" data-reveal="fade">
        <Button href="/admissions#apply">Apply for admission</Button>
        <Button href="/contact" variant="outline" arrow={false}>
          Talk to us
        </Button>
      </div>
    </div>
  );
}

export default function Footer() {
  const { contact, address, school } = siteConfig;
  const fullAddress = formatAddress(address);
  const year = new Date().getFullYear();

  const visit = [
    fullAddress && { Icon: RiMapPin2Line, label: fullAddress, href: siteConfig.mapUrl },
    contact.phone && { Icon: RiPhoneLine, label: contact.phone, href: telHref(contact.phone) },
    contact.email && { Icon: RiMailLine, label: contact.email, href: `mailto:${contact.email}` },
    contact.hours && { Icon: RiTimeLine, label: contact.hours },
  ].filter(Boolean);

  return (
    <footer>
      <div className="relative">
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-brand" />
        <div className="relative container">
          <CtaBanner />
        </div>
      </div>

      <div className="bg-brand tone-dark">
        <div className="container grid gap-x-grid gap-y-12 pt-section pb-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="md:col-span-2 lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm text-body text-paper/70">{siteConfig.description}</p>
            <SocialLinks tone="dark" className="mt-6" />
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="h6 text-paper">Explore</p>
            <ul className="mt-5 flex flex-col gap-3 text-body">
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="text-paper/70 transition-colors hover:text-paper">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="For parents" className="lg:col-span-3">
            <p className="h6 text-paper">For parents</p>
            <ul className="mt-5 flex flex-col gap-3 text-body">
              {parentLinks.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="text-paper/70 transition-colors hover:text-paper">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 lg:col-span-3">
            <p className="h6 text-paper">Visit us</p>
            <ul className="mt-5 flex flex-col gap-4 text-body">
              {visit.map(({ Icon, label, href }) => (
                <li key={label} className="flex gap-3">
                  <Icon size={20} aria-hidden className="mt-0.5 shrink-0 text-mint" />
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-paper/70 transition-colors hover:text-paper"
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="text-paper/70">{label}</span>
                  )}
                </li>
              ))}
              {!contact.phone && (
                <li>
                  <DevHint>the school phone, email and hours</DevHint>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="container">
          <div className="flex flex-col gap-4 border-t border-paper/15 py-7 text-caption text-paper/60 md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {siteConfig.legalName}. All rights reserved.{" "}
              <span lang="sa" className="text-paper/80">
                {school.motto.original}
              </span>
            </p>
            {navigation.legal.length > 0 && (
              <ul className="flex flex-wrap gap-6">
                {navigation.legal.map((item) => (
                  <li key={item.href}>
                    <NavLink href={item.href} className="transition-colors hover:text-paper">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
