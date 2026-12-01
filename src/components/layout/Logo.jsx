import { Link } from "next-view-transitions";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

/** The open-book emblem — public/logo.svg is the same mark for search engines */
export function Emblem({ className }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-10 shrink-0", className)}>
      <rect width="48" height="48" rx="13" fill="var(--color-brand)" />
      <path d="M24 13.5l2.2 3.1-2.2 1.6-2.2-1.6z" fill="var(--color-mint)" />
      <path d="M11.5 18.5c4.4-1.7 8.6-1.3 12.5 1.3v15.4c-3.9-2.6-8.1-3-12.5-1.3z" fill="var(--color-paper)" />
      <path
        d="M36.5 18.5c-4.4-1.7-8.6-1.3-12.5 1.3v15.4c3.9-2.6 8.1-3 12.5-1.3z"
        fill="var(--color-paper)"
        opacity=".72"
      />
    </svg>
  );
}

/** Emblem + wordmark, linking home. tone="dark" on the green footer. */
export default function Logo({ tone = "light", className, onClick }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} — home`}
      className={cn("inline-flex shrink-0 items-center gap-3", className)}
    >
      <Emblem className={tone === "dark" ? "[&_rect]:fill-paper/10" : undefined} />
      <span className="flex flex-col">
        <span
          className={cn(
            "primary-font text-[1.1875rem] leading-none font-semibold tracking-[-0.03em]",
            tone === "dark" ? "text-paper" : "text-ink",
          )}
        >
          {siteConfig.name}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6875rem] leading-none font-medium tracking-[0.08em] uppercase",
            tone === "dark" ? "text-mint" : "text-muted",
          )}
        >
          Vidya Mandir · Estd. {siteConfig.school.established}
        </span>
      </span>
    </Link>
  );
}
