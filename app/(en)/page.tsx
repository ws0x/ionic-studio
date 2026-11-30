import { Home } from "@/app/HomeView";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata = localizedPageMetadata({
  path: "/",
  locale: "en",
  title: "Interior Design & Turnkey Finishing in Egypt",
  description: "An Egyptian studio providing interior design, construction and turnkey finishing. Browse projects or discuss your space with the team.",
});

export default function Page() {
  return <Home locale="en" />;
}
