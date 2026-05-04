"use client";

import { useEffect, useMemo, useState } from "react";
import { FieldLabel } from "@/components/tools/field-label";
import { LivingAloneResultsChart } from "@/components/tools/living-alone-results-chart";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  loadPersistedLivingAloneInputs,
  savePersistedLivingAloneInputs,
} from "@/lib/living-alone-persistence";
import {
  getCitiesByCountry,
  getDefaultCountry,
  getDefaultLivingCity,
  getLivingCityById,
  LIVING_COUNTRIES,
  type CountryKey,
} from "@/lib/living-costs";
import {
  computeLivingAloneScenario,
  formatEur,
  formatRentShare,
  formatSavingsPercent,
  parseNonNegativeNumber,
} from "@/lib/living-alone";

const riskSurface: Record<
  "alto" | "moderado" | "comodo",
  { card: string; dot: string; ring: string }
> = {
  alto: {
    card:
      "border-rose-300/90 bg-rose-50/95 shadow-rose-950/10 dark:border-rose-500/45 dark:bg-rose-950/35 dark:shadow-black/30",
    dot: "bg-rose-500 dark:bg-rose-400",
    ring: "ring-rose-400/40 dark:ring-rose-500/35",
  },
  moderado: {
    card:
      "border-amber-300/90 bg-amber-50/95 shadow-amber-950/10 dark:border-amber-500/45 dark:bg-amber-950/30 dark:shadow-black/30",
    dot: "bg-amber-500 dark:bg-amber-400",
    ring: "ring-amber-400/40 dark:ring-amber-500/35",
  },
  comodo: {
    card:
      "border-emerald-300/90 bg-emerald-50/95 shadow-emerald-950/10 dark:border-emerald-500/45 dark:bg-emerald-950/30 dark:shadow-black/30",
    dot: "bg-emerald-600 dark:bg-emerald-400",
    ring: "ring-emerald-400/40 dark:ring-emerald-500/35",
  },
};

