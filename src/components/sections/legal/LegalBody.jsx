import { cn } from "@/utils/cn";

/**
 * Long-form text for the legal pages: a readable measure, each h2 section set apart by a
 * hairline and generous space, paragraphs and lists on an even rhythm.
 */
export default function LegalBody({ updated, children, className }) {
  return (
    <section className={cn("section", className)}>
      <div className="container">
        <div className="mx-auto max-w-3xl">
          {updated && (
            <p className="mb-12 w-fit rounded-full bg-surface px-4 py-2 text-caption text-muted">
              Last updated: {updated}
            </p>
          )}
          <article
            className={cn(
              "text-body-lg text-muted",
              // Sections: space, a hairline, space — except the first
              "[&_h2]:mt-10 [&_h2]:border-t [&_h2]:border-line [&_h2]:pt-10 [&_h2]:text-h4 [&_h2]:text-ink md:[&_h2]:mt-12 md:[&_h2]:pt-12",
              "[&>h2:first-child]:mt-0 [&>h2:first-child]:border-0 [&>h2:first-child]:pt-0",
              // Body
              "[&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-ink",
              "[&_li]:pl-1 [&_ul]:mt-5 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-3 [&_ul]:pl-6 [&_ul]:marker:text-brand",
              "[&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:hover:text-brand-deep",
            )}
          >
            {children}
          </article>
        </div>
      </div>
    </section>
  );
}
