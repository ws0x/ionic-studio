"use client";

import type { Locale } from "@/lib/locales";
import type { ProjectGalleryImage } from "@/lib/project-gallery";
import { LocaleProvider, useLocale } from "@/lib/i18n";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ProjectGallery } from "@/components/ProjectGallery";
import { PageHero } from "@/components/PageHero";
import { Quote } from "@/components/Quote";
import { titleCaseEnglish } from "@/lib/title-case";

function ProjectsContent({ images }: { images: ProjectGalleryImage[] }) {
  const { t, locale } = useLocale();
  return (
    <>
      <PageHero
        eyebrow={t("work.eyebrow")}
        title={locale === "ar" ? "مساحات مختارة" : titleCaseEnglish("Selected Spaces")}
        subtitle={
          locale === "ar"
            ? "استكشف مجموعة من تصورات التصميم الداخلي والواجهات المعمارية."
            : titleCaseEnglish("Explore a curated gallery of interior design and architectural concepts.")
        }
        image="/images/projects/gallery/modern-residence-facade.jpg"
      />
      <ProjectGallery images={images} showFilters showViewAll={false} />
      <Quote />
    </>
  );
}

export default function ProjectsClient({ locale = "en", images }: { locale?: Locale; images: ProjectGalleryImage[] }) {
  return (
    <LocaleProvider locale={locale}>
      <Nav />
      <main id="main" tabIndex={-1}>
        <ProjectsContent images={images} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LocaleProvider>
  );
}
