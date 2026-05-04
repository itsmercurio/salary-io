import livingCostsJson from "@/data/living-costs-by-city.json";

export type LivingCostsMeta = {
  currency: string;
  note?: string;
};

export type LivingCityDefinition = {
  id: string;
  name: string;
  referenceRanges: {
    averageRentEur: [number, number];
    monthlyLivingCostExRentEur: [number, number];
  };
  defaults: {
    averageRentEur: number;
    monthlyLivingCostExRentEur: number;
  };
};

export type LivingCostsByCityFile = {
  meta: LivingCostsMeta;
  cities: LivingCityDefinition[];
};

export const livingCostsByCity = livingCostsJson as LivingCostsByCityFile;

/** Lista ordenada; el orden define la primera ciudad por defecto en la UI. */
export const LIVING_CITIES_ORDERED: readonly LivingCityDefinition[] = livingCostsByCity.cities;

export function getDefaultLivingCity(): LivingCityDefinition {
  const first = LIVING_CITIES_ORDERED[0];
  if (!first) {
    throw new Error("living-costs-by-city.json: añade al menos una ciudad en cities[].");
  }
  return first;
}

export function getLivingCityById(id: string): LivingCityDefinition | undefined {
  return livingCostsByCity.cities.find((c) => c.id === id);
}
