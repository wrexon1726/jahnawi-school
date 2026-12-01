import { cn } from "@/utils/cn";

/**
 * The small pill above a heading: "● Why choose us".
 *   tone="light" for white/tinted sections, tone="dark" on the green panels.
 */
export default function Badge({ tone = "light", className, children, ...props }) {
  return (
    <p
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-eyebrow",
        tone === "dark" ? "border-paper/20 bg-paper/10 text-paper" : "border-line bg-paper text-ink shadow-card",
        className,
      )}
      {...props}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", tone === "dark" ? "bg-mint" : "bg-brand")} />
      {children}
    </p>
  );
}
