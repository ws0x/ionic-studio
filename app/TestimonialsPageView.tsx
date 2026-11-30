import { getTestimonials } from "@/lib/cms";
import type { Locale } from "@/lib/locales";
import TestimonialsClient from "@/app/testimonials/TestimonialsClient";

export function TestimonialsPage({ locale }: { locale: Locale }) {
  return <TestimonialsClient locale={locale} testimonials={getTestimonials()} />;
}
