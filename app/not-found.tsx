import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui/button";
import { MAIN_CONTENT_ID } from "@/lib/a11y";

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />
      <main
        id={MAIN_CONTENT_ID}
        className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-16 outline-none sm:px-6"
        tabIndex={-1}
      >
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Error 404
        </p>
        <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Página no encontrada
        </h1>
        <p className="mt-3 text-pretty text-zinc-600 dark:text-zinc-400">
          No hay nada en esta ruta. Prueba el inicio o el índice de herramientas.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Ir al inicio</ButtonLink>
          <ButtonLink href="/herramientas" variant="secondary">
            Herramientas
          </ButtonLink>
        </div>
      </main>
    </div>
  );
}
