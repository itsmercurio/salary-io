import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CALCULATORS, TOOLS_BASE_PATH, calculatorHref } from "@/data/calculators";

export const metadata: Metadata = {
  title: "Herramientas",
  description:
    "Calculadoras financieras claras y rápidas: vivir solo, salario objetivo, coste del coche y ahorro anual.",
  alternates: {
    canonical: TOOLS_BASE_PATH,
  },
};

export default function HerramientasPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <nav className="mb-6 text-sm text-zinc-500 dark:text-zinc-400" aria-label="Ruta">
        <Link
          href="/"
          className="font-medium text-accent underline-offset-4 transition-colors duration-200 hover:underline dark:text-accent"
        >
          Inicio
        </Link>
        <span className="mx-2 text-zinc-300 dark:text-zinc-600" aria-hidden>
          /
        </span>
        <span className="text-zinc-700 dark:text-zinc-300">Herramientas</span>
      </nav>

      <header className="mb-12 max-w-2xl">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          Herramientas
        </h1>
        <p className="mt-3 text-pretty text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Misma navegación y diseño en todas las calculadoras. Elige una para empezar.
        </p>
      </header>

      <ul className="grid gap-5 sm:grid-cols-2">
        {CALCULATORS.map((c) => (
          <li key={c.slug}>
            <Card className="h-full">
              <CardHeader>
                <span className="mb-3 inline-flex w-fit rounded-lg bg-accent/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent dark:bg-accent/15 dark:text-accent">
                  {c.status === "available" ? "Disponible" : "En desarrollo"}
                </span>
                <CardTitle>{c.title}</CardTitle>
                <CardDescription>{c.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <ButtonLink href={calculatorHref(c.slug)} variant="secondary" size="sm">
                  Abrir
                </ButtonLink>
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
