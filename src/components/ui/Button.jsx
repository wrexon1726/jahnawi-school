import { RiArrowRightUpLine } from "@remixicon/react";
import NavLink from "@/components/ui/NavLink";
import { cn } from "@/utils/cn";
import { isExternal } from "@/utils/url";

const VARIANTS = {
  /** Green pill — the main action */
  solid: "bg-brand text-paper hover:bg-brand-deep",
  /** Hairline pill on light backgrounds */
  outline: "border border-line bg-paper text-ink hover:border-brand hover:text-brand",
  /** Tinted pill — secondary actions inside cards */
  soft: "bg-surface text-ink hover:bg-brand-soft hover:text-brand",
  /** White pill on the green panels */
  light: "bg-paper text-brand hover:bg-mint",
  /** Hairline pill on the green panels */
  ghost: "border border-paper/30 text-paper hover:bg-paper/10",
};

const SIZES = {
  md: "h-12 px-6 gap-2.5",
  sm: "h-10 px-4.5 gap-2 text-[0.875rem]",
};

/**
 * <Button href="/admissions">Apply now</Button>        internal link (page transition; #anchors glide)
 * <Button href="tel:+91…" variant="outline">Call</Button> external / mailto / tel → <a>
 * <Button type="submit">Send</Button>                  no href → <button>
 * arrow={false} drops the ↗ icon; icon={RiPhoneLine} swaps it.
 */
export default function Button({
  href,
  variant = "solid",
  size = "md",
  arrow = true,
  icon: Icon = RiArrowRightUpLine,
  className,
  children,
  ...props
}) {
  const classes = cn(
    "group/button inline-flex shrink-0 items-center justify-center rounded-full text-cta whitespace-nowrap transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  const content = (
    <>
      {children}
      {arrow && (
        <Icon
          size={size === "sm" ? 16 : 18}
          aria-hidden
          className="-mr-1 transition-transform duration-300 ease-out-expo group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
        />
      )}
    </>
  );

  if (!href) {
    return (
      <button type="button" className={classes} {...props}>
        {content}
      </button>
    );
  }

  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <NavLink href={href} className={classes} {...props}>
      {content}
    </NavLink>
  );
}
