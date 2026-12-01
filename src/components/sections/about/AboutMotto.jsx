import { siteConfig } from "@/config/site";

/** The school motto, from the signboard */
export default function AboutMotto() {
  const { motto } = siteConfig.school;

  return (
    <section className="section pt-0">
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-panel bg-brand px-6 py-16 text-center tone-dark md:px-16 md:py-24">
          <span
            aria-hidden
            className="absolute -top-32 left-1/2 -z-10 size-[28rem] -translate-x-1/2 rounded-full bg-mint/15 blur-3xl"
          />
          <p className="text-eyebrow text-mint" data-reveal="fade">
            Our motto
          </p>
          <p lang="sa" className="h1 mt-6 font-semibold" data-reveal>
            {motto.original}
          </p>
          <p className="mt-4 accent-font text-[1.75rem] text-mint md:text-[2.25rem]" data-reveal="fade">
            {motto.transliteration}
          </p>
          <p className="mx-auto mt-6 max-w-xl text-body-lg text-paper/75" data-para-effect>
            “{motto.meaning}.” Learning that makes children kinder and more respectful, not proud — that is the heart of
            everything we teach.
          </p>
        </div>
      </div>
    </section>
  );
}
