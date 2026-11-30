"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/lib/i18n";
import { projectFilters, type Project } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { titleCaseEnglish } from "@/lib/title-case";

type Filter = Project["categoryKey"] | "all";

export function Portfolio({
  limit,
  showFilters = true,
  showViewAll = false,
  projects,
}: {
  limit?: number;
  showFilters?: boolean;
  showViewAll?: boolean;
  projects: Project[];
}) {
  const { t, locale, href } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");

  const shown = useMemo(() => {
    const filtered =
      filter === "all" ? projects : projects.filter((p) => p.categoryKey === filter);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [filter, limit, projects]);

  return (
    <section id="work" className="bg-mist py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t("work.eyebrow")}
            title={t("work.title")}
          />

          {showFilters && (
            <Reveal className="flex flex-wrap gap-2 pb-1">
              {projectFilters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={`min-h-11 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    filter === f.key
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-paper text-platinum hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  {f.label[locale]}
                </button>
              ))}
            </Reveal>
          )}
        </div>

        <p role="status" className={shown.length ? "sr-only" : "mt-8 text-sm text-platinum"}>
          {shown.length
            ? (locale === "ar" ? `عدد المشاريع المعروضة: ${shown.length}` : `Projects shown: ${shown.length}`)
            : (locale === "ar" ? "لا توجد مشاريع في هذه الفئة." : titleCaseEnglish("No projects in this category."))}
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article
              key={p.title.en}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink [content-visibility:auto]"
            >
              {p.image && <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 1280px) 392px, (min-width: 1024px) calc((100vw - 104px) / 3), (min-width: 640px) calc((100vw - 84px) / 2), calc(100vw - 40px)"
                fetchPriority="low"
                unoptimized={!p.image.startsWith("/") && !p.image.startsWith("https://images.unsplash.com/")}
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"
              />}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              {p.illustrativeImage && (
                <span className="absolute start-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs text-paper">
                  {locale === "ar" ? "صورة توضيحية" : titleCaseEnglish("Illustrative image")}
                </span>
              )}

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="inline-block rounded-full border border-paper/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-paper backdrop-blur-sm">
                  {p.category[locale]}
                </span>
                <h3 className="mt-3 text-xl font-bold text-paper">
                  {p.title[locale]}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm text-paper/85">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s7-6.4 7-11a7 7 0 10-14 0c0 4.6 7 11 7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  {p.location[locale]}
                  {p.area && <span className="ms-2 border-s border-paper/30 ps-2">{p.area}</span>}
                </p>
              </div>
            </article>
          ))}
        </div>

        {showViewAll && (
          <Reveal className="mt-12 flex justify-center">
            <Link href={href("/projects")} className="btn-secondary cursor-pointer">
              {t("work.viewAll")}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
