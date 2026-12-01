"use client";

import { RiAddLine } from "@remixicon/react";
import { useId, useState } from "react";
import { cn } from "@/utils/cn";

/**
 * Questions that open one at a time, with a smooth height change.
 *   <Accordion items={[{ question, answer }]} />
 */
export default function Accordion({ items, defaultOpen = 0, className }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();

  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;

        return (
          <li
            key={item.question}
            className={cn(
              "rounded-card border transition-colors duration-300",
              isOpen ? "border-brand/25 bg-paper shadow-card" : "border-line bg-paper hover:border-brand/25",
            )}
          >
            <h3 className="h6">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left md:px-6"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className={cn(
                    "center size-8 shrink-0 rounded-full transition-all duration-300 ease-out-expo",
                    isOpen ? "rotate-45 bg-brand text-paper" : "bg-surface text-ink",
                  )}
                >
                  <RiAddLine size={18} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-out-expo",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-body text-muted md:px-6 md:pb-6">{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
