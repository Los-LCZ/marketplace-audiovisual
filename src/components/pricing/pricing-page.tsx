"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { brand, closing, hero, plans, segments, type Billing, type Segment } from "@/lib/pricing-data";
import { cn } from "@/lib/utils";
import { ComparisonTable } from "./comparison-table";
import { CreditsSection } from "./credits-section";
import { FaqAccordion } from "./faq-accordion";
import { PlanCard } from "./plan-card";
import { PricingControls } from "./pricing-controls";
import { BrandMark, PricingHeader } from "./pricing-header";

/** Bloque editorial: título en mayúsculas a la izquierda, línea de 1px y contenido debajo. */
function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-[1600px] scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mb-8 grid gap-3 border-b border-ed-ink pb-4 md:grid-cols-[1fr_minmax(0,420px)] md:items-end">
        <h2 className="text-[28px] font-bold uppercase leading-[0.95] tracking-ed-tight text-ed-ink sm:text-[44px]">{title}</h2>
        {intro && <p className="text-[13px] leading-5 text-ed-mute md:text-right">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

/** Página de precios completa. Todo el contenido sale de src/lib/pricing-data.ts. */
export function PricingPage() {
  const [segment, setSegment] = useState<Segment>("individual");
  const [cycle, setCycle] = useState<Billing>("monthly");
  const visible = plans.filter((p) => p.segment === segment);
  const segmentLabel = segments.find((s) => s.id === segment)?.label ?? "";

  return (
    <div className="min-h-screen bg-ed-paper font-ed text-ed-ink antialiased selection:bg-ed-ink selection:text-ed-white">
      <PricingHeader />

      <section id="planes" className="mx-auto max-w-[1600px] scroll-mt-28 px-4 pb-6 pt-12 sm:px-6 sm:pt-20">
        <div className="grid gap-6 border-b border-ed-ink pb-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-end">
          <h1 className="text-[44px] font-bold uppercase leading-[0.88] tracking-[-0.05em] text-ed-ink sm:text-[76px] lg:text-[104px]">
            {hero.title}
          </h1>
          <p className="max-w-[46ch] text-[14px] leading-6 text-ed-mute lg:pb-2">{hero.subtitle}</p>
        </div>

        <div className="mt-8">
          <PricingControls segment={segment} onSegment={setSegment} cycle={cycle} onCycle={setCycle} />
        </div>

        <div className="mt-10 flex items-baseline justify-between border-b border-ed-ink pb-3 text-[11px] uppercase tracking-ed-label">
          <span className="font-bold">{segmentLabel}</span>
          <span className="text-ed-mute">
            {visible.length} {visible.length === 1 ? "plan" : "planes"} / {cycle === "annual" ? "Facturación anual" : "Facturación mensual"}
          </span>
        </div>

        {/* Grilla tipo catálogo: el contenedor pone el borde izquierdo y cada ficha el derecho e inferior. */}
        <div
          key={segment}
          className={cn(
            "grid animate-ed-in border-l border-ed-ink motion-reduce:animate-none",
            visible.length >= 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {visible.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} cycle={cycle} index={i} />
          ))}
        </div>
        <p className="mt-4 text-[11px] uppercase tracking-ed-label text-ed-mute">Precios en USD, sin impuestos. Puedes cancelar cuando quieras.</p>
      </section>

      <Section id="comparar" title="Compara los planes" intro="Trabajos en paralelo, modelos y funciones, plan por plan.">
        <ComparisonTable segment={segment} />
      </Section>

      <Section
        id="creditos"
        title="Guía de créditos"
        intro="Cada generación descuenta créditos según el modelo, la resolución y la duración. Así sabes de antemano lo que vas a gastar."
      >
        <CreditsSection />
      </Section>

      <Section id="preguntas" title="Preguntas frecuentes">
        <FaqAccordion />
      </Section>

      <section className="bg-ed-black text-ed-white">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 className="max-w-[16ch] text-[36px] font-bold uppercase leading-[0.92] tracking-[-0.04em] sm:text-[64px]">{closing.title}</h2>
            <p className="mt-5 max-w-[52ch] text-[14px] leading-6 text-ed-white/65">{closing.body}</p>
          </div>
          <Link
            href={closing.cta.href}
            className="inline-flex h-12 items-center justify-center border border-ed-white bg-ed-white px-8 text-[12px] font-bold uppercase tracking-ed-label text-ed-black transition-colors duration-150 hover:bg-transparent hover:text-ed-white"
          >
            {closing.cta.label}
          </Link>
        </div>
      </section>

      <footer className="border-t border-ed-ink bg-ed-paper">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 py-8 text-[12px] text-ed-mute sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <BrandMark />
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Pie de página">
            {brand.nav.map((item) => (
              <a key={item.href} href={item.href} className="underline-offset-4 hover:text-ed-ink hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
          <p>
            © {new Date().getFullYear()} {brand.name} {brand.suffix}
          </p>
        </div>
      </footer>
    </div>
  );
}
