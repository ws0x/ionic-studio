import { getFounders, getProjectGallery, getServices, getSiteMedia, getStats, getTestimonials } from "@/lib/cms";
import type { Locale } from "@/lib/locales";
import HomeClient from "@/app/HomeClient";

export function Home({ locale }: { locale: Locale }) {
  return (
    <HomeClient locale={locale}
      content={{
        projectGallery: getProjectGallery(),
        testimonials: getTestimonials(),
        founders: getFounders(),
        media: getSiteMedia(),
        stats: getStats(),
        services: getServices(),
      }}
    />
  );
}
