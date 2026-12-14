"use client";

import Link from "next/link";
import { useState } from "react";
import { creditCosts, segments, type Billing, type Plan } from "@/lib/pricing-data";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "./animated-number";
import { SizeSelector } from "./pricing-controls";
import { formatCount, formatMoney, monthlyPrice } from "./pricing-utils";

// Referencia para traducir créditos a algo concreto: el primer costo de video de la tabla de créditos.
const referenceCost = creditCosts.find((c) => c.kind === "video") ?? creditCosts[0];
const shortCredits = (n: number) => (n >= 1000 && n % 1000 === 0 ? `${n / 1000}K` : formatCount(n));

/** Tarjeta de plan con estructura de ficha de producto: etiqueta, nombre, precio, "talla" y CTA. */
export function PlanCard({ plan, cycle, index }: { plan: Plan; cycle: Billing; index: number }) {
  const [optionIndex, setOptionIndex] = useState(0);
  const [seats, setSeats] = useState(plan.perSeat?.min ?? 1);

  const option = plan.creditOptions?.[optionIndex];
  const price = monthlyPrice(plan, cycle, option);
  const listPrice = monthlyPrice(plan, "monthly", option);
  const seatCount = plan.perSeat ? seats : 1;
  const credits = plan.perSeat ? plan.perSeat.creditsPerSeat * seats : (option?.credits ?? plan.credits);
  const isAnnual = cycle === "annual";
  // "Desde" solo tiene sentido mientras está elegida la opción más barata.
  const prefix = optionIndex === 0 ? plan.pricePrefix : undefined;
  const line = segments.find((s) => s.id === plan.segment)?.label ?? "";

  let note: string;
  if (price === null) note = "Precio según volumen y contrato";
  else if (price === 0) note = "Gratis, sin tarjeta";
  else if (isAnnual) note = `Se factura ${formatMoney(price * 12 * seatCount)} al año`;
  else note = `Se renueva a ${formatMoney(price * seatCount)} cada mes`;

  const srPrice =
    price === null ? "Precio a medida" : `${prefix ? `${prefix} ` : ""}${formatMoney(price)} al mes${plan.perSeat ? " por asiento" : ""}`;

  return (
    <article
      className={cn("relative flex flex-col border-b border-r border-ed-ink p-5 sm:p-6", plan.highlight ? "bg-ed-white" : "bg-ed-paper")}
      aria-labelledby={`plan-${plan.id}`}
    >
      {/* Etiquetas de ficha */}
      <div className="flex min-h-6 items-start justify-between gap-3 text-[11px] uppercase tracking-ed-label">
        <span className="text-ed-mute">
          Edición {String(index + 1).padStart(2, "0")} / {line}
        </span>
        {plan.badge && <span className="bg-ed-accent px-2 py-1 font-bold leading-none text-ed-white">{plan.badge}</span>}
      </div>

      <h3 id={`plan-${plan.id}`} className="mt-8 text-[28px] font-bold uppercase leading-none tracking-ed-tight text-ed-ink sm:text-[32px]">
        {plan.name}
      </h3>
      <p className="mt-2 min-h-10 max-w-[32ch] text-[13px] leading-5 text-ed-mute">{plan.description}</p>

      {/* Precio */}
      <div className="mt-6 border-t border-ed-line pt-4">
        <p className="sr-only" aria-live="polite">
          {srPrice}
        </p>
        {price === null ? (
          <p className="text-[40px] font-bold uppercase leading-none tracking-ed-tight text-ed-ink" aria-hidden>
            A medida
          </p>
        ) : (
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1" aria-hidden>
            {prefix && <span className="text-[11px] uppercase tracking-ed-label text-ed-mute">{prefix}</span>}
            <span className="text-[44px] font-bold leading-none tracking-[-0.045em] text-ed-ink tabular-nums">
              <AnimatedNumber value={price} format={formatMoney} duration={220} />
            </span>
            <span className="text-[11px] uppercase tracking-ed-label text-ed-mute">{plan.perSeat ? "asiento / mes" : "/ mes"}</span>
            {isAnnual && listPrice !== null && listPrice > 0 && listPrice !== price && (
              <span className="text-[13px] text-ed-mute line-through">{formatMoney(listPrice)}</span>
            )}
          </div>
        )}
        <p className="mt-2 text-[12px] text-ed-mute">{note}</p>
      </div>

      {/* "Talla": opciones de créditos, asientos o cifra fija */}
      <div className="mt-5 min-h-[86px]">
        {plan.creditOptions ? (
          <>
            <div className="mb-2 flex justify-between text-[11px] uppercase tracking-ed-label">
              <span className="text-ed-mute">Créditos / mes</span>
              <span className="text-ed-ink">{formatCount(option?.credits ?? 0)}</span>
            </div>
            <SizeSelector
              size="sm"
              label={`Créditos de ${plan.name}`}
              value={String(optionIndex)}
              onChange={(v) => setOptionIndex(Number(v))}
              options={plan.creditOptions.map((o, i) => ({ id: String(i), label: shortCredits(o.credits), aria: `${formatCount(o.credits)} créditos` }))}
            />
          </>
        ) : plan.perSeat ? (
          <>
            <div className="mb-2 flex justify-between gap-2 text-[11px] uppercase tracking-ed-label">
              <span className="text-ed-mute">Asientos</span>
              <span className="text-right text-ed-ink">
                <AnimatedNumber value={credits ?? 0} format={formatCount} duration={220} /> créditos compartidos
              </span>
            </div>
            <div className="grid grid-cols-[44px_1fr_44px] border border-ed-ink">
              <button
                type="button"
                aria-label="Quitar un asiento"
                disabled={seats <= plan.perSeat.min}
                onClick={() => setSeats((s) => s - 1)}
                className="h-10 border-r border-ed-ink text-lg text-ed-ink transition-colors duration-150 hover:bg-ed-ink hover:text-ed-white disabled:pointer-events-none disabled:text-ed-line"
              >
                −
              </button>
              <output className="grid place-items-center text-[12px] font-bold uppercase tracking-ed-label text-ed-ink tabular-nums" aria-live="polite">
                {seats} {seats === 1 ? "asiento" : "asientos"}
              </output>
              <button
                type="button"
                aria-label="Agregar un asiento"
                disabled={seats >= plan.perSeat.max}
                onClick={() => setSeats((s) => s + 1)}
                className="h-10 border-l border-ed-ink text-lg text-ed-ink transition-colors duration-150 hover:bg-ed-ink hover:text-ed-white disabled:pointer-events-none disabled:text-ed-line"
              >
                +
              </button>
            </div>
          </>
        ) : (
          <div className="border-y border-ed-line py-3">
            <p className="text-[13px] font-bold uppercase tracking-ed-label text-ed-ink">
              {credits ? `${formatCount(credits)} créditos / mes` : plan.monthly === null ? "Créditos a medida" : "Sin créditos mensuales"}
            </p>
            <p className="mt-1 text-[12px] text-ed-mute">
              {credits
                ? `Hasta ~${formatCount(credits / referenceCost.credits)} ${referenceCost.unit}s ${referenceCost.detail}`
                : plan.monthly === null
                  ? "Según el volumen de tu equipo"
                  : "Créditos de bienvenida al registrarte"}
            </p>
          </div>
        )}
      </div>

      <Link
        href={plan.cta.href}
        className={cn(
          "mt-5 inline-flex h-12 items-center justify-center border border-ed-ink text-[12px] font-bold uppercase tracking-ed-label transition-colors duration-150",
          plan.highlight || plan.monthly === null
            ? "bg-ed-ink text-ed-white hover:bg-ed-white hover:text-ed-ink"
            : "bg-transparent text-ed-ink hover:bg-ed-ink hover:text-ed-white",
        )}
      >
        {plan.cta.label}
      </Link>

      {plan.models && plan.models.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Modelos incluidos">
          {plan.models.map((m) => (
            <li key={m} className="border border-ed-ink px-2 py-1 text-[10px] font-bold uppercase tracking-ed-label text-ed-ink">
              {m}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 border-t border-ed-line pt-4">
        {plan.featuresTitle && <p className="mb-3 text-[11px] uppercase tracking-ed-label text-ed-mute">{plan.featuresTitle}</p>}
        <ul className="divide-y divide-ed-line">
          {plan.features.map((f) => {
            const included = f.included !== false;
            return (
              <li key={f.text} className="flex items-baseline gap-3 py-2 text-[13px] leading-5">
                <span aria-hidden className={cn("w-3 shrink-0 font-bold", included ? "text-ed-ink" : "text-ed-line")}>
                  {included ? "+" : "—"}
                </span>
                <span className={included ? "text-ed-ink" : "text-ed-mute line-through"}>
                  <span className="sr-only">{included ? "Incluye: " : "No incluye: "}</span>
                  {f.text}
                </span>
                {f.tag && (
                  <span className="ml-auto shrink-0 border border-ed-ink px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-ed-label text-ed-ink">
                    {f.tag}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
