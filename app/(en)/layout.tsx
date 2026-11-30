import SiteDocument, { metadata as siteMetadata, viewport as siteViewport } from "@/app/SiteDocument";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant", display: "swap",
});
const body = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en" fontClassName={`${display.variable} ${body.variable}`}>{children}</SiteDocument>;
}
