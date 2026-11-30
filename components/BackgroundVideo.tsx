"use client";

import { useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";
import type { SiteVideo } from "@/lib/content";

/**
 * Muted, looping brand film. Only mount the media after the visitor presses Play.
 * The surrounding hero renders a still until the film has a playable frame.
 */
export function BackgroundVideo({
  video,
  className = "",
}: {
  video: SiteVideo;
  className?: string;
}) {
  const { locale } = useLocale();
  const ref = useRef<HTMLVideoElement | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [requested, setRequested] = useState(false);

  if (!video.src) return null;

  const toggle = () => {
    if (!requested) {
      setReady(false);
      setPlaying(false);
      setMuted(true);
      setRequested(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setPlaying(false);
    }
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
      {requested && (
        <video
          ref={ref}
          src={video.src}
          poster={video.poster ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className={`h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}

      <div className="absolute bottom-6 end-6 z-20 flex gap-2 sm:bottom-8 sm:end-10">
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
        {requested && <button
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
        </button>}
      </div>
    </div>
  );
}
