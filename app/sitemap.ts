import type { MetadataRoute } from "next";
import { languageAlternates } from "@/lib/locales";
import { site } from "@/lib/site";
import { getServices } from "@/lib/cms";
import { hasServiceGuide } from "@/lib/service-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = getServices().flatMap(({ slug }) => hasServiceGuide(slug) ? [`/services/${slug}`] : []);
  return ["/", "/projects", "/founders", "/testimonials", ...servicePaths].flatMap((path) => {
    const paths = languageAlternates(path);
    const languages = Object.fromEntries(
      Object.entries(paths).map(([locale, value]) => [locale, new URL(value, site.domain).href]),
    );
    return [languages.en, languages.ar].map((url) => ({ url, alternates: { languages } }));
  });
}
