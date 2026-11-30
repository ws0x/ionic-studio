import type { Locale } from "@/lib/locales";
import { getProjectGallery } from "@/lib/cms";
import ProjectsClient from "@/app/projects/ProjectsClient";

export function ProjectsPage({ locale }: { locale: Locale }) {
  return <ProjectsClient locale={locale} images={getProjectGallery()} />;
}
