"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { announcements, brand } from "@/lib/pricing-data";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Link href={brand.homeHref} className={`font-ed text-[17px] font-bold uppercase tracking-ed-tight text-ed-ink ${className}`}>
      {brand.name}
      <span className="font-normal">/{brand.suffix}</span>
    </Link>
  );
}

/** Barra de anuncio fina: los mensajes se desplazan despacio; con movimiento reducido quedan quietos. */
export function AnnouncementBar() {
  const items = [...announcements, ...announcements];
  return (
    <div className="overflow-hidden bg-ed-black text-ed-white" role="region" aria-label="Avisos">
      <p className="sr-only">{announcements.join(". ")}</p>
      <div className="flex w-max animate-ed-marquee motion-reduce:animate-none" aria-hidden>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((text, i) => (
              <li key={`${copy}-${i}`} className="flex h-8 items-center gap-10 px-5 text-[11px] font-bold uppercase tracking-ed-label">
                {text}
                <span className="size-1 bg-ed-white/60" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function PricingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ed-ink bg-ed-paper">
      <AnnouncementBar />
      <div className="mx-auto grid h-14 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
        <nav className="hidden items-center gap-6 md:flex" aria-label="Secciones">
          {brand.nav.map((item) => (
            <a key={item.href} href={item.href} className="text-[13px] text-ed-ink underline-offset-4 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="-ml-2 grid size-10 place-items-center text-ed-ink md:hidden"
          aria-expanded={open}
          aria-controls="pricing-mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
        </button>

        <BrandMark />

        <div className="flex items-center justify-end gap-5">
          <Link href={brand.signIn.href} className="hidden text-[13px] text-ed-ink underline-offset-4 hover:underline sm:inline">
            {brand.signIn.label}
          </Link>
          <Link
            href={brand.cta.href}
            className="inline-flex h-9 items-center whitespace-nowrap border border-ed-ink bg-ed-ink px-3 text-[10px] sm:px-4 sm:text-[11px] font-bold uppercase tracking-ed-label text-ed-white transition-colors duration-150 hover:bg-transparent hover:text-ed-ink"
          >
            {brand.cta.label}
          </Link>
        </div>
      </div>
      {open && (
        <nav id="pricing-mobile-nav" className="border-t border-ed-line bg-ed-paper md:hidden" aria-label="Secciones">
          {[...brand.nav, brand.signIn].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ed-line px-4 py-4 text-[13px] font-bold uppercase tracking-ed-label text-ed-ink last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
