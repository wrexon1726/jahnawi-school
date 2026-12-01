import Skeleton from "@/components/ui/Skeleton";

/*
 * The page-shaped placeholders that src/app/**\/loading.js show while a route loads — the same
 * container, spacing and shapes as the real page, so the switch feels instant and nothing jumps.
 *
 *   <PageSkeleton variant="home" />   home: split hero + cards
 *   <PageSkeleton />                  inner page: hero panel + photo + cards
 *   variant="gallery" | "form" | "legal"
 */

function HomeHero() {
  return (
    <div className="container grid items-center gap-stack md:grid-cols-12">
      <div className="flex flex-col gap-5 md:col-span-6">
        <Skeleton className="h-8 w-52 rounded-full" />
        <Skeleton className="h-11 w-11/12 md:h-14" />
        <Skeleton className="h-11 w-3/4 md:h-14" />
        <Skeleton className="mt-2 h-4 w-full max-w-md" />
        <Skeleton className="h-4 w-4/5 max-w-sm" />
        <div className="mt-4 flex gap-3">
          <Skeleton className="h-12 w-40 rounded-full" />
          <Skeleton className="h-12 w-36 rounded-full" />
        </div>
      </div>
      <Skeleton className="aspect-4/3 w-full rounded-media md:col-span-6" />
    </div>
  );
}

function HeroPanel({ photo = true }) {
  return (
    <div className="container">
      <div className="flex flex-col items-center gap-5 rounded-panel bg-surface px-6 py-14 md:py-20">
        <Skeleton className="h-8 w-40 rounded-full" />
        <Skeleton className="h-10 w-4/5 max-w-2xl md:h-14" />
        <Skeleton className="h-10 w-3/5 max-w-xl md:h-14" />
        <Skeleton className="mt-2 h-4 w-full max-w-xl" />
        <Skeleton className="h-4 w-2/3 max-w-md" />
      </div>
      {photo && <Skeleton className="mt-grid aspect-4/3 w-full rounded-media md:aspect-21/8" />}
    </div>
  );
}

function Cards() {
  return (
    <div className="section container">
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="h-8 w-36 rounded-full" />
        <Skeleton className="h-10 w-full max-w-lg" />
      </div>
      <div className="mt-stack grid gap-grid md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-4 card">
            <Skeleton className="size-14 rounded-2xl" />
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Gallery() {
  const heights = ["aspect-4/3", "aspect-square", "aspect-3/4", "aspect-video", "aspect-4/3", "aspect-square"];
  return (
    <div className="section container">
      <div className="flex flex-wrap justify-center gap-2">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-10 w-28 rounded-full" />
        ))}
      </div>
      <div className="mt-stack columns-1 gap-grid sm:columns-2 lg:columns-3">
        {heights.map((ratio, i) => (
          <Skeleton key={i} className={`mb-grid w-full break-inside-avoid rounded-media ${ratio}`} />
        ))}
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="section container grid gap-stack lg:grid-cols-12">
      <div className="flex flex-col gap-grid lg:col-span-5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-4 card">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-5 w-2/3" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-5 card lg:col-span-7">
        <Skeleton className="h-7 w-1/2" />
        <div className="grid gap-5 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-13 w-full rounded-[0.875rem]" />
            </div>
          ))}
        </div>
        <Skeleton className="h-32 w-full rounded-[0.875rem]" />
        <Skeleton className="h-12 w-44 rounded-full" />
      </div>
    </div>
  );
}

function Legal() {
  return (
    <div className="section container">
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        {[0, 1, 2].map((block) => (
          <div key={block} className="flex flex-col gap-3 pb-6">
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PageSkeleton({ variant = "page" }) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className="pt-page">
      <span className="sr-only">Loading…</span>
      {variant === "home" ? <HomeHero /> : <HeroPanel photo={variant === "page"} />}
      {(variant === "home" || variant === "page") && <Cards />}
      {variant === "gallery" && <Gallery />}
      {variant === "form" && <Form />}
      {variant === "legal" && <Legal />}
    </div>
  );
}
