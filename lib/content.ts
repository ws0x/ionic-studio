export type Bi = { ar: string; en: string };

// Content (projects, services, stats, testimonials, founders, videos) lives in content/*.json,
// is edited with the Keystatic editor (/editor) and loaded through lib/cms.ts.
// ─── Stats ───────────────────────────────────────────────────────────────────
export type Stat = { value: string; label: Bi };
// ─── Services ─────────────────────────────────────────────────────────────────
export type Service = { slug?: string; guideAvailable?: boolean; icon: string; title: Bi; desc: Bi };
// ─── Projects ─────────────────────────────────────────────────────────────────
export type Project = {
  title: Bi;
  desc: Bi;
  category: Bi;
  categoryKey: "residential" | "commercial" | "office" | "hospitality";
  location: Bi;
  image: string;
  illustrativeImage?: boolean;
  area?: string;
};

export const projectFilters: { key: Project["categoryKey"] | "all"; label: Bi }[] = [
  { key: "all", label: { ar: "الكل", en: "All" } },
  { key: "residential", label: { ar: "سكني", en: "Residential" } },
  { key: "commercial", label: { ar: "تجاري", en: "Commercial" } },
  { key: "office", label: { ar: "مكاتب", en: "Office" } },
  { key: "hospitality", label: { ar: "ضيافة", en: "Hospitality" } },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export type Testimonial = { quote: Bi; name: Bi; role: Bi; stars: number };
// ─── Founders ─────────────────────────────────────────────────────────────────
export type Founder = {
  slug?: string;
  name: Bi;
  title: Bi;
  bio1: Bi;
  bio2: Bi;
  quote: Bi;
  image: string;
  credentials: Bi[];
};

// ─── Quote form options ────────────────────────────────────────────────────────
export const projectTypeOptions: { value: string; label: Bi }[] = [
  { value: "full-finishing", label: { ar: "تشطيب كامل", en: "Full finishing" } },
  { value: "interior-design", label: { ar: "تصميم داخلي", en: "Interior design" } },
  { value: "renovation", label: { ar: "تجديد / ترميم", en: "Renovation" } },
  { value: "commercial", label: { ar: "محل / تجاري", en: "Retail / commercial" } },
  { value: "office", label: { ar: "مكتب", en: "Office" } },
  { value: "hospitality", label: { ar: "ضيافة / مطعم", en: "Hospitality / restaurant" } },
  { value: "other", label: { ar: "أخرى", en: "Other" } },
];

// ─── Media (landing / founders videos) ────────────────────────────────────────
export type SiteVideo = {
  /** Resolved playable URL (uploaded file or external link), or null when none is set. */
  src: string | null;
  poster: string | null;
};
export type SiteMedia = { heroVideo: SiteVideo; foundersVideo: SiteVideo };
