export type CalculatorStatus = "available" | "draft";

export type CalculatorDefinition = {
  slug: string;
  title: string;
  /** Etiqueta corta para pestañas de navegación. */
  navTitle: string;
  description: string;
  status: CalculatorStatus;
};

/** Orden = orden en navegación y en la home. Añade entradas aquí para nuevas calculadoras. */
export const CALCULATORS: readonly CalculatorDefinition[] = [
  {
    slug: "vivir-solo",
    title: "¿Puedes permitirte vivir solo?",
    navTitle: "Vivir solo",
    description:
      "Salario neto, ciudad, gastos y alquiler estimado: gasto total, ahorro y lectura de riesgo.",
    status: "available",
  },
  {
    slug: "salario-objetivo",
    title: "¿Qué salario deberías tener?",
    navTitle: "Salario objetivo",
    description:
      "Orientación sobre el salario neto que encajaría con tus gastos y prioridades. La lógica se ampliará pronto.",
    status: "draft",
  },
  {
    slug: "coste-coche",
    title: "Coste real de tener un coche",
    navTitle: "Coste coche",
    description:
      "Combustible, seguro, mantenimiento y depreciación en una vista única. Próximamente cálculos detallados.",
    status: "draft",
  },
  {
    slug: "ahorro-anual",
    title: "Cuánto puedes ahorrar al año",
    navTitle: "Ahorro anual",
    description:
      "Proyecta ahorro según ingresos y gastos recurrentes. Base lista para reglas más finas.",
    status: "draft",
  },
];

export const TOOLS_BASE_PATH = "/herramientas";

export function calculatorHref(slug: string): string {
  return `${TOOLS_BASE_PATH}/${slug}`;
}

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function requireCalculator(slug: string): CalculatorDefinition {
  const c = getCalculatorBySlug(slug);
  if (!c) {
    throw new Error(`Calculadora "${slug}" no definida en CALCULATORS (data/calculators.ts).`);
  }
  return c;
}
