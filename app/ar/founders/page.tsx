import { FoundersPage } from "@/app/FoundersPageView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/founders",
  locale: "ar",
  title: "تعرّف على المؤسسين",
  description: "تعرّف على مؤسسي أيونيك ديزاين هاوس ونهجهم في التصميم وتنفيذ المشاريع.",
});

export default function Page() {
  return <FoundersPage locale="ar" />;
}
