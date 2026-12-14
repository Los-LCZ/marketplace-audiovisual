"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Rutas que traen su propio encabezado y pie (por ejemplo, la plantilla de precios).
const STANDALONE = ["/precios"];

/** Oculta la barra y el pie de Señal en las páginas que tienen su propio marco. */
export function ChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (STANDALONE.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return children;
}
