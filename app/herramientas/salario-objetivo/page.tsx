import type { Metadata } from "next";
import { CalculatorComingSoon } from "@/components/tools/calculator-coming-soon";
import { CalculatorShell } from "@/components/tools/calculator-shell";
import { calculatorHref, requireCalculator } from "@/data/calculators";

const calc = requireCalculator("salario-objetivo");

export const metadata: Metadata = {
  title: calc.title,
  description: calc.description,
  alternates: {
    canonical: calculatorHref(calc.slug),
  },
};

export default function SalarioObjetivoPage() {
  return (
    <CalculatorShell slug={calc.slug} title={calc.title} description={calc.description}>
      <CalculatorComingSoon />
    </CalculatorShell>
  );
}
