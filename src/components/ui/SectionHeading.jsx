import Badge from "@/components/ui/Badge";
import { cn } from "@/utils/cn";

/**
 * Badge + heading + intro, animated in. One h1 per page — sections use the default h2.
 * Wrap the accent word in <em>:
 *   <SectionHeading eyebrow="Why choose us" title={<>A school with <em>heart</em></>} text="…" />
 * tone="dark" on the green panels.
 */
export default function SectionHeading({
  eyebrow,
  title,
  text,
  as: Heading = "h2",
  align = "left",
  tone = "light",
  className,
}) {
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <Badge tone={tone} data-reveal="fade">
          {eyebrow}
        </Badge>
      )}
      <Heading className="max-w-3xl" data-heading-effect>
        {title}
      </Heading>
      {text && (
        <p className={cn("max-w-2xl text-body-lg", tone === "dark" ? "text-paper/75" : "text-muted")} data-para-effect>
          {text}
        </p>
      )}
    </div>
  );
}
