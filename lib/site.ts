/** Descripción por defecto para metadata y JSON-LD (mantener alineado con la propuesta de valor). */
export const SITE_DESCRIPTION =
  "Salary.io — Entiende tu situación financiera real: claridad sobre tu dinero y herramientas para decidir mejor.";

/** URL canónica del sitio (sin barra final). Prioriza NEXT_PUBLIC_SITE_URL, luego Vercel. */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const host = vercel.replace(/^https?:\/\//, "");
    return `https://${host}`;
  }

  return "http://localhost:3000";
}

export function getMetadataBase(): URL {
  const base = getSiteUrl().replace(/\/$/, "");
  return new URL(`${base}/`);
}

/** Construye URL absoluta para sitemap, canonicals alternos, etc. */
export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl().replace(/\/$/, "");
  if (!pathname || pathname === "/") return `${base}/`;
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${path}`;
}
