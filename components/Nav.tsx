"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath } from "@/lib/locales";
import { useLocale } from "@/lib/i18n";
import { site, waLink } from "@/lib/site";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/",             key: "nav.home" },
  { href: "/projects",     key: "nav.projects" },
  { href: "/founders",     key: "nav.founders" },
  { href: "/testimonials", key: "nav.testimonials" },
  { href: "/#contact",     key: "nav.contact" },
] as const;

export function Nav() {
  const { t, locale, href } = useLocale();
  const pathname = usePathname();
  const englishPath = locale === "ar" ? pathname.slice(3) || "/" : pathname;
  const targetLocale = locale === "ar" ? "en" : "ar";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnResize = () => { if (desktop.matches) setOpen(false); };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    desktop.addEventListener("change", closeOnResize);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      desktop.removeEventListener("change", closeOnResize);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false; // scroll anchors are never page-active
    if (href === "/") return englishPath === "/";
    return englishPath === href || englishPath.startsWith(href + "/");
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-light border-b border-line" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-20">

        {/* Logo */}
        <Link href={href("/")} aria-label={site.name[locale]} className="group flex min-h-11 items-center gap-3 cursor-pointer" onClick={() => setOpen(false)}>
          <Logo dark={scrolled} className="h-8 sm:h-9" priority />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={href(l.href)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                scrolled ? "text-ink" : "text-paper/80"
              } hover:opacity-100 ${isActive(l.href) ? "opacity-100" : "opacity-60"}`}
            >
              {t(l.key)}
              {isActive(l.href) && (
                <span className={`absolute -bottom-1 inset-x-0 h-px ${scrolled ? "bg-ink" : "bg-paper"}`} />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <Link
            href={localizedPath(englishPath, targetLocale)}
            hrefLang={targetLocale}
            onClick={() => setOpen(false)}
            aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            className={`flex h-11 min-w-11 items-center justify-center rounded-full border px-2 text-xs font-semibold transition-colors cursor-pointer ${
              scrolled
                ? "border-line text-ink hover:bg-ink hover:text-paper hover:border-ink"
                : "border-paper/30 text-paper hover:bg-paper hover:text-ink"
            }`}
          >
            <span lang={locale === "ar" ? "en" : "ar"}>{locale === "ar" ? "EN" : "عربي"}</span>
          </Link>

          {/* CTA */}
          <a
            href={waLink(t("cta.whatsappDefault"))}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden h-9 items-center rounded-full px-5 text-[11px] font-semibold tracking-widest uppercase transition-all cursor-pointer sm:flex ${
              scrolled
                ? "bg-ink text-paper hover:shadow-lg hover:shadow-ink/20 hover:-translate-y-px"
                : "bg-paper text-ink hover:shadow-lg hover:-translate-y-px"
            }`}
          >
            {t("nav.quote")}
          </a>

          {/* Burger */}
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={locale === "ar" ? (open ? "إغلاق القائمة" : "فتح القائمة") : (open ? "Close menu" : "Open menu")}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden cursor-pointer"
          >
            <span className={`block h-px w-5 transition-all duration-300 ${open ? "translate-y-[5px] rotate-45" : ""} ${scrolled ? "bg-ink" : "bg-paper"}`} />
            <span className={`block h-px w-5 transition-all duration-300 ${open ? "opacity-0" : ""} ${scrolled ? "bg-ink" : "bg-paper"}`} />
            <span className={`block h-px w-5 transition-all duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""} ${scrolled ? "bg-ink" : "bg-paper"}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-line bg-paper md:max-h-[calc(100dvh-5rem)] lg:hidden">
        <div className="flex flex-col px-5 py-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={href(l.href)}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`border-b border-line/50 py-4 text-sm uppercase tracking-[0.12em] cursor-pointer ${isActive(l.href) ? "font-bold text-ink" : "font-medium text-charcoal"}`}
            >
              {t(l.key)}
            </Link>
          ))}
          <a
            href={waLink(t("cta.whatsappDefault"))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5 justify-center cursor-pointer"
          >
            {t("nav.quote")}
          </a>
        </div>
      </div>
    </header>
  );
}
