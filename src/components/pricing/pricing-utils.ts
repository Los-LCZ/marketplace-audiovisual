import { billing, type Billing, type CreditOption, type Plan } from "@/lib/pricing-data";

const money = new Intl.NumberFormat(billing.locale, {
  style: "currency",
  currency: billing.currency,
  maximumFractionDigits: 0,
});
const count = new Intl.NumberFormat("es-CL");

export const formatMoney = (n: number) => money.format(Math.round(n));
export const formatCount = (n: number) => count.format(Math.round(n));

/** Precio mensual que se muestra, según la facturación y la opción de créditos elegida. */
export function monthlyPrice(plan: Plan, cycle: Billing, option?: CreditOption): number | null {
  const base = option?.monthly ?? plan.monthly;
  if (base === null) return null;
  if (cycle === "monthly") return base;
  const exact = option ? option.annualMonthly : plan.annualMonthly;
  return exact ?? Math.round(base * (1 - billing.annualDiscount));
}

export const discountLabel = `-${Math.round(billing.annualDiscount * 100)}%`;
