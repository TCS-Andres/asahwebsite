"use client";

import { useId, useState } from "react";

export interface FAQAccordionItem {
  question: string;
  answer: string;
}

export interface FAQAccordionProps {
  items: FAQAccordionItem[];
  className?: string;
  /** Index of the question shown open on first render. Omit for all closed. */
  defaultOpenIndex?: number | null;
}

/*
  FAQAccordion is an accessible disclosure list, laid out as separate rounded
  cards. Each question is a real button that toggles its answer panel, with
  aria-expanded and aria-controls wiring the two together, so Enter and Space
  work natively and focus stays visible. One panel is open at a time; clicking
  an open question closes it.

  The panel height animates with the grid rows technique, which needs no
  measuring. A closed panel is inert, so its text is skipped by keyboard and
  screen reader focus until it opens. Under reduced motion the global safety
  net in globals.css removes the transition.
*/
export function FAQAccordion({
  items,
  className = "",
  defaultOpenIndex = null,
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`.trim()}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={buttonId}
            className={`rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ease-out ${
              isOpen
                ? "border-sage/30 shadow-soft-lg"
                : "border-sage/15 shadow-soft hover:border-sage/30"
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex w-full items-start gap-4 rounded-2xl px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage sm:px-6"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 w-6 shrink-0 font-display text-sm tabular-nums text-sage"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[1.0625rem] font-semibold leading-snug text-forest transition-colors duration-200 ease-out group-hover:text-terracotta">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ease-out ${
                    isOpen
                      ? "bg-forest text-cream"
                      : "bg-sage/12 text-sage group-hover:bg-sage/20"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  >
                    <path d="M5 12h14M12 5v14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-body pb-6 pl-15 pr-5 text-ink/75 sm:pl-16 sm:pr-16">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
