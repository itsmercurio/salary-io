import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { APP_NAME } from "@/data/app";
import { TOOLS_BASE_PATH } from "@/data/calculators";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-background/80 backdrop-blur-md transition-colors duration-200 ease-out dark:border-white/10 dark:bg-background/75">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-zinc-900 transition-colors duration-200 hover:text-accent dark:text-zinc-50 dark:hover:text-accent"
        >
          {APP_NAME}
        </Link>
        <div className="flex items-center gap-3 sm:gap-4">
          <nav className="flex items-center gap-5 text-sm" aria-label="Principal">
            <Link
              href={TOOLS_BASE_PATH}
              className="font-medium text-zinc-600 underline-offset-4 transition-colors duration-200 hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Herramientas
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
