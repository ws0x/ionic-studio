import type { Metadata } from "next";
import { languageAlternates, localizedPath, type Locale } from "@/lib/locales";

/** Builds consistent per-page metadata (title, description, canonical, OG/Twitter). */
export function pageMetadata(opts: {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}): Metadata {
  const { path, title, description, noindex } = opts;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function localizedPageMetadata({ path, locale, title, description }: {
  path: string;
  locale: Locale;
  title: string;
  description: string;
}): Metadata {
  const canonical = localizedPath(path, locale);
  const metadata = pageMetadata({ path: canonical, title, description });
  return {
    ...metadata,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      ...metadata.openGraph,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
    },
  };
}
