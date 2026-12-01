import PageAnimations from "@/components/animation/PageAnimations";
import Button from "@/components/ui/Button";
import { navigation } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "Page not found", noIndex: true });

export default function NotFound() {
  return (
    <section className="pt-page pb-section">
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-panel bg-surface px-6 py-16 text-center md:py-24">
          <span aria-hidden className="absolute -top-24 -left-24 -z-10 size-80 rounded-full bg-brand/15 blur-3xl" />
          <span aria-hidden className="absolute -right-20 -bottom-28 -z-10 size-80 rounded-full bg-mint/50 blur-3xl" />
          <p className="text-stat text-brand">404</p>
          <h1 className="mx-auto mt-6 max-w-2xl">
            This page has <em>moved</em> or doesn’t exist
          </h1>
          <p className="mx-auto mt-5 max-w-md text-body-lg text-muted">
            Try one of these pages instead, or head back to the home page.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/">Back home</Button>
            <Button href="/admissions" variant="outline" arrow={false}>
              Admissions
            </Button>
          </div>
          <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
            {navigation.main.slice(1).map((item) => (
              <li key={item.href}>
                <Button href={item.href} variant="soft" size="sm" arrow={false}>
                  {item.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <PageAnimations />
    </section>
  );
}
