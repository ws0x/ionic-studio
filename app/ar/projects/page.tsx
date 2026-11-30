import { ProjectsPage } from "@/app/ProjectsPageView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/projects",
  locale: "ar",
  title: "مشاريع التصميم الداخلي والتشطيبات",
  description: "تصفّح أعمال أيونيك ديزاين هاوس في التصميم الداخلي والتشطيبات للمساحات السكنية والتجارية والمكاتب والضيافة.",
});

export default function Page() {
  return <ProjectsPage locale="ar" />;
}
