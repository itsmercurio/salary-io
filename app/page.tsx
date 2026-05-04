import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_NAME } from "@/data/app";
import { homeToolCards } from "@/data/home";
import { MAIN_CONTENT_ID } from "@/lib/a11y";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main
        id={MAIN_CONTENT_ID}
        className="flex flex-1 flex-col outline-none"
        tabIndex={-1}
      >
        {/* Hero */}
        <section
          className="relative isolate overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8"
          aria-labelledby="hero-heading"
        >
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-10%] h-[min(28rem,70vw)] w-[min(42rem,90vw)] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl dark:bg-accent/20" />
            <div className="absolute right-[-15%] top-1/3 h-64 w-64 rounded-full bg-zinc-400/10 blur-3xl dark:bg-white/5" />
            <div
              className="absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
              style={{
                backgroundImage: `radial-gradient(color-mix(in oklab, var(--foreground) 12%, transparent) 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
          </div>

          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="mb-5 inline-flex items-center rounded-full border border-zinc-200/80 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-950/50 dark:text-zinc-400">
              {APP_NAME}
            </p>
            <h1
              id="hero-heading"
              className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.08] dark:text-zinc-50"
            >
              Entiende tu situación financiera real
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
              Claridad sobre tu dinero, sin ruido: números que puedes confiar y próximos pasos que
              puedes ejecutar.
            </p>
            <div className="mt-10">
              <ButtonLink href="#herramientas" size="lg">
                Empezar
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Herramientas */}
        <section
          id="herramientas"
          className="scroll-mt-[4.5rem] border-t border-zinc-200/70 bg-white/40 px-4 py-16 dark:border-white/10 dark:bg-zinc-950/30 sm:px-6 sm:py-20 lg:px-8"
          aria-labelledby="tools-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2
                id="tools-heading"
                className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
              >
                Herramientas pensadas para ti
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Calculadoras enlazadas entre sí; la disponible hoy incluye datos y gráfica.
              </p>
            </div>

            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 lg:gap-6">
              {homeToolCards.map((tool) => (
                <li key={tool.id}>
                  <Card className="h-full">
                    <CardHeader>
                      <span className="mb-3 inline-flex w-fit rounded-lg bg-accent/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent dark:bg-accent/15 dark:text-accent">
                        {tool.badge}
                      </span>
                      <CardTitle>{tool.title}</CardTitle>
                      <CardDescription>{tool.description}</CardDescription>
                    </CardHeader>
                    <CardFooter className="items-center justify-between">
                      {tool.href ? (
                        <ButtonLink href={tool.href} variant="secondary" size="sm">
                          Abrir herramienta
                        </ButtonLink>
                      ) : (
                        <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                          ID: {tool.id}
                        </span>
                      )}
                    </CardFooter>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
