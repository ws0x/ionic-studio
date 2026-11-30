import type { Locale } from "@/lib/locales";

export type ProjectGalleryCategory = "interior" | "architecture";

export type ProjectGalleryImage = {
  id: string;
  src: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  alt: Record<Locale, string>;
  category: ProjectGalleryCategory;
  layoutClass: string;
};

/** Gallery imagery is authored in content/gallery and edited with Keystatic. */
export const projectGalleryLayouts = [
  "lg:col-span-8",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-6",
  "lg:col-span-3",
  "lg:col-span-3",
] as const;
