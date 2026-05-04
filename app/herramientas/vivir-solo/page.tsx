import type { Metadata } from "next";
import { CalculatorShell } from "@/components/tools/calculator-shell";
import { LivingAloneCalculator } from "@/components/tools/living-alone-calculator";
import { calculatorHref, requireCalculator } from "@/data/calculators";

const calc = requireCalculator("vivir-solo");

export const metadata: Metadata = {
  title: calc.title,
  description:
    "Calcula gastos totales, ahorro mensual y porcentaje de ahorro para valorar si puedes permitirte vivir solo en Madrid, Barcelona o Zaragoza.",
  alternates: {
    canonical: calculatorHref(calc.slug),
  },
};

export default function VivirSoloPage() {
  return (
    <CalculatorShell slug={calc.slug} title={calc.title} description={calc.description}>
      <LivingAloneCalculator />
    </CalculatorShell>
  );
}
