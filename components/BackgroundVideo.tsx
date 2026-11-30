"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";
import type { SiteVideo } from "@/lib/content";

/**
 * Full-bleed brand film: muted, looping, autoplaying behind the hero.
 * - The surrounding hero renders a still, which stays visible until the film has a playable frame.
 * - Visitors who prefer reduced motion or use data-saver do not get autoplay; they can press Play.
 * - Sound is always opt-in.
 */
export function BackgroundVideo({
  video,
  className = "",
  controls = "bottom",
}: {
  video: SiteVideo;
  className?: string;
  /** Where the play/sound buttons sit; "top" keeps them clear of page-hero titles. */
  controls?: "bottom" | "top";
}) {
  const { locale } = useLocale();
  const ref = useRef<HTMLVideoElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // Mount the media after hydration so the server HTML stays a lightweight still.
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount media only after hydration
    if (!reduce && !saveData) setMounted(true);
  }, []);

  // The clip can become playable before React attaches handlers, so listen natively too.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const show = () => setReady(true);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    el.addEventListener("canplay", show);
    el.addEventListener("loadeddata", show);
    el.addEventListener("playing", show);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    if (el.readyState >= 2) show();
    el.play?.()?.then(() => setPlaying(true)).catch(() => setPlaying(false));
    return () => {
      el.removeEventListener("canplay", show);
      el.removeEventListener("loadeddata", show);
      el.removeEventListener("playing", show);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, [mounted, video.src]);

  if (!video.src) return null;

  const toggle = () => {
    if (!mounted) {
      setMounted(true); // reduced-motion visitor explicitly pressed Play
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  const toggleSound = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const label = (en: string, ar: string) => (locale === "ar" ? ar : en);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {mounted && (
        <video
          ref={ref}
          src={video.src}
          poster={video.poster ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className={`h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}

      <div className={`absolute z-20 flex gap-2 ${controls === "top" ? "end-5 top-24 sm:end-8 sm:top-28" : "bottom-6 start-5 sm:bottom-8 sm:start-8"}`}>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? label("Pause video", "إيقاف الفيديو") : label("Play video", "تشغيل الفيديو")}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur transition hover:bg-white hover:text-black"
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          )}
        </button>
        {mounted && (
          <button
            type="button"
            onClick={toggleSound}
            aria-label={label("Video sound", "صوت الفيديو")}
            aria-pressed={!muted}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur transition hover:bg-white hover:text-black"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              {muted ? <path d="M23 9l-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" />}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
