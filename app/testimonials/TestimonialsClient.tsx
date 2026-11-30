"use client";

import type { Locale } from "@/lib/locales";
import { LocaleProvider, useLocale } from "@/lib/i18n";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PageHero } from "@/components/PageHero";
import { Testimonials } from "@/components/Testimonials";
import { Quote } from "@/components/Quote";
import type { Testimonial } from "@/lib/content";
import { titleCaseEnglish } from "@/lib/title-case";

function TestimonialsContent({ testimonials }: { testimonials: Testimonial[] }) {
  const { locale } = useLocale();
  return (
    <>
      <PageHero
        eyebrow={locale === "ar" ? "آراء العملاء" : titleCaseEnglish("Client voices")}
        title={locale === "ar" ? "ماذا يقول عملاؤنا" : titleCaseEnglish("What our clients say")}
        subtitle={
          locale === "ar"
            ? "أكثر من 250 مشروع منجز وعملاء يتحدثون بأنفسهم عن التجربة."
            : titleCaseEnglish("Over 250 projects delivered and clients who speak for themselves.")
        }
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
      />
      <Testimonials testimonials={testimonials} />
      <Quote />
    </>
  );
}

export default function TestimonialsClient({ testimonials, locale = "en" }: { testimonials: Testimonial[]; locale?: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <Nav />
      <main id="main" tabIndex={-1}>
        <TestimonialsContent testimonials={testimonials} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LocaleProvider>
  );
}
