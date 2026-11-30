import { ProjectsPage } from "@/app/ProjectsPageView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/projects",
  locale: "en",
  title: "Interior Design & Fit-Out Portfolio",
  description: "Browse residential, office, retail and hospitality projects by Ionic Design House.",
});

export default function Page() {
  return <ProjectsPage locale="en" />;
}
