"use client";

import Image from "next/image";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import type { SiteVideo } from "@/lib/content";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  video,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  video?: SiteVideo;
}) {
  return (
    <section className={`relative flex min-h-[50svh] items-end overflow-hidden bg-ink pt-32 sm:pt-36 ${video?.src ? "pb-24" : "pb-14"}`}>
      <Image
        src={video?.poster ?? image}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover opacity-50 grayscale"
      />
      {video?.src && <BackgroundVideo video={video} controls="top" />}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/70 to-ink/40"
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-paper/20 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p
          className="eyebrow mb-5 [--color-platinum:#deded9]"
        >
          {eyebrow}
        </p>
        <h1 className="font-display text-balance text-4xl font-bold leading-tight text-paper sm:text-6xl md:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/90">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
