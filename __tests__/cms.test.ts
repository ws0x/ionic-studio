import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  getFounders,
  getProjectGallery,
  getProjects,
  getServices,
  getSiteMedia,
  getStats,
  getTestimonials,
  resolveAsset,
} from "@/lib/cms";

const hasBoth = (v: { ar: string; en: string }) => v.ar.length > 0 && v.en.length > 0;

describe("Keystatic content layer (content/*.json)", () => {
  it("loads every project with bilingual copy, a sector and an image", () => {
    const projects = getProjects();
    expect(projects.length).toBeGreaterThanOrEqual(6);
    for (const p of projects) {
      expect(hasBoth(p.title)).toBe(true);
      expect(hasBoth(p.desc)).toBe(true);
      expect(p.categoryKey).toBeTruthy();
      expect(p.image).toMatch(/^(https:\/\/|\/)/);
    }
  });

  it("loads the published gallery from Keystatic content and resolves each local image", () => {
    const images = getProjectGallery();
    expect(images).toHaveLength(8);
    for (const image of images) {
      expect(hasBoth(image.title)).toBe(true);
      expect(hasBoth(image.description)).toBe(true);
      expect(hasBoth(image.alt)).toBe(true);
      expect(image.src).toMatch(/^\/images\/projects\/gallery\//);
      expect(fs.existsSync(path.join(process.cwd(), "public", image.src))).toBe(true);
    }
  });

  it("loads testimonials in order with valid star ratings", () => {
    const t = getTestimonials();
    expect(t.length).toBeGreaterThanOrEqual(3);
    for (const item of t) {
      expect(item.stars).toBeGreaterThanOrEqual(1);
      expect(item.stars).toBeLessThanOrEqual(5);
    }
  });

  it("lists the founders in order and uses available portraits without displaying the stock placeholder", () => {
    const founders = getFounders();
    expect(founders.map((f) => f.name.en)).toEqual([
      "Sherif El-Maghalawy",
      "Mohamed Ashraf",
      "Mahmoud El-Najjar",
    ]);
    expect(founders[0].image).toBe("");
    expect(founders.slice(1).every((founder) => founder.image.startsWith("/"))).toBe(true);
    for (const f of founders) {
      if (f.image.startsWith("/")) {
        expect(fs.existsSync(path.join(process.cwd(), "public", f.image))).toBe(true);
      }
    }
  });

  it("loads stats and services from the editor-managed content", () => {
    expect(getStats()).toHaveLength(4);
    const services = getServices();
    expect(services.length).toBeGreaterThanOrEqual(6);
    for (const s of services) {
      expect(hasBoth(s.title)).toBe(true);
      expect(s.icon.length).toBeGreaterThan(0);
    }
  });

  it("returns video slots (empty until a clip is uploaded in the editor)", () => {
    const media = getSiteMedia();
    expect(media).toHaveProperty("heroVideo");
    expect(media).toHaveProperty("foundersVideo");
  });

  it("resolves uploaded vs external assets", () => {
    expect(resolveAsset("/images/founders/a.png", "")).toBe("/images/founders/a.png");
    expect(resolveAsset("a.png", "", "images/founders")).toBe("/images/founders/a.png");
    expect(resolveAsset(null, "https://x.test/a.jpg")).toBe("https://x.test/a.jpg");
    expect(resolveAsset(null, "")).toBe("");
  });
});
