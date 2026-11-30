"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/lib/i18n";
import type { Founder } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function FoundersTeaser({ founders }: { founders: Founder[] }) {
  const { t, locale, href } = useLocale();

  return (
    <section className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t("founders.eyebrow")}
            title={t("founders.title")}
          />
          <Reveal>
            <Link href={href("/founders")} className="btn-secondary whitespace-nowrap cursor-pointer">
              {t("founders.viewAll")}
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {founders.map((f, i) => (
            <Reveal
              key={i}
              delay={i * 100}
              as="article"
              className="group relative overflow-hidden rounded-2xl bg-mist cursor-default"
            >
              <div className="flex flex-col sm:flex-row xl:flex-col">
                {/* Portrait */}
                {f.image && (
                  <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-line sm:aspect-auto sm:w-48 xl:aspect-[4/3] xl:w-full">
                    <Image
                    src={f.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 640px) 192px, 100vw"
                    unoptimized={!f.image.startsWith("/") && !f.image.startsWith("https://images.unsplash.com/")}
                    className="object-cover object-top grayscale motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                {/* Info */}
                <div className="flex flex-col justify-center p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-platinum">
                    {f.title[locale]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {f.name[locale]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-platinum line-clamp-3">
                    {f.bio1[locale]}
                  </p>
                  {f.quote[locale] && <blockquote className="mt-4 border-s-2 border-silver ps-4 text-sm italic text-ink/70">
                    {f.quote[locale]}
                  </blockquote>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
