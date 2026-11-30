import { FoundersPage } from "@/app/FoundersPageView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/founders",
  locale: "en",
  title: "Meet the Founders",
  description: "Meet the founders of Ionic Design House and learn about their approach to design and project delivery.",
});

export default function Page() {
  return <FoundersPage locale="en" />;
}
