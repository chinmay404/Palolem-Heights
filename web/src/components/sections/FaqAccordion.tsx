"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import type { Faq } from "@/content/faq";

// Hairline accordion in the house register: question in the display serif,
// a thin plus that turns into a minus. One open at a time; height animates
// for 240ms (the single sanctioned height animation on the site).
export function FaqAccordion({
  items,
  defaultOpen,
}: {
  items: Faq[];
  defaultOpen?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultOpen}
      className="border-t border-hairline"
    >
      {items.map((f, i) => {
        const value = `q-${i}`;
        return (
          <AccordionPrimitive.Item
            key={f.q}
            value={value}
            className="border-b border-hairline"
          >
            <AccordionPrimitive.Header>
              <AccordionPrimitive.Trigger className="group flex w-full items-start justify-between gap-6 py-5 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                <span className="font-display text-lg leading-snug text-ink sm:text-xl">
                  {f.q}
                </span>
                <span
                  aria-hidden="true"
                  className="relative mt-2 block h-4 w-4 shrink-0"
                >
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-ink" />
                  <span className="absolute left-1/2 top-0 h-4 w-px bg-ink transition-transform duration-300 ease-(--ease-out) group-data-[state=open]:scale-y-0" />
                </span>
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content className="accordion-content overflow-hidden">
              <p className="max-w-prose pb-6 text-[0.9375rem] leading-relaxed text-muted">
                {f.a}
              </p>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        );
      })}
    </AccordionPrimitive.Root>
  );
}
