import Link from "next/link";
import {
  CALCULATORS,
  TOOLS_BASE_PATH,
  calculatorHref,
  getCalculatorBySlug,
} from "@/data/calculators";

export type CalculatorShellProps = {
  slug: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export function CalculatorShell({ slug, title, description, children }: CalculatorShellProps) {
  const crumb =
    getCalculatorBySlug(slug)?.navTitle ?? title;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <CalculatorBreadcrumb currentLabel={crumb} />

      <CalculatorNav currentSlug={slug} className="mb-10" showHeading />

      <header className="mb-10 max-w-2xl">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {title}
        </h1>
        <p className="mt-3 text-pretty text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </header>

      {children}

      <CalculatorNav
        currentSlug={slug}
        className="mt-14 border-t border-zinc-200/70 pt-10 dark:border-white/10"
        showHeading={false}
      />
    </div>
  );
}

function CalculatorBreadcrumb({ currentLabel }: { currentLabel: string }) {
  return (
    <nav className="mb-6 text-sm text-zinc-500 dark:text-zinc-400" aria-label="Ruta">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link
            href="/"
            className="font-medium text-accent underline-offset-4 transition-colors duration-200 hover:underline dark:text-accent"
          >
            Inicio
          </Link>
        </li>
        <li aria-hidden className="text-zinc-300 dark:text-zinc-600">
          /
        </li>
        <li>
          <Link
            href={TOOLS_BASE_PATH}
            className="font-medium text-accent underline-offset-4 transition-colors duration-200 hover:underline dark:text-accent"
          >
            Herramientas
          </Link>
        </li>
        <li aria-hidden className="text-zinc-300 dark:text-zinc-600">
          /
        </li>
        <li className="max-w-[min(100%,12rem)] truncate text-zinc-700 dark:text-zinc-300">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}

function CalculatorNav({
  currentSlug,
  className = "",
  showHeading = true,
}: {
  currentSlug: string;
  className?: string;
  showHeading?: boolean;
}) {
  return (
    <nav
      className={className}
      aria-label="Calculadoras"
    >
      {showHeading ? (
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Navegación
        </p>
      ) : null}
      <ul className="flex flex-wrap gap-2">
        {CALCULATORS.map((c) => {
          const active = c.slug === currentSlug;
          return (
            <li key={c.slug}>
              <Link
                href={calculatorHref(c.slug)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex rounded-xl px-4 py-2 text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out ${
                  active
                    ? "bg-accent text-accent-foreground shadow-sm shadow-accent/20"
                    : "border border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98] dark:border-white/12 dark:bg-zinc-950/40 dark:text-zinc-200 dark:hover:border-white/18 dark:hover:bg-zinc-950/70"
                }`}
              >
                {c.navTitle}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
