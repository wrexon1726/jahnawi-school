"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pt-page pb-section">
      <div className="container">
        <div className="rounded-panel bg-surface px-6 py-16 text-center md:py-24">
          <p className="mx-auto w-fit rounded-full bg-error-soft px-3.5 py-1.5 text-eyebrow text-error">Error</p>
          <h1 className="mx-auto mt-6 max-w-2xl">
            Something went <em>wrong</em>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-body-lg text-muted">
            Please try again — if it keeps happening, let the school office know.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button onClick={reset} arrow={false}>
              Try again
            </Button>
            <Button href="/" variant="outline" arrow={false}>
              Back home
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
