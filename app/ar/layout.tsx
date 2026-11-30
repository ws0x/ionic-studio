import SiteDocument, { metadata as siteMetadata, viewport as siteViewport } from "@/app/SiteDocument";
import { Cairo } from "next/font/google";

const body = Cairo({
  subsets: ["arabic"], weight: ["400", "500", "600", "700", "900"],
  variable: "--font-cairo", display: "swap",
});

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="ar" fontClassName={body.variable}>{children}</SiteDocument>;
}
