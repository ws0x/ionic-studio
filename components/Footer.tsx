"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { Logo } from "@/components/Logo";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { site, waLink } from "@/lib/site";
import { titleCaseEnglish } from "@/lib/title-case";

const nav = [
  { href: "/",             key: "nav.home" },
  { href: "/projects",     key: "nav.projects" },
  { href: "/founders",     key: "nav.founders" },
  { href: "/testimonials", key: "nav.testimonials" },
  { href: "/#contact",     key: "nav.contact" },
] as const;

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

export function Footer() {
  const { t, locale, href } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-paper/15 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {/* Brand */}
          <div>
            <Link href={href("/")} aria-label={locale === "ar" ? "الرئيسية" : titleCaseEnglish("Home")} className="group inline-flex min-h-11 items-center gap-3 cursor-pointer">
              <Logo className="h-9" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-paper/50">
              {site.tagline[locale]}
            </p>
            <div className="mt-5 flex gap-3">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper/40 hover:text-paper cursor-pointer">
                <InstagramIcon />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper/40 hover:text-paper cursor-pointer">
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.15em] text-silver">{locale === "ar" ? "روابط الموقع" : titleCaseEnglish("Navigation")}</p>
            <ul>
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={href(l.href)} className="flex min-h-11 items-center text-sm text-paper/65 transition-colors hover:text-paper cursor-pointer">
                    {t(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.15em] text-silver">{locale === "ar" ? "تواصل معنا" : titleCaseEnglish("Contact")}</p>
            <a href={`tel:${site.phone1Tel}`} aria-label={locale === "ar" ? `اتصل بنا ${site.phone1}` : `Call ${site.phone1}`}
              className="flex min-h-11 items-center text-sm text-paper/65 transition-colors hover:text-paper cursor-pointer">
              <PhoneIcon size={17} className="me-3 shrink-0" />
              <span dir="ltr">{site.phone1}</span>
            </a>
            <a href={waLink(t("cta.whatsappDefault"))} target="_blank" rel="noopener noreferrer" aria-label={locale === "ar" ? `واتساب ${site.whatsappDisplay}` : `WhatsApp ${site.whatsappDisplay}`}
              className="flex min-h-11 items-center text-sm text-paper/65 transition-colors hover:text-paper cursor-pointer">
              <WhatsAppIcon size={17} className="me-3 shrink-0" />
              <span dir="ltr">{site.whatsappDisplay}</span>
            </a>
            <a href={`mailto:${site.email}`}
              className="flex min-h-11 items-center text-sm normal-case text-paper/65 transition-colors hover:text-paper cursor-pointer">
              <MailIcon size={17} className="me-3 shrink-0" />
              {site.email}
            </a>
            <p className="flex min-h-11 items-center text-sm text-paper/65">
              <PinIcon size={17} className="me-3 shrink-0" />
              {site.address[locale]}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-paper/10 pt-6">
          <div className="flex flex-col gap-4 text-xs sm:flex-row sm:items-center sm:justify-between">
            <span className="text-silver">© {year}. {t("footer.rights")}.</span>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
              <span className="text-silver">{t("footer.tagline")}</span>
              <a
                href="https://www.binhakim.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1.5 text-paper/55 transition-colors hover:text-paper cursor-pointer"
              >
                <span className="text-silver">
                  {locale === "ar" ? "صُمّم وطُوِّر بواسطة" : titleCaseEnglish("Built by")}
                </span>
                <span className="font-semibold normal-case tracking-wide">binhakim.dev</span>
                <svg
                  width="10" height="10" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  className="opacity-50 transition-opacity group-hover:opacity-100 rtl:rotate-[270deg]"
                >
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
