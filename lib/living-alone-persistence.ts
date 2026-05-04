import {
  getDefaultLivingCity,
  getDefaultCountry,
  getLivingCityById,
  type CountryKey,
} from "@/lib/living-costs";

const STORAGE_KEY = "salary-io.living-alone.inputs.v2";

export type PersistedLivingAloneInputs = {
  netSalaryRaw: string;
  countryKey: CountryKey;
  cityId: string;
  monthlyExpensesRaw: string;
  estimatedRentRaw: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readStringField(record: Record<string, unknown>, key: string): string {
  const v = record[key];
  return typeof v === "string" ? v : "";
}

/** Lee el formulario persistido; devuelve `null` si no hay datos o no son válidos. */
export function loadPersistedLivingAloneInputs(): PersistedLivingAloneInputs | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null || raw === "") return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;

    const netSalaryRaw = readStringField(parsed, "netSalaryRaw");
    const monthlyExpensesRaw = readStringField(parsed, "monthlyExpensesRaw");
    const estimatedRentRaw = readStringField(parsed, "estimatedRentRaw");

    const fallbackCountry = getDefaultCountry().key;

    let countryKey = readStringField(parsed, "countryKey");
    if (!countryKey) {
      // Compatibilidad con v2 (regionKey)
      countryKey = readStringField(parsed, "regionKey");
    }
    if (!countryKey) {
      countryKey = fallbackCountry;
    }

    let cityId = readStringField(parsed, "cityId");
    const city = getLivingCityById(cityId);
    if (!city || city.countryKey !== countryKey) {
      cityId = getDefaultLivingCity(countryKey).id;
    }

    return {
      netSalaryRaw,
      countryKey,
      cityId,
      monthlyExpensesRaw,
      estimatedRentRaw,
    };
  } catch {
    return null;
  }
}

/** Persiste el formulario; ignora fallos (modo privado, cuota, API deshabilitada, etc.). */
export function savePersistedLivingAloneInputs(state: PersistedLivingAloneInputs): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* noop */
  }
}
