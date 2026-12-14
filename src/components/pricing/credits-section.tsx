"use client";

import { useMemo, useState } from "react";
import { creditCosts, creditRules, plans } from "@/lib/pricing-data";
import { AnimatedNumber } from "./animated-number";
import { formatCount, formatMoney } from "./pricing-utils";

const KIND_LABEL = { image: "Imagen", video: "Video", audio: "Audio" };

// La calculadora usa tres costos de la tabla: uno por tipo (el de mayor calidad de cada uno).
const calcItems = (["image", "video", "audio"] as const)
  .map((kind) => creditCosts.filter((c) => c.kind === kind).sort((a, b) => b.credits - a.credits)[0])
  .filter(Boolean);
const DEFAULTS: Record<string, number> = { image: 100, video: 20, audio: 10 };
const MAX: Record<string, number> = { image: 1000, video: 200, audio: 200 };

/** Planes individuales de pago como escalones (Ultra aporta una fila por opción de créditos). */
const tiers = plans
  .filter((p) => p.segment === "individual" && (p.credits || p.creditOptions))
  .flatMap((p) =>
    p.creditOptions
      ? p.creditOptions.map((o) => ({ name: `${p.name} ${formatCount(o.credits)}`, credits: o.credits, monthly: o.monthly }))
      : [{ name: p.name, credits: p.credits!, monthly: p.monthly! }],
  )
  .sort((a, b) => a.credits - b.credits);

export function CreditsSection() {
  const [qty, setQty] = useState<Record<string, number>>(() => Object.fromEntries(calcItems.map((c) => [c.kind, DEFAULTS[c.kind]])));

  const total = calcItems.reduce((sum, c) => sum + c.credits * (qty[c.kind] ?? 0), 0);
  const fit = useMemo(() => tiers.find((t) => t.credits >= total), [total]);

  return (
    <div className="grid border-l border-t border-ed-ink lg:grid-cols-[1.15fr_1fr]">
      {/* Tabla de costos */}
      <div className="overflow-x-auto border-b border-r border-ed-ink">
        <table className="w-full border-collapse text-[13px]">
          <caption className="sr-only">Créditos por generación</caption>
          <thead>
            <tr className="border-b border-ed-ink text-left text-[11px] uppercase tracking-ed-label text-ed-mute">
              <th scope="col" className="px-4 py-3 font-normal">Modelo</th>
              <th scope="col" className="hidden px-3 py-3 font-normal sm:table-cell">Tipo</th>
              <th scope="col" className="px-3 py-3 font-normal">Formato</th>
              <th scope="col" className="px-4 py-3 text-right font-normal">Créditos</th>
            </tr>
          </thead>
          <tbody>
            {creditCosts.map((c) => (
              <tr key={`${c.model}-${c.detail}`} className="border-b border-ed-line last:border-b-0">
                <th scope="row" className="px-4 py-3 text-left font-bold uppercase tracking-ed-label text-ed-ink">
                  {c.model}
                </th>
                <td className="hidden px-3 py-3 text-ed-mute sm:table-cell">{KIND_LABEL[c.kind]}</td>
                <td className="px-3 py-3 text-ed-mute">{c.detail}</td>
                <td className="px-4 py-3 text-right tabular-nums text-ed-ink">
                  <span className="font-bold">{c.credits}</span> <span className="text-ed-mute">/ {c.unit}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Calculadora */}
      <div className="flex flex-col border-b border-r border-ed-ink bg-ed-white p-5 sm:p-6">
        <h3 className="text-[13px] font-bold uppercase tracking-ed-label text-ed-ink">Calcula tu mes</h3>
        <div className="mt-6 space-y-6">
          {calcItems.map((c) => (
            <div key={c.kind}>
              <div className="flex items-baseline justify-between gap-3 text-[13px]">
                <label htmlFor={`calc-${c.kind}`} className="text-ed-ink">
                  {c.model} <span className="text-ed-mute">{c.detail}</span>
                </label>
                <span className="font-bold tabular-nums text-ed-ink">{qty[c.kind]}</span>
              </div>
              <input
                id={`calc-${c.kind}`}
                type="range"
                min={0}
                max={MAX[c.kind]}
                step={c.kind === "image" ? 10 : 5}
                value={qty[c.kind]}
                onChange={(e) => setQty((q) => ({ ...q, [c.kind]: Number(e.target.value) }))}
                className="mt-3 w-full accent-ed-ink"
              />
            </div>
          ))}
        </div>
        <div className="mt-auto grid gap-4 border-t border-ed-ink pt-5 sm:grid-cols-2 sm:items-end" aria-live="polite">
          <div className="mt-6 sm:mt-0">
            <p className="text-[11px] uppercase tracking-ed-label text-ed-mute">Total estimado</p>
            <p className="mt-1 text-[40px] font-bold leading-none tracking-[-0.045em] text-ed-ink tabular-nums">
              <AnimatedNumber value={total} format={formatCount} duration={220} />
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-ed-label text-ed-mute">créditos / mes</p>
          </div>
          <div className="border border-ed-ink p-3 text-[13px] text-ed-ink">
            {fit ? (
              <>
                <p className="text-[11px] uppercase tracking-ed-label text-ed-mute">Tu talla</p>
                <p className="mt-1 font-bold uppercase">{fit.name}</p>
                <p className="text-ed-mute">{formatMoney(fit.monthly)} / mes</p>
              </>
            ) : (
              <>
                <p className="font-bold uppercase">Más que cualquier plan individual</p>
                <a href="#planes" className="text-ed-ink underline underline-offset-4">
                  Mira los planes para equipos
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Reglas */}
      <ul className="grid sm:grid-cols-3 lg:col-span-2">
        {creditRules.map((r) => (
          <li key={r.title} className="border-b border-r border-ed-ink p-5 sm:p-6">
            <h3 className="text-[13px] font-bold uppercase tracking-ed-label text-ed-ink">{r.title}</h3>
            <p className="mt-2 text-[13px] leading-5 text-ed-mute">{r.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
