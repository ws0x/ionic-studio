"use client";

import { useState } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/locales";
import { LocaleProvider, useLocale } from "@/lib/i18n";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Quote } from "@/components/Quote";
import type { Founder, SiteVideo } from "@/lib/content";
import { titleCaseEnglish } from "@/lib/title-case";

function FounderCard({ f, index }: { f: Founder; index: number }) {
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const hasMore = Boolean(f.bio2[locale]) || f.credentials.length > 0;

  return (
    <Reveal
      delay={index * 100}
      as="article"
      className="group flex flex-col overflow-hidden rounded-2xl bg-mist"
    >
      {/* Portrait */}
      {f.image && (
        <div className="relative aspect-[4/3] overflow-hidden bg-line sm:aspect-[4/5]">
          <Image
            src={f.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw"
            unoptimized={!f.image.startsWith("/") && !f.image.startsWith("https://images.unsplash.com/")}
            className="object-cover object-top grayscale motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Details */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-platinum">
          {f.title[locale]}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink">{f.name[locale]}</h2>

        <p className="mt-4 text-sm leading-relaxed text-platinum">{f.bio1[locale]}</p>

        {open && (
          <div className="mt-3 space-y-4">
            {f.bio2[locale] && (
              <p className="text-sm leading-relaxed text-platinum">{f.bio2[locale]}</p>
            )}
            {f.credentials.length > 0 && (
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-platinum">
                  {t("founders.credentials")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {f.credentials.map((c, ci) => (
                    <span
                      key={ci}
                      className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {c[locale]}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {hasMore && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-3 min-h-11 self-start text-xs font-semibold uppercase tracking-[0.15em] text-ink underline underline-offset-4 cursor-pointer"
          >
            {open
              ? locale === "ar" ? "عرض أقل" : titleCaseEnglish("Show less")
              : locale === "ar" ? "اقرأ المزيد" : titleCaseEnglish("Read more")}
          </button>
        )}
      </div>
    </Reveal>
  );
}

function FoundersContent({ founders, video }: { founders: Founder[]; video: SiteVideo }) {
  const { t } = useLocale();

  return (
    <>
      <PageHero
        eyebrow={t("founders.eyebrow")}
        title={t("founders.title")}
        subtitle={t("founders.subtitle")}
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1920&q=80"
        video={video}
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
            {founders.map((f, i) => (
              <FounderCard key={f.slug ?? i} f={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Quote />
    </>
  );
}

export default function FoundersClient({
  founders,
  video,
  locale = "en",
}: {
  founders: Founder[];
  video: SiteVideo;
  locale?: Locale;
}) {
  return (
    <LocaleProvider locale={locale}>
      <Nav />
      <main id="main" tabIndex={-1}>
        <FoundersContent founders={founders} video={video} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LocaleProvider>
  );
}
