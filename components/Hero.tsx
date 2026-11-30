"use client";

import { useLocale } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { waLink } from "@/lib/site";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import type { SiteVideo } from "@/lib/content";
import { titleCaseEnglish } from "@/lib/title-case";

export function Hero({ video }: { video?: SiteVideo }) {
  const { t, href, locale } = useLocale();
  const hasVideo = Boolean(video?.src);

  return (
    <section
      id="top"
      className="grain relative flex min-h-svh items-center overflow-hidden bg-ink pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      {/* Background: brand film from the CMS, otherwise the original still */}
      <Image
        src={video?.poster ?? "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80"}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover opacity-55 grayscale"
      />
      {hasVideo && video && <BackgroundVideo video={video} />}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/70 to-ink/40"
      />

      {/* Vertical guides */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 start-5 w-px bg-paper/8 sm:start-8" />
        <div className="absolute inset-y-0 end-5 w-px bg-paper/8 sm:end-8" />
      </div>

      {/* Horizontal top accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-paper/20 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="eyebrow mb-6 [--color-platinum:#deded9] sm:mb-8">
            {t("hero.eyebrow")}
          </div>

          {/* Title */}
          <h1 className="font-display text-balance text-5xl font-bold leading-[1.02] text-paper sm:text-7xl md:text-8xl">
            {t("hero.title")}
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/90 sm:text-lg">
            {t("hero.subtitle")}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={waLink(t("cta.whatsappDefault"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[3.25rem] cursor-pointer items-center justify-center gap-2 rounded-full bg-paper px-6 text-center text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-ink transition-shadow hover:shadow-xl"
            >
              {t("hero.ctaPrimary")}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="rtl:rotate-180">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <Link href={href("/projects")} className="btn-ghost cursor-pointer">
              {t("hero.ctaSecondary")}
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div aria-hidden="true" className="absolute bottom-0 end-8 hidden flex-col items-center gap-3 pb-8 opacity-40 lg:flex">
          <span className="text-[10px] uppercase tracking-[0.25em] text-paper" style={{ writingMode: "vertical-rl" }}>
            {locale === "ar" ? "تمرير" : titleCaseEnglish("Scroll")}
          </span>
          <span className="h-12 w-px bg-paper/60" />
        </div>
      </div>
    </section>
  );
}
