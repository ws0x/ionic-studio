import { getFounders, getSiteMedia } from "@/lib/cms";
import type { Locale } from "@/lib/locales";
import FoundersClient from "@/app/founders/FoundersClient";

export function FoundersPage({ locale }: { locale: Locale }) {
  return <FoundersClient locale={locale} founders={getFounders()} video={getSiteMedia().foundersVideo} />;
}