export function LivingAloneCalculator() {
  const initialCountry = getDefaultCountry();
  const initialCity = getDefaultLivingCity(initialCountry.key);

  const [netSalaryRaw, setNetSalaryRaw] = useState("");
  const [countryKey, setCountryKey] = useState<CountryKey>(initialCountry.key);
  const [cityId, setCityId] = useState(initialCity.id);
  const [monthlyExpensesRaw, setMonthlyExpensesRaw] = useState("");
  const [estimatedRentRaw, setEstimatedRentRaw] = useState(
    String(initialCity.defaults.averageRentEur),
  );

  /** Evita sobrescrituras antes de intentar cargar desde localStorage. */
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (cancelled) return;
      const saved = loadPersistedLivingAloneInputs();
      if (saved) {
        setNetSalaryRaw(saved.netSalaryRaw);
        setCountryKey(saved.countryKey);
        setCityId(saved.cityId);
        setMonthlyExpensesRaw(saved.monthlyExpensesRaw);
        setEstimatedRentRaw(saved.estimatedRentRaw);
      }
      if (!cancelled) setStorageReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    savePersistedLivingAloneInputs({
      netSalaryRaw,
      countryKey,
      cityId,
      monthlyExpensesRaw,
      estimatedRentRaw,
    });
  }, [storageReady, netSalaryRaw, countryKey, cityId, monthlyExpensesRaw, estimatedRentRaw]);

  const countryCities = useMemo(() => getCitiesByCountry(countryKey), [countryKey]);

  const selectedCity = useMemo(() => {
    const city = getLivingCityById(cityId);
    if (city && city.countryKey === countryKey) return city;
    return getDefaultLivingCity(countryKey);
  }, [cityId, countryKey]);

  const parsed = useMemo(
    () => ({
      netMonthlySalary: parseNonNegativeNumber(netSalaryRaw),
      monthlyExpenses: parseNonNegativeNumber(monthlyExpensesRaw),
      estimatedRent: parseNonNegativeNumber(estimatedRentRaw),
    }),
    [netSalaryRaw, monthlyExpensesRaw, estimatedRentRaw],
  );

  const result = useMemo(
    () =>
      computeLivingAloneScenario({
        netMonthlySalary: parsed.netMonthlySalary,
        cityId,
        monthlyExpenses: parsed.monthlyExpenses,
        estimatedRent: parsed.estimatedRent,
      }),
    [parsed.netMonthlySalary, parsed.monthlyExpenses, parsed.estimatedRent, cityId],
  );

  const surfaces = riskSurface[result.riskLevel];

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-zinc-200/90 bg-white px-3 py-2.5 text-sm text-zinc-950 shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-zinc-400 focus:border-accent/60 focus:ring-2 focus:ring-accent/25 dark:border-white/12 dark:bg-zinc-950/60 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-accent/50";

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Card className="lg:col-span-5">
          <CardHeader className="mb-6">
            <CardTitle className="text-base">Datos</CardTitle>
            <CardDescription>
              País, ciudad y referencias salen de{" "}
              <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-900">
                data/cities.json
              </code>
              . El alquiler se rellena al cambiar la ciudad; puedes editarlo después.
            </CardDescription>
            <p className="mt-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Datos aproximados basados en medias de mercado
            </p>
          </CardHeader>

          <div className="space-y-5">
            <div>
              <FieldLabel htmlFor="net-salary">Salario neto mensual</FieldLabel>
              <input
                id="net-salary"
                inputMode="decimal"
                autoComplete="off"
                placeholder="ej. 1850"
                value={netSalaryRaw}
                onChange={(e) => setNetSalaryRaw(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel htmlFor="country">País</FieldLabel>
              <select
                id="country"
                value={countryKey}
                onChange={(e) => {
                  const nextCountry = e.target.value as CountryKey;
                  setCountryKey(nextCountry);
                  const nextDefaultCity = getDefaultLivingCity(nextCountry);
                  setCityId(nextDefaultCity.id);
                  setEstimatedRentRaw(String(nextDefaultCity.defaults.averageRentEur));
                }}
                className={`${inputClass} appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2371717a'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                }}
              >
                {LIVING_COUNTRIES.map((country) => (
                  <option key={country.key} value={country.key}>
                    {country.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <FieldLabel htmlFor="city">Ciudad</FieldLabel>
              <select
                id="city"
                value={selectedCity.id}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setCityId(nextId);
                  const row = getLivingCityById(nextId);
                  if (row) {
                    setEstimatedRentRaw(String(row.defaults.averageRentEur));
                  }
                }}
                className={`${inputClass} appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2371717a'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                }}
              >
                {countryCities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <FieldLabel htmlFor="monthly-expenses">Gastos mensuales (sin alquiler)</FieldLabel>
              <input
                id="monthly-expenses"
                inputMode="decimal"
                autoComplete="off"
                placeholder={`ej. ${selectedCity.defaults.monthlyLivingCostExRentEur}`}
                value={monthlyExpensesRaw}
                onChange={(e) => setMonthlyExpensesRaw(e.target.value)}
                className={inputClass}
              />
              <p className="mt-2 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                Referencia coste de vida (sin alquiler) en {selectedCity.name}:{" "}
                <span className="font-medium text-zinc-600 dark:text-zinc-300">
                  {formatEur(selectedCity.defaults.monthlyLivingCostExRentEur)}
                </span>
                .
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="estimated-rent">Alquiler estimado</FieldLabel>
              <input
                id="estimated-rent"
                inputMode="decimal"
                autoComplete="off"
                placeholder={`ej. ${selectedCity.defaults.averageRentEur}`}
                value={estimatedRentRaw}
                onChange={(e) => setEstimatedRentRaw(e.target.value)}
                className={inputClass}
              />
              <p className="mt-2 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                Sugerido al elegir ciudad: {formatEur(selectedCity.defaults.averageRentEur)}.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/herramientas" variant="ghost" size="sm">
              Índice de herramientas
            </ButtonLink>
          </div>
        </Card>

        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="border-zinc-200/80 dark:border-white/10">
              <CardHeader className="mb-0">
                <CardTitle className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Gastos totales
                </CardTitle>
                <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-zinc-950 dark:text-zinc-50">
                  {formatEur(result.totalMonthlyExpenses)}
                </p>
                <CardDescription className="mt-1">Gastos + alquiler</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-zinc-200/80 dark:border-white/10">
              <CardHeader className="mb-0">
                <CardTitle className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Ahorro mensual
                </CardTitle>
                <p
                  className={`mt-2 text-2xl font-semibold tabular-nums tracking-tight ${
                    result.monthlySavings < 0
                      ? "text-rose-600 dark:text-rose-400"
                      : "text-zinc-950 dark:text-zinc-50"
                  }`}
                >
                  {formatEur(result.monthlySavings)}
                </p>
                <CardDescription className="mt-1">Neto − gastos totales</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-zinc-200/80 dark:border-white/10">
              <CardHeader className="mb-0">
                <CardTitle className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  % de ahorro
                </CardTitle>
                <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-zinc-950 dark:text-zinc-50">
                  {formatSavingsPercent(result.savingsPercent)}
                </p>
                <CardDescription className="mt-1">Sobre salario neto</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <LivingAloneResultsChart
            income={parsed.netMonthlySalary}
            expenses={result.totalMonthlyExpenses}
            savings={result.monthlySavings}
          />

          <Card
            className={`ring-2 ring-offset-2 ring-offset-background ${surfaces.ring} ${surfaces.card}`}
          >
            <CardHeader className="mb-0">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex h-2.5 w-2.5 shrink-0 rounded-full ${surfaces.dot}`}
                  aria-hidden
                />
                <CardTitle className="text-lg">Resultado</CardTitle>
                <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-zinc-700 ring-1 ring-black/5 dark:bg-zinc-950/50 dark:text-zinc-200 dark:ring-white/10">
                  {result.city}
                </span>
              </div>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {result.riskLabel}
              </p>
              <CardDescription className="mt-3 text-base text-zinc-700 dark:text-zinc-300">
                {result.riskLevel === "alto" &&
                  "Tu margen es muy justo o negativo: conviene revisar alquiler, gastos o ingresos antes de dar el paso."}
                {result.riskLevel === "moderado" &&
                  "Hay margen, pero es sensible a imprevistos. Refuerza colchón y revisa el peso del alquiler sobre tu neto."}
                {result.riskLevel === "comodo" &&
                  "Mantienes un colchón mensual razonable respecto a tu salario neto; tu escenario es más holgado."}
              </CardDescription>
              <dl className="mt-6 grid gap-3 rounded-xl border border-black/5 bg-white/50 px-4 py-3 text-sm dark:border-white/10 dark:bg-zinc-950/40 sm:grid-cols-2">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400">Alquiler / salario</dt>
                  <dd className="font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                    {formatRentShare(result.rentSharePercent)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400">Umbrales</dt>
                  <dd className="text-right font-medium text-zinc-800 dark:text-zinc-200">
                    &lt; 5 % alto · 5–15 % moderado · ≥ 15 % cómodo
                  </dd>
                </div>
              </dl>
            </CardHeader>
          </Card>
        </div>
    </div>
  );
}
