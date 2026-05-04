import citiesJson from "@/data/cities.json";

export type CountryKey = string;

export type CountryDefinition = {
  key: CountryKey;
  label: string;
};

export type LivingCityDefinition = {
  /** ID estable para persistencia y cálculos internos. */
  id: string;
  name: string;
  countryKey: CountryKey;
  countryLabel: string;
  defaults: {
    averageRentEur: number;
    monthlyLivingCostExRentEur: number;
  };
};

type CityValue = {
  rent: number;
  costOfLiving: number;
};

type CitiesFile = Record<string, Record<string, CityValue>>;

const COUNTRY_LABELS: Record<string, string> = {
  spain: "España",
  mexico: "México",
  argentina: "Argentina",
  colombia: "Colombia",
  chile: "Chile",
  peru: "Perú",
  brazil: "Brasil",
  ecuador: "Ecuador",
  uruguay: "Uruguay",
  paraguay: "Paraguay",
  dominican_republic: "República Dominicana",
  costa_rica: "Costa Rica",
};

const citiesData = citiesJson as CitiesFile;

function prettifyCountryKey(key: string): string {
  const fromMap = COUNTRY_LABELS[key];
  if (fromMap) return fromMap;
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export const LIVING_COUNTRIES: readonly CountryDefinition[] = Object.keys(citiesData).map((key) => ({
  key,
  label: prettifyCountryKey(key),
}));

function toCityId(countryKey: string, cityName: string): string {
  return `${countryKey}::${cityName}`;
}

function mapCountryCities(countryKey: string): LivingCityDefinition[] {
  const country = citiesData[countryKey];
  if (!country) return [];
  return Object.entries(country).map(([name, values]) => ({
    id: toCityId(countryKey, name),
    name,
    countryKey,
    countryLabel: prettifyCountryKey(countryKey),
    defaults: {
      averageRentEur: values.rent,
      monthlyLivingCostExRentEur: values.costOfLiving,
    },
  }));
}

/** Todas las ciudades en orden por región/entrada JSON. */
export const LIVING_CITIES_ORDERED: readonly LivingCityDefinition[] = LIVING_COUNTRIES.flatMap(
  (country) => mapCountryCities(country.key),
);

export function getCitiesByCountry(countryKey: CountryKey): LivingCityDefinition[] {
  return mapCountryCities(countryKey);
}

export function getDefaultCountry(): CountryDefinition {
  const first = LIVING_COUNTRIES[0];
  if (!first) {
    throw new Error("cities.json: añade al menos un país.");
  }
  return first;
}

export function getDefaultLivingCity(countryKey?: CountryKey): LivingCityDefinition {
  if (countryKey) {
    const city = getCitiesByCountry(countryKey)[0];
    if (city) return city;
  }

  const first = LIVING_CITIES_ORDERED[0];
  if (!first) {
    throw new Error("cities.json: añade al menos una ciudad.");
  }
  return first;
}

export function getLivingCityById(id: string): LivingCityDefinition | undefined {
  return LIVING_CITIES_ORDERED.find((c) => c.id === id);
}
