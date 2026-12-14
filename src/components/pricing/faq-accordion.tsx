"use client";

import { useId, useState } from "react";
import { faqs } from "@/lib/pricing-data";
import { cn } from "@/lib/utils";

/** Acordeón minimalista: filas de 1px, preguntas en mayúsculas e indicador + / −. */
export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="divide-y divide-ed-ink border-y border-ed-ink">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-4 text-left text-[13px] font-bold uppercase tracking-ed-label text-ed-ink sm:py-5 sm:text-[14px]"
              >
                <span className="underline-offset-4 group-hover:underline">{f.q}</span>
                <span aria-hidden className="grid size-6 shrink-0 place-items-center text-[20px] font-normal leading-none">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={`${base}-a${i}`}
              role="region"
              aria-labelledby={`${base}-q${i}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-ed motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-[68ch] pb-5 text-[14px] leading-6 text-ed-mute">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
