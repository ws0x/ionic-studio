import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/locales";
import { titleCaseEnglish } from "@/lib/title-case";

const SITE = site.domain;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Ionic Design House | أيونيك ديزاين هاوس — Premium Architecture & Finishing",
    template: "%s | Ionic Design House",
  },
  description:
    "Ionic Design House — Egypt's premium interior design, finishing and construction studio. Turnkey luxury spaces from concept to handover. أيونيك ديزاين هاوس — استوديو تصميم داخلي وتشطيبات راقٍ في مصر.",
  keywords: [
    "luxury architecture studio Egypt",
    "premium home finishing Egypt",
    "interior design Damietta",
    "تشطيبات فاخرة مصر",
    "تصميم داخلي دمياط",
    "Ionic Design House",
    "شركة تشطيبات دمياط",
    "construction company Egypt",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: "Ionic Design House" }],
  creator: "Ionic Design House",
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: "en_US",
    siteName: "Ionic Design House",
    title: "Ionic Design House — Premium Architecture & Finishing Studio",
    description: "Egypt's premier interior design, finishing and construction studio. نحوّل المساحات إلى تحف معمارية.",
    url: SITE,
  },
  twitter: {
    card: "summary_large_image",
    title: "Ionic Design House",
    description: "Premium architecture, interior design & finishing studio in Egypt.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "ProfessionalService"],
      "@id": `${SITE}/#organization`,
      name: "Ionic Design House | أيونيك ديزاين هاوس",
      alternateName: ["Ionic Studio Egypt", site.name.ar],
      url: SITE,
      logo: `${SITE}/brand/ionic-wordmark.png`,
      image: `${SITE}/opengraph-image`,
      description: site.tagline.en,
      telephone: site.phone1Tel,
      email: site.email,
      priceRange: "$$$$",
      areaServed: { "@type": "Country", name: "Egypt" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Damietta",
        addressRegion: "Damietta",
        addressCountry: "EG",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: site.phone1Tel,
          contactType: "customer service",
          availableLanguage: ["Arabic", "English"],
        },
        {
          "@type": "ContactPoint",
          telephone: `+${site.whatsapp}`,
          contactType: "sales",
          contactOption: "WhatsApp",
          availableLanguage: ["Arabic", "English"],
        },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "10:00",
          closes: "20:00",
        },
      ],
      founder: [
        { "@type": "Person", name: site.founders.founder.en, jobTitle: "Co-Founder" },
        { "@type": "Person", name: site.founders.coFounder.en, jobTitle: "Co-Founder" },
        { "@type": "Person", name: site.founders.coFounder2.en, jobTitle: "Co-Founder" },
      ],
      sameAs: [site.social.instagram, site.social.facebook],
      knowsAbout: [
        "Interior Design",
        "Turnkey Finishing",
        "Smart Home Integration",
        "Civil & Structural Engineering",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Ionic Design House",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: ["ar", "en"],
    },
  ],
};

export default function SiteDocument({ children, locale, fontClassName }: {
  children: React.ReactNode;
  locale: Locale;
  fontClassName: string;
}) {
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body className={`${fontClassName} antialiased`}>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          {locale === "ar" ? "انتقل إلى المحتوى" : titleCaseEnglish("Skip to Content")}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
