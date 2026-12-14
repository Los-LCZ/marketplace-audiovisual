"use client";

import { useState } from "react";
import { comparison, plans, type CellValue, type Segment } from "@/lib/pricing-data";
import { cn } from "@/lib/utils";

function Cell({ value }: { value: CellValue | undefined }) {
  if (value === true)
    return (
      <span className="font-bold text-ed-ink" aria-label="Incluido">
        ●
      </span>
    );
  if (value === false || value === undefined)
    return (
      <span className="text-ed-line" aria-label="No incluido">
        —
      </span>
    );
  return <span className="text-ed-ink">{value}</span>;
}

/** Tabla de especificaciones, como una guía de tallas: filas de 1px y la columna destacada en blanco. */
export function ComparisonTable({ segment }: { segment: Segment }) {
  const [expanded, setExpanded] = useState(false);
  const { columns, groups } = comparison[segment];
  const columnPlans = columns.map((id) => plans.find((p) => p.id === id)!);
  const visible = expanded ? groups : groups.slice(0, 1);

  return (
    <div>
      <div className="overflow-x-auto border border-ed-ink">
        <table className="w-full min-w-[640px] border-collapse text-[13px]">
          <caption className="sr-only">Comparación de planes</caption>
          <thead>
            <tr className="border-b border-ed-ink">
              <th scope="col" className="sticky left-0 z-10 bg-ed-paper px-4 py-4 text-left text-[11px] font-normal uppercase tracking-ed-label text-ed-mute">
                Especificación
              </th>
              {columnPlans.map((p) => (
                <th
                  key={p.id}
                  scope="col"
                  className={cn(
                    "border-l border-ed-line px-4 py-4 text-center text-[13px] font-bold uppercase tracking-ed-label text-ed-ink",
                    p.highlight ? "bg-ed-white" : "bg-ed-paper",
                  )}
                >
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          {visible.map((group) => (
            <tbody key={group.title}>
              <tr className="border-b border-ed-ink bg-ed-soft">
                <th colSpan={columns.length + 1} scope="colgroup" className="sticky left-0 px-4 py-2.5 text-left text-[11px] font-bold uppercase tracking-ed-label text-ed-ink">
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-b border-ed-line last:border-b-ed-ink">
                  <th scope="row" className="sticky left-0 z-10 bg-ed-paper px-4 py-3 text-left font-normal text-ed-ink">
                    {row.label}
                  </th>
                  {columnPlans.map((p) => (
                    <td key={p.id} className={cn("border-l border-ed-line px-4 py-3 text-center tabular-nums", p.highlight ? "bg-ed-white" : "bg-ed-paper")}>
                      <Cell value={row.values[p.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      {groups.length > 1 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-4 inline-flex h-11 w-full items-center justify-center gap-3 border border-ed-ink text-[12px] font-bold uppercase tracking-ed-label text-ed-ink transition-colors duration-150 hover:bg-ed-ink hover:text-ed-white sm:w-auto sm:px-8"
        >
          {expanded ? "Mostrar menos" : `Ver las ${groups.length - 1} secciones restantes`}
          <span aria-hidden className="w-3 text-center text-[16px] leading-none">
            {expanded ? "−" : "+"}
          </span>
        </button>
      )}
    </div>
  );
}
