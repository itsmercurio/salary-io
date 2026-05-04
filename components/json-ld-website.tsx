import { APP_NAME } from "@/data/app";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/site";

/** Datos estructurados WebSite (schema.org) para SEO. */
export function JsonLdWebsite() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: APP_NAME,
    url: absoluteUrl("/"),
    description: SITE_DESCRIPTION,
    inLanguage: "es-ES",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
