import fs from "node:fs";
import path from "node:path";
import { hasServiceGuide } from "@/lib/service-guides";
import { titleCaseEnglish } from "@/lib/title-case";
import type {
  Founder,
  Project,
  Service,
  SiteMedia,
  Stat,
  SiteVideo,
  Testimonial,
} from "@/lib/content";
import type { ProjectGalleryImage } from "@/lib/project-gallery";
import { projectGalleryLayouts } from "@/lib/project-gallery";

/**
 * Content layer for the Keystatic editor (see /editor).
 * The editor writes JSON into /content; the website reads it here at build/ISR time.
 * This is the ONLY content source — there is no database or admin CMS.
 */

const CONTENT_DIR = path.join(process.cwd(), "content");

type Raw = Record<string, unknown> & { order?: number; published?: boolean };

function readCollection<T extends Raw = Raw>(name: string): T[] {
  const dir = path.join(CONTENT_DIR, name);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      try {
        return JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as T;
      } catch (err) {
        console.error(`[cms] Invalid JSON in content/${name}/${f}`, err);
        return null;
      }
    })
    .filter((v): v is T => v !== null)
    .filter((v) => v.published !== false)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/** Keystatic stores uploads as "/images/x/file.jpg" (publicPath + file); tolerate bare names too. */
export function resolveAsset(
  uploaded: unknown,
  external: unknown,
  dir = "images"
): string {
  if (typeof uploaded === "string" && uploaded) {
    if (/^(https?:)?\/\//.test(uploaded) || uploaded.startsWith("/")) return uploaded;
    return `/${dir}/${uploaded}`;
  }
  if (typeof external === "string" && external) return external;
  return "";
}

const bi = (v: unknown) => {
  const o = (v ?? {}) as { ar?: string; en?: string };
  return { ar: o.ar ?? "", en: titleCaseEnglish(o.en ?? "") };
};
const biList = (v: unknown) => (Array.isArray(v) ? v.map(bi) : []);

export function getProjects(): Project[] {
  return readCollection("projects").map((p) => ({
    title: bi(p.title),
    desc: bi(p.desc),
    category: bi(p.category),
    categoryKey: p.categoryKey as Project["categoryKey"],
    location: bi(p.location),
    image: resolveAsset(p.image, p.externalImage, "images/projects"),
    illustrativeImage: !p.image && typeof p.externalImage === "string" && p.externalImage.startsWith("https://images.unsplash.com/"),
    ...(p.area ? { area: String(p.area) } : {}),
  }));
}

export function getProjectGallery(): ProjectGalleryImage[] {
  return readCollection("gallery").map((item, index) => ({
    id: String(item.slug ?? `gallery-${index + 1}`),
    src: resolveAsset(item.image, item.externalImage, "images/projects/gallery"),
    title: bi(item.title),
    description: bi(item.description),
    alt: bi(item.alt),
    category: item.category === "architecture" ? "architecture" : "interior",
    layoutClass: projectGalleryLayouts[index % projectGalleryLayouts.length],
  }));
}

export function getTestimonials(): Testimonial[] {
  return readCollection("testimonials").map((t) => ({
    stars: Number(t.stars) || 5,
    quote: bi(t.quote),
    name: bi(t.name),
    role: bi(t.role),
  }));
}

export function getFounders(): Founder[] {
  return readCollection("founders").map((f) => ({
    slug: String(f.slug),
    name: bi(f.name),
    title: bi(f.title),
    bio1: bi(f.bio1),
    bio2: bi(f.bio2),
    quote: bi(f.quote),
    credentials: biList(f.credentials),
    // Seed Unsplash portraits are illustrative and must not identify a real person.
    image: resolveAsset(f.photo, typeof f.externalPhoto === "string" && f.externalPhoto.startsWith("https://images.unsplash.com/") ? "" : f.externalPhoto, "images/founders"),
  }));
}

function decodeURIComponentSafe(v: string) {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

function readVideo(v: unknown): SiteVideo {
  const o = (v ?? {}) as { video?: string | null; externalUrl?: string | null; poster?: string | null };
  const raw = resolveAsset(o.video, o.externalUrl, "videos");
  // Uploaded filenames may contain spaces, "#", emoji etc. — encode the file part for the URL.
  const src = raw.startsWith("/")
    ? raw.split("/").map((seg) => encodeURIComponent(decodeURIComponentSafe(seg))).join("/")
    : raw;
  const poster = resolveAsset(o.poster, "", "images/posters");
  return { src: src || null, poster: poster || null };
}

export function getSiteMedia(): SiteMedia {
  const file = path.join(CONTENT_DIR, "site-media.json");
  let raw: Record<string, unknown> = {};
  try {
    raw = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    // no media configured yet
  }
  return { heroVideo: readVideo(raw.heroVideo), foundersVideo: readVideo(raw.foundersVideo) };
}

export function getStats(): Stat[] {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "stats.json"), "utf8")) as {
      items?: { value?: string; label?: unknown }[];
    };
    return (raw.items ?? []).map((i) => ({ value: String(i.value ?? ""), label: bi(i.label) }));
  } catch {
    return [];
  }
}

export function getServices(): Service[] {
  return readCollection("services").map((s) => ({
    slug: typeof s.slug === "string" ? s.slug : undefined,
    guideAvailable: typeof s.slug === "string" && hasServiceGuide(s.slug),
    icon: String(s.icon ?? ""),
    title: bi(s.title),
    desc: bi(s.desc),
  }));
}
