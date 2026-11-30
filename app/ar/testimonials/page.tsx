import { TestimonialsPage } from "@/app/TestimonialsPageView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/testimonials",
  locale: "ar",
  title: "آراء العملاء",
  description: "اقرأ آراء عملاء أيونيك ديزاين هاوس عن تجربتهم في مشاريع التصميم الداخلي والتشطيبات.",
});

export default function Page() {
  return <TestimonialsPage locale="ar" />;
}
