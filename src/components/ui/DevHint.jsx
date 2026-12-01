import { cn } from "@/utils/cn";

/** A dashed "fill me in" note, shown in development only, where a site.js value is still empty */
export default function DevHint({ children, className }) {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <span
      className={cn(
        "inline-block rounded-md border border-dashed border-current px-2 py-1 text-caption opacity-60",
        className,
      )}
    >
      Add {children} in src/config/site.js
    </span>
  );
}
