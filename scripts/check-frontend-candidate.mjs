import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3019");
const canonicalHost = new URL(process.argv[3] ?? "https://ionicdesignhouse.com");
const limits = { htmlGzipKiB: 26, firstResponseJsGzipKiB: 225, fontPreloadKiB: 120 };
const response = (path) => fetch(new URL(path, origin), { redirect: "manual" });
const html = async (path, status = 200) => {
  const result = await response(path);
  assert.equal(result.status, status, path);
  return result.text();
};
const canonical = (path) => new URL(path, canonicalHost).href;
const alternates = (source) => new Map(
  Array.from(source.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi),
    ([, lang, url]) => [lang, new URL(url).href]),
);

const sitemap = await html("/sitemap.xml");
const entries = Array.from(sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g));
const locations = entries.map((entry) => entry[1]);
const sitemapLinks = new Map(entries.map(([, location, links]) => {
  const url = new URL(location);
  assert.equal(url.origin, canonicalHost.origin, location);
  return [url.pathname, alternates(links)];
}));
const paths = new Set(locations.map((url) => new URL(url).pathname));
assert.equal(paths.size, locations.length, "Duplicate sitemap entries");
assert.ok(paths.size >= 8, "The four English and Arabic marketing page pairs must exist");
for (const path of ["/", "/projects", "/founders", "/testimonials", "/ar", "/ar/projects", "/ar/founders", "/ar/testimonials"]) {
  assert.ok(paths.has(path), `Missing sitemap entry for ${path}`);
}

const compressed = new Map();
const assetSize = (asset) => {
  if (!compressed.has(asset)) {
    compressed.set(asset, response(asset).then(async (result) => {
      assert.equal(result.status, 200, asset);
      return gzipSync(Buffer.from(await result.arrayBuffer())).length;
    }));
  }
  return compressed.get(asset);
};

const measured = [];
for (const path of paths) {
  const source = await html(path);
  const arabic = path === "/ar" || path.startsWith("/ar/");
  const englishPath = arabic ? path.slice(3) || "/" : path;
  const arabicPath = englishPath === "/" ? "/ar" : `/ar${englishPath}`;
  const expected = { en: englishPath, ar: arabicPath, "x-default": englishPath };
  const tag = source.match(/<html[^>]+>/)?.[0];
  assert.ok(tag?.includes(arabic ? 'lang="ar" dir="rtl"' : 'lang="en" dir="ltr"'), path);
  const head = source.split("</head>")[0];
  const canonicalLink = head.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonicalLink).href, canonical(path), path);
  const links = alternates(head);
  for (const [lang, alternate] of Object.entries(expected)) {
    assert.ok(paths.has(alternate), `${path} links to missing alternate ${alternate}`);
    assert.equal(links.get(lang), canonical(alternate), `${path} alternate ${lang}`);
    assert.equal(sitemapLinks.get(path)?.get(lang), canonical(alternate), `${path} sitemap alternate ${lang}`);
  }
  assert.equal((source.match(/<h1\b/g) ?? []).length, 1, path);
  assert.doesNotMatch(source, /<video\b/, `${path} requests video before Play`);
  const scripts = new Set(Array.from(source.matchAll(/<script[^>]+src="(\/_next\/static\/[^"]+\.js)"/g), ([, url]) => url));
  const fonts = new Set(Array.from(head.matchAll(/<link[^>]+href="(\/_next\/static\/media\/[^"]+)"[^>]+as="font"/g), ([, url]) => url));
  const sizes = await Promise.all([...scripts].map(assetSize));
  const fontSizes = await Promise.all([...fonts].map(async (font) => {
    const result = await response(font);
    assert.equal(result.status, 200, font);
    return (await result.arrayBuffer()).byteLength;
  }));
  const metrics = {
    htmlGzipKiB: Math.round(gzipSync(source).length / 1024),
    firstResponseJsGzipKiB: Math.round(sizes.reduce((sum, value) => sum + value, 0) / 1024),
    fontPreloadKiB: Math.round(fontSizes.reduce((sum, value) => sum + value, 0) / 1024),
  };
  for (const [metric, budget] of Object.entries(limits)) {
    assert.ok(metrics[metric] <= budget, `${path} ${metric}: ${metrics[metric]} KiB exceeded ${budget} KiB`);
  }
  measured.push({ route: path, ...metrics });
}

for (const [path, heading] of [
  ["/missing-frontend-qa", "Page not found"],
  ["/ar/missing-frontend-qa", "الصفحة غير موجودة"],
  ["/services/missing-frontend-qa", "Page not found"],
  ["/ar/services/missing-frontend-qa", "الصفحة غير موجودة"],
]) {
  assert.ok((await html(path, 404)).includes(heading), path);
}
const shareImage = await response("/opengraph-image");
assert.equal(shareImage.status, 200);
assert.equal(shareImage.headers.get("content-type"), "image/png");
const robots = await html("/robots.txt");
assert.ok(robots.includes(`Sitemap: ${canonical("/sitemap.xml")}`));
assert.doesNotMatch(robots, /^Disallow:\s*\/_next(?:\/|$)/mi);
const signIn = await response("/admin/login");
assert.equal(signIn.status, 200);
assert.match(signIn.headers.get("x-robots-tag") ?? "", /\bnoindex\b/i);
console.table(measured);
console.log(`Checked ${paths.size} sitemap pages, four localized 404s, the share image, and indexing rules.`);
