import { getLivingCityById } from "@/lib/living-costs";

/** Umbrales sobre el % de ahorro respecto al salario neto (tras gastos + alquiler). */
export const LIVING_ALONE_THRESHOLDS = {
  /** Por debajo → alto riesgo (o ahorro ≤ 0). */
  moderadoMinPercent: 5,
  /** Por encima del anterior y por debajo → moderado; desde aquí → cómodo. */
  comodoMinPercent: 15,
} as const;

export type LivingAloneInput = {
  netMonthlySalary: number;
  /** Identificador estable (`data/living-costs-by-city.json` → `cities[].id`). */
  cityId: string;
  monthlyExpenses: number;
  estimatedRent: number;
};

export type LivingAloneRiskLevel = "alto" | "moderado" | "comodo";

export type LivingAloneRiskLabel = "Alto riesgo" | "Moderado" | "Cómodo";

export type LivingAloneResult = {
  /** Nombre para mostrar según el dataset de ciudades. */
  city: string;
  totalMonthlyExpenses: number;
  monthlySavings: number;
  savingsPercent: number | null;
  /** % del salario que supone el alquiler (referencia visual). */
  rentSharePercent: number | null;
  riskLevel: LivingAloneRiskLevel;
  riskLabel: LivingAloneRiskLabel;
};

function clampNonNegative(n: number): number {
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

/** Interpreta texto de input (coma o punto decimal). Devuelve ≥ 0 o 0 si no es válido. */
export function parseNonNegativeNumber(raw: string): number {
  const trimmed = raw.trim().replace(/\s/g, "").replace(",", ".");
  if (trimmed === "") return 0;
  const n = Number.parseFloat(trimmed);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function computeLivingAloneScenario(input: LivingAloneInput): LivingAloneResult {
  const salary = clampNonNegative(input.netMonthlySalary);
  const expenses = clampNonNegative(input.monthlyExpenses);
  const rent = clampNonNegative(input.estimatedRent);

  const cityRow = getLivingCityById(input.cityId);
  const cityLabel = cityRow?.name ?? input.cityId;

  const totalMonthlyExpenses = expenses + rent;
  const monthlySavings = salary - totalMonthlyExpenses;
  const savingsPercent = salary > 0 ? (monthlySavings / salary) * 100 : null;
  const rentSharePercent = salary > 0 ? (rent / salary) * 100 : null;

  let riskLevel: LivingAloneRiskLevel;
  if (
    salary <= 0 ||
    monthlySavings <= 0 ||
    savingsPercent === null ||
    savingsPercent < LIVING_ALONE_THRESHOLDS.moderadoMinPercent
  ) {
    riskLevel = "alto";
  } else if (savingsPercent < LIVING_ALONE_THRESHOLDS.comodoMinPercent) {
    riskLevel = "moderado";
  } else {
    riskLevel = "comodo";
  }

  const riskLabel: LivingAloneRiskLabel =
    riskLevel === "alto" ? "Alto riesgo" : riskLevel === "moderado" ? "Moderado" : "Cómodo";

  return {
    city: cityLabel,
    totalMonthlyExpenses,
    monthlySavings,
    savingsPercent,
    rentSharePercent,
    riskLevel,
    riskLabel,
  };
}

export function formatEur(amount: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatSavingsPercent(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${value.toFixed(1).replace(".", ",")} %`;
}

export function formatRentShare(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${Math.round(value)} %`;
}
