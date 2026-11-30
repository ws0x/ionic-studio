import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/admin/login",
  title: "Admin Sign-in",
  description:
    "Ionic Design House staff portal.",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
