"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatEur } from "@/lib/living-alone";

type Datum = {
  key: string;
  label: string;
  shortLabel: string;
  value: number;
  fill: string;
};

type TooltipPayloadItem = {
  payload?: Datum;
  value?: number;
};

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  const raw = payload[0]?.value;
  if (item === undefined || raw === undefined) return null;

  return (
    <div className="rounded-xl border border-zinc-200/90 bg-white px-4 py-2.5 text-sm shadow-lg dark:border-white/15 dark:bg-zinc-900">
      <p className="font-semibold text-zinc-900 dark:text-zinc-50">{item.label}</p>
      <p className="mt-1 tabular-nums text-zinc-600 dark:text-zinc-300">{formatEur(raw)}</p>
    </div>
  );
}

export type LivingAloneResultsChartProps = {
  income: number;
  expenses: number;
  savings: number;
};

export function LivingAloneResultsChart({
  income,
  expenses,
  savings,
}: LivingAloneResultsChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) setMounted(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const data: Datum[] = useMemo(
    () => [
      {
        key: "income",
        label: "Ingresos (salario neto)",
        shortLabel: "Ingresos",
        value: income,
        fill: "var(--color-accent)",
      },
      {
        key: "expenses",
        label: "Gastos totales",
        shortLabel: "Gastos",
        value: expenses,
        fill: "#71717a",
      },
      {
        key: "savings",
        label: "Ahorro mensual",
        shortLabel: "Ahorro",
        value: savings,
        fill: savings >= 0 ? "#059669" : "#f43f5e",
      },
    ],
    [income, expenses, savings],
  );

  return (
    <Card className="border-zinc-200/80 dark:border-white/10">
      <CardHeader className="mb-2">
        <CardTitle className="text-base">Panorama mensual</CardTitle>
        <CardDescription>
          Comparación en euros: lo que entra, lo que sales y el margen que queda.
        </CardDescription>
      </CardHeader>

      <figure
        className="px-2 pb-2 sm:px-4"
        aria-label="Gráfico de barras: ingresos, gastos y ahorro"
        aria-busy={!mounted}
      >
        <div className="h-[260px] w-full min-w-0 sm:h-[280px]">
          {!mounted ? (
            <div className="flex h-full items-center justify-center rounded-xl bg-zinc-100/60 text-sm text-zinc-500 dark:bg-zinc-900/40 dark:text-zinc-400">
              Preparando gráfico…
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart
                data={data}
                margin={{ top: 8, right: 8, left: 4, bottom: 8 }}
                barCategoryGap="18%"
              >
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="#a1a1aa"
                  strokeOpacity={0.35}
                  vertical={false}
                />
                <XAxis
                  dataKey="shortLabel"
                  tick={{ fill: "#71717a", fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: "#d4d4d8" }}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v: number) =>
                    `${new Intl.NumberFormat("es-ES", {
                      maximumFractionDigits: 0,
                    }).format(v)} €`
                  }
                  width={52}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(24, 24, 27, 0.06)" }} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} maxBarSize={56}>
                  {data.map((d) => (
                    <Cell key={d.key} fill={d.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-zinc-200/70 pt-4 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-sm bg-[var(--color-accent)]" aria-hidden />
            Ingresos
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-sm bg-zinc-500" aria-hidden />
            Gastos
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-sm ${savings >= 0 ? "bg-emerald-600" : "bg-rose-500"}`}
              aria-hidden
            />
            Ahorro
          </span>
        </figcaption>
      </figure>
    </Card>
  );
}
