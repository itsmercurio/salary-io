import { CALCULATORS, calculatorHref } from "@/data/calculators";

export type HomeToolCard = {
  id: string;
  title: string;
  description: string;
  badge: string;
  href: string;
};

/** Tarjetas de la sección Herramientas en la home (sincronizado con `data/calculators.ts`). */
export const homeToolCards: readonly HomeToolCard[] = CALCULATORS.map((c) => ({
  id: c.slug,
  title: c.title,
  description: c.description,
  badge: c.status === "available" ? "Disponible" : "En desarrollo",
  href: calculatorHref(c.slug),
}));
