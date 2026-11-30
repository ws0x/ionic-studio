import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { getServices } from "@/lib/cms";
import { LocaleProvider } from "@/lib/i18n";
import { localizedPath, type Locale } from "@/lib/locales";
import { localizedPageMetadata } from "@/lib/seo";
import { hasServiceGuide, serviceGuides } from "@/lib/service-guides";
import { titleCaseEnglish } from "@/lib/title-case";

export function serviceParams() {
  return getServices().flatMap(({ slug }) => hasServiceGuide(slug) ? [{ slug }] : []);
}

function findService(slug: string) {
  const service = getServices().find((entry) => entry.slug === slug);
  if (!service || !hasServiceGuide(slug)) notFound();
  return service;
}

export function serviceMetadata(slug: string, locale: Locale) {
  const service = findService(slug);
  return localizedPageMetadata({
    path: `/services/${slug}`, locale, title: service.title[locale], description: service.desc[locale],
  });
}

export default function ServicePage({ slug, locale }: { slug: string; locale: Locale }) {
  const service = findService(slug);
  const guide = serviceGuides[slug];
  const arabic = locale === "ar";
  return (
    <LocaleProvider locale={locale}>
      <Nav />
      <main id="main" tabIndex={-1}>
        <section className="bg-ink px-5 pb-14 pt-32 text-paper sm:px-8">
          <div className="mx-auto max-w-4xl">
            <Link className="inline-flex min-h-11 items-center text-sm text-silver underline underline-offset-4" href={localizedPath("/#services", locale)}>
              {arabic ? "جميع الخدمات" : titleCaseEnglish("All services")}
            </Link>
            <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">{service.title[locale]}</h1>
            <p className="mt-4 max-w-2xl text-lg text-silver">{service.desc[locale]}</p>
          </div>
        </section>
        <section className="mx-auto grid max-w-4xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">{arabic ? "متى تختار هذه الخدمة؟" : titleCaseEnglish("When to choose this service")}</h2>
            <p className="mt-3 text-base leading-relaxed text-platinum">{guide.fit[locale]}</p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">{arabic ? "ما الذي تجهّزه؟" : titleCaseEnglish("What to prepare")}</h2>
            <p className="mt-3 text-base leading-relaxed text-platinum">{guide.prepare[locale]}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-2">
            <Link className="btn-primary" href={localizedPath("/#contact", locale)}>{arabic ? "ناقش مشروعك" : titleCaseEnglish("Discuss your project")}</Link>
            <Link className="btn-secondary" href={localizedPath("/projects", locale)}>{arabic ? "تصفّح المشاريع" : titleCaseEnglish("Browse the portfolio")}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </LocaleProvider>
  );
}
