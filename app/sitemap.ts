import type { MetadataRoute } from "next";
import { CALCULATORS, calculatorHref, TOOLS_BASE_PATH } from "@/data/calculators";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", TOOLS_BASE_PATH, ...CALCULATORS.map((c) => calculatorHref(c.slug))];

  return paths.map((path, i) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: i === 0 ? "weekly" : "monthly",
    priority: i === 0 ? 1 : i === 1 ? 0.9 : 0.75,
  }));
}
