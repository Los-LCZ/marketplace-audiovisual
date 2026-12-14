import type { Metadata } from "next";
import { PricingPage } from "@/components/pricing/pricing-page";
import { brand, hero } from "@/lib/pricing-data";

export const metadata: Metadata = {
  title: { absolute: `Precios · ${brand.name} ${brand.suffix}` },
  description: hero.subtitle,
};

export default function Page() {
  return <PricingPage />;
}
