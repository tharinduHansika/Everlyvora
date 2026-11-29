"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/utils";

/**
 * Two-column FAQ accordion (single column on mobile).
 * Uses real <button>s with aria-expanded / aria-controls for accessibility.
 */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();
  const middle = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, middle), faqs.slice(middle)];

  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      {columns.map((column, columnIndex) => (
        <ul key={columnIndex} className="flex flex-col gap-5">
          {column.map((faq, rowIndex) => {
            const index = columnIndex * middle + rowIndex;
            const open = openIndex === index;
            return (
              <li key={faq.question} data-reveal className="rounded-card bg-surface-muted">
                <h3 className="text-[1.125rem] leading-snug tracking-[-0.01em]">
                  <button
                    type="button"
                    id={`${baseId}-q-${index}`}
                    aria-expanded={open}
                    aria-controls={`${baseId}-a-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex min-h-[5.25rem] w-full items-center justify-between gap-6 px-6 py-5 text-left text-heading sm:px-8"
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden
                      className={cn("size-5 shrink-0 transition-transform duration-300", open && "rotate-180 text-primary")}
                    />
                  </button>
                </h3>
                <div
                  id={`${baseId}-a-${index}`}
                  role="region"
                  inert={!open}
                  aria-labelledby={`${baseId}-q-${index}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-small text-body sm:px-8">{faq.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
