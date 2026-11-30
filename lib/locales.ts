export type Locale = "ar" | "en";

export function localizedPath(path: string, locale: Locale): string {
  if (locale === "en") return path;
  return path === "/" || path.startsWith("/#") ? "/ar" + path.slice(1) : "/ar" + path;
}

export function languageAlternates(path: string) {
  return { en: path, ar: localizedPath(path, "ar"), "x-default": path };
}
