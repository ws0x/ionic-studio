import { TestimonialsPage } from "@/app/TestimonialsPageView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/testimonials",
  locale: "en",
  title: "Client Testimonials",
  description: "Read client testimonials about working with Ionic Design House on interior design and finishing projects.",
});

export default function Page() {
  return <TestimonialsPage locale="en" />;
}
