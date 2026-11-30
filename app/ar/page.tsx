import { Home } from "@/app/HomeView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/",
  locale: "ar",
  title: "تصميم داخلي وتشطيبات متكاملة في مصر",
  description: "استوديو مصري للتصميم الداخلي والإنشاءات والتشطيبات المتكاملة. تصفّح أعمالنا أو تحدث مع فريقنا عن مشروعك.",
});

export default function Page() {
  return <Home locale="ar" />;
}
