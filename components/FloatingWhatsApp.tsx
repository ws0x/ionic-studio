"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { titleCaseEnglish } from "@/lib/title-case";

/**
 * Floating WhatsApp call-to-action.
 * Eye-catching but refined: brand-green button with a slow soft halo, a short "Chat With Us" pill that
 * appears once shortly after load and then folds away (re-opens on hover/focus). Motion respects
 * prefers-reduced-motion. Uses the WhatsApp-only number from lib/site.
 */
export function FloatingWhatsApp() {
  const { t, locale } = useLocale();
  const [show, setShow] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setShow(true), 900);
    const hintTimer = window.setTimeout(() => setHint(true), 2600);
    const hideTimer = window.setTimeout(() => setHint(false), 8200);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hintTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const label = locale === "ar" ? "تحدّث معنا على واتساب" : titleCaseEnglish("Chat With Us on WhatsApp");
  const short = locale === "ar" ? "تحدّث معنا" : titleCaseEnglish("Chat With Us");

  return (
    <a
      href={waLink(t("cta.whatsappDefault"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      tabIndex={show ? undefined : -1}
      aria-hidden={!show}
      onMouseEnter={() => setHint(true)}
      onMouseLeave={() => setHint(false)}
      onFocus={() => setHint(true)}
      onBlur={() => setHint(false)}
      className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-4 z-40 flex items-center gap-2 transition-all duration-500 sm:end-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {/* Label pill (tablet/desktop only: on phones it would cover page content) */}
      <span
        className={`hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full sm:inline-block bg-ink/95 py-2.5 text-xs font-semibold tracking-wide text-paper shadow-lg ring-1 ring-paper/15 transition-all duration-500 ${
          hint ? "max-w-[12rem] px-4 opacity-100" : "px-0 opacity-0"
        }`}
        aria-hidden="true"
      >
        {short}
      </span>

      {/* Button */}
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] ring-2 ring-white/70 transition-transform duration-300 group-hover:scale-110 group-active:scale-95 sm:h-[3.75rem] sm:w-[3.75rem]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/60 motion-safe:animate-[wa-halo_2.8s_ease-out_infinite]"
        />
        <svg className="relative" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1112 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 01-1.9-1.2 7.2 7.2 0 01-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3A2.8 2.8 0 006 8.8a4.9 4.9 0 001 2.6 11 11 0 004.3 3.8c.6.3 1.1.4 1.5.5a3.5 3.5 0 001.6.1 2.6 2.6 0 001.7-1.2 2.1 2.1 0 00.2-1.2c-.1-.1-.3-.2-.5-.3z" />
        </svg>
      </span>
    </a>
  );
}
