"use client";

import { useLocale } from "@/lib/i18n";
import Link from "next/link";
import type { Service } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Services({ services }: { services: Service[] }) {
  const { t, locale, href } = useLocale();

  return (
    <section id="services" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t("services.eyebrow")}
            title={t("services.title")}
          />
          <Reveal className="max-w-xs">
            <p className="text-sm leading-relaxed text-platinum">{t("services.subtitle")}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={i}
              delay={(i % 3) * 80}
              as="article"
              className="group relative flex flex-col bg-paper p-8 transition-colors duration-500 hover:bg-ink cursor-default"
            >
              {/* Icon */}
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-all duration-500 group-hover:border-paper/20 group-hover:text-paper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.icon} />
                </svg>
              </span>

              <h3 className="mt-5 text-base font-semibold text-ink transition-colors duration-500 group-hover:text-paper">
                {s.title[locale]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-platinum transition-colors duration-500 group-hover:text-paper/65">
                {s.desc[locale]}
              </p>

              {s.slug && s.guideAvailable && (
                <Link className="mt-3 inline-flex min-h-11 items-center self-start text-sm font-semibold text-ink underline underline-offset-4 group-hover:text-paper"
                  href={href(`/services/${s.slug}`)}>
                  {locale === "ar" ? `دليل ${s.title.ar}` : `${s.title.en} guide`}
                </Link>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
