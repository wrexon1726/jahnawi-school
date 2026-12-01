import { cn } from "@/utils/cn";

/** A shimmering placeholder block — size and shape it with classes: <Skeleton className="h-6 w-1/2" /> */
export default function Skeleton({ className }) {
  return <div aria-hidden className={cn("skeleton rounded-lg", className)} />;
}
