"use client";

import type { ReactNode } from "react";
import { billing, segments, type Billing, type Segment } from "@/lib/pricing-data";
import { cn } from "@/lib/utils";
import { discountLabel } from "./pricing-utils";

type Option<T extends string> = { id: T; label: ReactNode; aria?: string };

/**
 * Grupo de opciones con aspecto de selector de tallas: cajas rectas de 1px,
 * la activa se invierte a tinta. Se usa para pestañas, facturación y créditos.
 */
export function SizeSelector<T extends string>({
  options,
  value,
  onChange,
  label,
  size = "md",
  className,
}: {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  size?: "md" | "sm";
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("grid border-l border-t border-ed-ink", className)}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.aria}
            onClick={() => onChange(o.id)}
            className={cn(
              "inline-flex items-center justify-center gap-2 whitespace-nowrap border-b border-r border-ed-ink font-bold uppercase tracking-ed-label transition-colors duration-150",
              size === "md" ? "h-11 px-5 text-[11px]" : "h-10 px-2 text-[12px]",
              active ? "bg-ed-ink text-ed-white" : "bg-transparent text-ed-ink hover:bg-ed-soft",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function PricingControls({
  segment,
  onSegment,
  cycle,
  onCycle,
}: {
  segment: Segment;
  onSegment: (s: Segment) => void;
  cycle: Billing;
  onCycle: (b: Billing) => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-2 text-[11px] uppercase tracking-ed-label text-ed-mute">Línea</p>
        <SizeSelector label="Tipo de plan" options={segments} value={segment} onChange={onSegment} className="sm:w-[380px]" />
      </div>
      <div>
        <p className="mb-2 text-[11px] uppercase tracking-ed-label text-ed-mute">Facturación</p>
        <SizeSelector
          label="Facturación"
          value={cycle}
          onChange={onCycle}
          className="sm:w-[300px]"
          options={[
            { id: "monthly", label: billing.labels.monthly },
            {
              id: "annual",
              aria: `${billing.labels.annual}, ahorra ${Math.round(billing.annualDiscount * 100)} %`,
              label: (
                <>
                  {billing.labels.annual}
                  <span className={cn("px-1.5 py-0.5 text-[10px] leading-none", cycle === "annual" ? "bg-ed-white text-ed-ink" : "bg-ed-accent text-ed-white")}>
                    {discountLabel}
                  </span>
                </>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
