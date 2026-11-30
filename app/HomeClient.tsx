"use client";

import type { Locale } from "@/lib/locales";
import { LocaleProvider } from "@/lib/i18n";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { ProjectGallery } from "@/components/ProjectGallery";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Quote } from "@/components/Quote";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FoundersTeaser } from "@/components/FoundersTeaser";
import type { Founder, Service, SiteMedia, Stat, Testimonial } from "@/lib/content";
import type { ProjectGalleryImage } from "@/lib/project-gallery";

export type HomeContent = {
  projectGallery: ProjectGalleryImage[];
  testimonials: Testimonial[];
  founders: Founder[];
  media: SiteMedia;
  stats: Stat[];
  services: Service[];
};

export default function HomeClient({ content, locale = "en" }: { content: HomeContent; locale?: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero video={content.media.heroVideo} />
        <Marquee />
        <Stats stats={content.stats} />
        <Services services={content.services} />
        <ProjectGallery images={content.projectGallery} limit={6} showViewAll />
        <About />
        <FoundersTeaser founders={content.founders} />
        <Testimonials testimonials={content.testimonials} limit={3} showViewAll />
        <Quote />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LocaleProvider>
  );
}
