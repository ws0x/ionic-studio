"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import type { ProjectGalleryCategory, ProjectGalleryImage } from "@/lib/project-gallery";
import { SectionHeading } from "./SectionHeading";
import { titleCaseEnglish } from "@/lib/title-case";

type Filter = ProjectGalleryCategory | "all";

const filters: { key: Filter; label: { en: string; ar: string } }[] = [
  { key: "all", label: { en: "All Spaces", ar: "كل المساحات" } },
  { key: "interior", label: { en: "Interiors", ar: "تصميم داخلي" } },
  { key: "architecture", label: { en: "Architecture", ar: "تصميم معماري" } },
];

const imageSizes: Record<string, string> = {
  "lg:col-span-8": "(min-width: 1280px) 747px, (min-width: 1024px) calc(66.667vw - 77px), (min-width: 640px) calc(50vw - 26px), calc(100vw - 40px)",
  "lg:col-span-6": "(min-width: 1280px) 560px, (min-width: 1024px) calc(50vw - 48px), (min-width: 640px) calc(50vw - 26px), calc(100vw - 40px)",
  "lg:col-span-4": "(min-width: 1280px) 373px, (min-width: 1024px) calc(33.333vw - 32px), (min-width: 640px) calc(50vw - 26px), calc(100vw - 40px)",
  "lg:col-span-3": "(min-width: 1280px) 280px, (min-width: 1024px) calc(25vw - 28px), (min-width: 640px) calc(50vw - 26px), calc(100vw - 40px)",
};

export function ProjectGallery({
  images,
  limit,
  showFilters = true,
  showViewAll = false,
}: {
  images: ProjectGalleryImage[];
  limit?: number;
  showFilters?: boolean;
  showViewAll?: boolean;
}) {
  const { locale, href } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleImages = useMemo(() => {
    const matching = filter === "all"
      ? images
      : images.filter((item) => item.category === filter);
    return limit ? matching.slice(0, limit) : matching;
  }, [filter, images, limit]);

  const selectedIndex = visibleImages.findIndex((item) => item.id === selectedId);
  const selected = selectedIndex >= 0 ? visibleImages[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const move = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (selectedIndex + direction + visibleImages.length) % visibleImages.length;
      setSelectedId(visibleImages[nextIndex].id);
    };
    window.addEventListener("keydown", move);
    return () => window.removeEventListener("keydown", move);
  }, [selected, selectedIndex, visibleImages]);

  const closeDialog = () => dialogRef.current?.close();
  const moveSelected = (direction: -1 | 1) => {
    const nextIndex = (selectedIndex + direction + visibleImages.length) % visibleImages.length;
    setSelectedId(visibleImages[nextIndex].id);
  };

  const copy = locale === "ar"
    ? {
        eyebrow: "مساحات مختارة",
        title: "مساحات، بتفاصيلها",
        subtitle: "لمحة عن الأفكار والخامات والإضاءة التي تشكّل تصوراتنا للتصميم.",
        concept: "تصور تصميمي",
        view: "عرض الصورة",
        previous: "الصورة السابقة",
        next: "الصورة التالية",
        close: "إغلاق معرض الصور",
        counter: (current: number, total: number) => `${current} من ${total}`,
      }
    : {
        eyebrow: "A closer look",
        title: "Spaces, Seen Differently",
        subtitle: "A glimpse of the ideas, materials and light behind our design concepts.",
        concept: "Design concept",
        view: "Open image",
        previous: "Previous image",
        next: "Next image",
        close: "Close gallery",
        counter: (current: number, total: number) => `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
      };

  return (
    <section id="work" className="bg-mist py-20 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

          {showFilters && (
            <div className="flex flex-wrap gap-2 pb-1" aria-label={locale === "ar" ? "تصفية الصور" : titleCaseEnglish("Filter gallery images")}>
              {filters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={filter === item.key}
                  onClick={() => {
                    setFilter(item.key);
                    setSelectedId(null);
                  }}
                  className={`min-h-11 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    filter === item.key
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-paper text-platinum hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {item.label[locale]}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {locale === "ar" ? `عدد الصور المعروضة: ${visibleImages.length}` : `Images shown: ${visibleImages.length}`}
        </p>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {visibleImages.map((item) => (
            <article key={item.id} className={`min-w-0 ${item.layoutClass}`}>
              <button
                type="button"
                aria-label={`${copy.view}: ${item.title[locale]}, ${item.description[locale]}`}
                onClick={() => setSelectedId(item.id)}
                className="group relative block aspect-[5/4] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-charcoal text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:aspect-[4/3]"
              >
                <Image
                  src={item.src}
                  alt={item.alt[locale]}
                  fill
                  sizes={imageSizes[item.layoutClass]}
                  quality={78}
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/10 opacity-90 transition-opacity group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <span className="min-w-0">
                    <span className="mb-2 inline-flex rounded-full border border-paper/35 bg-ink/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
                      {copy.concept}
                    </span>
                    <span className="block text-lg font-semibold leading-tight text-paper sm:text-xl">
                      {item.title[locale]}
                    </span>
                    <span className="mt-1 block text-sm text-paper/75">{item.description[locale]}</span>
                  </span>
                  <span aria-hidden="true" className="mb-1 grid size-10 shrink-0 place-items-center rounded-full border border-paper/45 text-paper transition-colors group-hover:bg-paper group-hover:text-ink">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-4-4M11 8v6m-3-3h6" />
                    </svg>
                  </span>
                </span>
              </button>
            </article>
          ))}
        </div>

        {showViewAll && (
          <div className="mt-11 flex justify-center">
            <Link href={href("/projects")} className="btn-secondary">
              {locale === "ar" ? "استكشف كل الصور" : titleCaseEnglish("Explore the full gallery")}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={locale === "ar" ? "عارض معرض الصور" : titleCaseEnglish("Gallery image viewer")}
        onClose={() => setSelectedId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="m-auto w-[calc(100%-24px)] max-w-6xl overflow-hidden rounded-2xl border border-paper/15 bg-ink p-0 text-paper shadow-2xl backdrop:bg-ink/90 backdrop:backdrop-blur-sm open:animate-none"
      >
        {selected && (
          <div className="relative">
            <div className="flex min-h-14 items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-xs font-medium tracking-[0.16em] text-silver" aria-live="polite">
                {copy.counter(selectedIndex + 1, visibleImages.length)}
              </p>
              <button type="button" autoFocus onClick={closeDialog} aria-label={copy.close} className="grid size-11 place-items-center rounded-full text-paper transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-paper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="m18 6-12 12M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="relative mx-auto h-[min(68svh,720px)] w-full bg-charcoal">
              <Image src={selected.src} alt={selected.alt[locale]} fill sizes="(min-width: 1200px) 1120px, 96vw" quality={85} className="object-contain" />
            </div>
            <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h3 className="text-lg font-semibold">{selected.title[locale]}</h3>
                <p className="mt-1 text-sm text-silver">{selected.description[locale]} · {copy.concept}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => moveSelected(-1)} aria-label={copy.previous} className="grid size-11 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-paper">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <button type="button" onClick={() => moveSelected(1)} aria-label={copy.next} className="grid size-11 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-paper">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180"><path d="m9 18 6-6-6-6" /></svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
