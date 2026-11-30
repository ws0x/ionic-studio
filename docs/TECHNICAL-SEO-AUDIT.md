# Ionic Design House: Technical SEO Audit and 30-Item Plan

**Audit date:** 30 November 2026
**Audit basis:** Current workspace source, content records, generated route metadata, robots/sitemap configuration, a narrow mobile browser review of the four public routes, Vercel project configuration, and a read-only HTTP crawl of the reachable Vercel alias.
**Verification limit:** `ionicdesignhouse.com` returned DNS NXDOMAIN through both the system resolver and Cloudflare DNS. Vercel currently lists `ionicdesignhouse.vercel.app` as the only attached project domain; the intended custom domain is absent. The Vercel alias responds, but this is not evidence that the intended production domain is configured. GSC Wizard refused Google and Bing property access because its trial has ended and there is no active subscription. No Lighthouse, CrUX, server logs, or analytics data were available. Index coverage, historical redirects, security headers, and field performance remain unverified.

## Scope and current routes

The current tree exposes these public routes:

- `/`
- `/projects`
- `/founders`
- `/testimonials`

The sitemap contains those same four URLs. The project collection renders as a portfolio grid; it does not currently expose an individual crawlable URL for each project. Admin and API routes exist separately and are disallowed in `robots.txt`; `next.config.ts` also configures `X-Robots-Tag` for admin, quote, and API routes. Keep private routes protected by authentication because crawler directives are not access control.

## Findings

| Area | Source evidence | Finding and impact |
|---|---|---|
| Crawl and index control | `app/robots.ts`, `next.config.ts`; Vercel alias crawl | Source now permits `/_next/` and retains `/api/` and `/admin/` exclusions. The reachable alias's deployed robots file still disallows `/_next/`, confirming the live release predates this local correction. Production headers were not observed. |
| Sitemap | `app/sitemap.ts`; Vercel alias crawl | Source no longer emits false `lastModified` values. The reachable alias still emits the same fixed timestamp for all listed URLs, confirming deployment drift. The sitemap has no project-detail URLs, image/video extensions, or language alternates. |
| Canonical URLs | `app/layout.tsx`, `lib/seo.ts`, route layouts | The root and three public page layouts set self-referential canonical paths against `site.domain`. Host/protocol redirects and canonical consistency could not be checked live. |
| Page metadata | `app/layout.tsx`, `app/projects/layout.tsx`, `app/founders/layout.tsx`, `app/testimonials/layout.tsx` | Each public route has a title and description, with Open Graph and Twitter metadata. All public pages reuse the same generated share image. The root also defines `keywords`; Google does not use the meta keywords tag for ranking, so effort belongs in useful page content and titles. |
| Languages | `app/layout.tsx`, `lib/i18n.tsx` | The visitor can switch English/Arabic, but the selection is client-side and stored in local storage. There are no distinct Arabic URLs, `hreflang` alternates, or Arabic canonicals. Search engines therefore do not receive a separately crawlable Arabic page variant. Google recommends different URLs for language versions and annotations between those URLs ([localized versions guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)). |
| Rendering | `app/page.tsx`, `app/HomeClient.tsx`, `lib/cms.ts` | Content is read from JSON and passed into Client Components. The public text and headings are rendered in the initial page, but content changes are baked in at build time. Confirm that production HTML still contains the primary content and links without relying on post-load interaction. |
| Portfolio architecture | `app/projects/ProjectsClient.tsx`, `components/Portfolio.tsx`, `lib/cms.ts` | Eight project records are available in the current content collection, but the portfolio is a filterable card grid with no project-specific route, title, canonical, or share metadata. This limits the site's ability to answer project-specific and location-specific searches with a focused landing page. |
| Structured data | `app/layout.tsx` | A global `HomeAndConstructionBusiness`/`ProfessionalService` and `WebSite` graph is present with contact, address, hours, founders, and social profiles. Source now points the organization logo to the existing wordmark asset; this remains local-only. The declared price range, business details, service area, and founder claims need factual confirmation; no production Rich Results validation was possible. |
| Reviews | `components/Testimonials.tsx`, `content/testimonials/*.json` | Reviews are visible on the site. Do not add self-serving `Review`/`AggregateRating` markup for the business: Google's local-business review policy makes business-controlled reviews ineligible for that review rich result and prohibits fabricated or undisclosed incentivized reviews ([review snippet guidance](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)). |
| Images | Public components | `Hero`, `PageHero`, `Portfolio`, `FoundersTeaser`, `FoundersClient`, `About`, and `Contact` use raw `<img>` elements. This bypasses the configured Next image optimization for those elements and does not provide responsive `srcset`/sizes in source. Many alternatives describe the category or brand rather than the specific image. |
| Video | `components/BackgroundVideo.tsx`, `content/site-media.json` | Hero and founders background videos use `preload="metadata"`; both configured posters are null. The videos are small local MP4s (about 5.53 MB and 2.41 MB), but first-frame behavior and mobile data cost were not profiled in production. No captions/transcripts or video discovery metadata are present in the current source. |
| Local business data | `app/layout.tsx`, `lib/site.ts`, `components/Contact.tsx` | Business details appear in both JSON-LD and visible contact UI. The address wording differs slightly between those sources, and the schema omits region/postal code/geo coordinates. Reconcile the real name, address, phone, opening hours, and service area before expanding local markup or citations. |
| Content quality | `content/founders/mahmoud-el-najjar.json`, `content/stats.json` | One founder biography visibly contains an editor instruction: “Please update this biography from the content studio.” The site also makes quantified project, experience, and satisfaction claims; confirm evidence and current accuracy before using them as trust signals. |
| Security and response delivery | `next.config.ts` | Source config sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`. HSTS, compression, cache policy, redirects, and actual edge responses were not verified from production. |
| Mobile review | Local browser view | Reviewed home, projects, founders, and testimonials at a narrow mobile width. The project filter row hid options beyond the viewport; it now wraps onto two rows. The shared mobile menu and card layouts fit without document-level horizontal overflow in the observed pages. This is a browser spot-check, not a full device/browser matrix. |
| Live crawl | `https://ionicdesignhouse.vercel.app` | `/`, `/projects`, `/founders`, and `/testimonials`, plus `robots.txt` and `sitemap.xml`, returned HTTP 200. Each page had one H1 and no image without `alt` in the returned HTML. All four pages used the same deployed title/description and root `og:url`; current source has page-specific metadata, so the alias is serving an older/different release than this workspace. |
| Performance | Source only | No Lighthouse or field data is available, so Core Web Vitals cannot be scored. Measure LCP, INP, and CLS on production and use Search Console/CrUX data before prioritizing performance work; Google identifies these as its Core Web Vitals ([Core Web Vitals guidance](https://developers.google.com/search/docs/appearance/core-web-vitals)). |

## Execution log

This log tracks the ordered plan against evidence gathered on 30 November 2026. “Local only” means the source is changed in this workspace and has not been deployed.

| Item | Status | Work and next dependency |
|---|---|---|
| 1. Production domain and DNS | **Blocked: domain configuration** | `ionicdesignhouse.com` returns NXDOMAIN through two resolvers. Vercel project configuration lists only `ionicdesignhouse.vercel.app`; no custom domain is attached. The alias responds, but cannot prove intended-domain ownership, TLS, or redirects. Restore/confirm authoritative DNS and attach the verified domain before redirect decisions. |
| 2. Search Console and Bing | **Blocked: account access** | The connected GSC Wizard rejected both property-list calls because the trial ended and no subscription is active. No indexing or performance data was read. Re-enable access or provide verified exports/property access. |
| 3. Production crawl | **Partial: alias only** | Crawled `/`, `/projects`, `/founders`, `/testimonials`, `/robots.txt`, and `/sitemap.xml` on the Vercel alias. Pages returned 200, but deployed metadata is duplicated and the alias does not match the current local metadata/robots/sitemap source. Repeat the full crawl after the custom domain and intended release are connected. |
| 4. Historical URL redirects | **Blocked: evidence unavailable** | Current routes and reachable sitemap were inspected. Search Console, analytics, backlinks, and server logs are unavailable, so no old URL has enough evidence for a redirect map. `/simulate` is absent from the current route tree; check its historical value before deciding whether it needs a redirect. |
| 5. Sitemap dates | **Implemented locally; unshipped** | Removed generation-time `lastModified` values from the current four sitemap entries. Their truthful update timestamps are not stored in content, so omitting dates avoids sending false freshness. The pre-existing removal of `/simulate` from the working sitemap was preserved. |
| 6. `/_next/` robots rule | **Implemented locally; unshipped** | Removed `/_next/` from `disallow`; `/api/` and `/admin/` remain disallowed. Private-route access still depends on application authentication and headers. The deployed alias still has the old rule. |
| 7. Bilingual URL scheme | **Implemented locally; unshipped** | English URLs are preserved. Arabic pages use `/ar/...`, with server-rendered translated content and Arabic document language and direction. |
| 8. `hreflang` alternates | **Implemented locally; unshipped** | Matching HTML pages and sitemap entries share reciprocal English, Arabic and `x-default` alternate URLs. Each page has its own canonical. |
| 9. Project detail routes | **Pending approved case-study content** | Existing records contain short bilingual teasers, categories, location, area, and imagery. They do not contain project scope, constraints, materials, process, outcomes, or confirmed client/image permissions. Avoid generating thin SEO pages from teaser cards; collect those facts and approvals first. |
| 10. Service landing pages | **Implemented locally; unshipped** | Six English and Arabic service guide pairs combine the existing service descriptions with practical advice on fit and preparing for an inquiry. Verify these on production after release. |
| 11. Genuine case studies | **Pending client/project approvals** | Requires real project facts and permission for client names, locations, photography, and outcomes. |
| 12. Location pages | **Pending verified service coverage** | Requires the actual areas served and local project evidence. Do not create city-name templates. |
| 13. Search intent mapping | **Pending query and inquiry data** | No Search Console or qualified-inquiry data is available. Use verified query exports and sales language when access is restored. |
| 14. Page metadata | **Verified locally; unshipped** | The production candidate serves localized metadata on 20 URLs. The earlier alias crawl returned duplicate global metadata, so re-crawl the intended hostname after release. |
| 15. Headings and primary content | **Partial** | The four pages in the alias crawl each had one H1. Primary text was present in the returned HTML. Content usefulness and claims still need a business/content review; this is not a full rendered-content audit. |
| 16. Internal links | **Partial** | Service cards now link to their guide pages, with paths to the portfolio and inquiry form. Project links remain dependent on approved case studies. |
| 17. Editor placeholders | **Implemented locally; unshipped** | Removed the editor instruction from Mahmoud El-Najjar's English and Arabic bios while preserving the existing biographical sentence. No new claims were added. |
| 18. Factual claims | **Needs owner verification** | The stats file says 250+ projects, 12 years, 98%, and 40+ experts. Founder copy also claims more than 15 years for Sherif, while another founder credential says 12+ years. The basis, as-of date, and ownership of each figure need reconciliation. |
| 19. Business identity data | **Needs owner confirmation** | Visible address and JSON-LD differ in wording and locality. Confirm the canonical business name, address, phone, email, hours, and service area before changing citations or schema. |
| 20. Organization logo | **Implemented locally; unshipped** | Changed the JSON-LD logo URL from the favicon to the existing `public/brand/ionic-wordmark.png` brand asset used by the site header/footer. Verify its production URL after the intended domain is restored. |
| 21. JSON-LD validation | **Partial source review; production validation blocked** | The graph is statically constructed in `app/layout.tsx`, but production structured data cannot be checked while the intended host is unavailable. Validate the released HTML with Schema Markup Validator and Rich Results Test after deployment and factual cleanup. |
| 22. Review markup policy | **Policy guard recorded** | Testimonials are rendered as visible user content. Do not add `Review` or `AggregateRating` for business-controlled reviews; they do not qualify for LocalBusiness review stars. |
| 23. Service markup | **Pending editorial review** | Local service guides now exist. Validate any future `Service` markup against the final published copy. |
| 24. Breadcrumbs | **Partial** | Each guide links back to the localized services section. Add matching breadcrumb markup when the final navigation hierarchy is established. |
| 25. Image delivery | **Optimization opportunity confirmed in source** | Several public components use raw `<img>` tags and project records use external Unsplash images. Profile production LCP/bytes, then replace high-impact images with optimized responsive assets and truthful alt text. |
| 26. Background video | **Requires media/field review** | Configured background videos have no poster and are used on homepage/founders surfaces. Review reduced-motion/data-saver behavior and mobile transfer/startup before altering video delivery. |
| 27. Core Web Vitals | **Blocked: measurement data unavailable** | No Lighthouse, CrUX, or Search Console field data was available. Collect a production baseline after domain restoration; do not claim a score or prioritize by guess. |
| 28. Mobile/accessibility matrix | **Partial browser review** | Four public pages were spot-checked at a narrow width, including Arabic RTL. No horizontal overflow was observed after the prior filter-wrap fix. Tablet, wider phones, keyboard, zoom, contrast, and touch-target checks remain outstanding. |
| 29. Production delivery | **Blocked: intended host unavailable** | The custom host does not resolve, so its redirects, TLS, caching, HSTS, compression, 404s, and video range behavior cannot be checked. Source config includes several security headers, but live evidence is missing. |
| 30. Outcome measurement | **Blocked: analytics and qualified lead data unavailable** | No analytics property or inquiry-quality data was connected. Define consent-aware lead events with the business team, then baseline and annotate releases after access is restored. |

## Prioritized 30-item plan

### Establish a trustworthy baseline

1. **P0 — Confirm the production domain and DNS.** Verify authoritative DNS records, Vercel domain assignment, HTTPS certificate, apex/`www` preference, and one-hop redirects. The audit environment could not resolve the configured custom domain.
2. **P0 — Connect Google Search Console and Bing Webmaster Tools.** Verify ownership, submit the sitemap, inspect all four current URLs, and record index coverage, manual actions, crawl stats, and query baselines.
3. **P0 — Run a production crawl.** Crawl the preferred HTTPS host with and without JavaScript. Export status codes, titles, descriptions, canonicals, robots directives, internal links, image status, and rendered page content.
4. **P0 — Check historical URLs before release.** Compare the current route tree with Search Console, analytics, backlinks, and server logs. Add a relevant 301 for a removed URL with value; retain a real 404/410 where no equivalent exists.
5. **P1 — Fix the sitemap's change dates.** Use a verified content `updatedAt` value for each URL or omit `lastModified`; do not stamp every page with the generation date. Keep only canonical, indexable, successful URLs in the sitemap.
6. **P1 — Revisit `/_next/` robots blocking.** Allow crawlers to fetch resources needed to render the pages, while keeping private route protection in authentication and using crawler directives only as indexing hints.

### Build crawlable search pages

7. **P1 — Choose a durable bilingual URL scheme.** Use separate English and Arabic URLs (for example `/en/` and `/ar/`, or equivalent locale-prefixed paths) rather than browser storage as the only language selector.
8. **P1 — Publish language alternates.** Add reciprocal `hreflang` links including each page's self-reference and an appropriate `x-default`; give each language page its own self-canonical. Include matching alternates in the sitemap if that is the selected implementation.
9. **P1 — Add project detail routes.** Give every approved project a stable slug, indexable page, unique title/description, canonical, substantial project facts, and links back to the portfolio and relevant services.
10. **P1 — Add focused service landing pages.** Create one useful, distinct page for each approved service rather than relying on the home page's service cards. Avoid near-duplicate doorway pages.
11. **P1 — Expand genuine case-study content.** Add the client's approved project type, location, scope, constraints, materials, process, outcome, and original imagery. Obtain permission for client names, addresses, photos, and outcome claims.
12. **P1 — Publish location pages only where the business truly serves.** Build useful city/area pages from real local projects and verified service coverage; avoid templated city swaps or claims unsupported by operations.

### Improve on-page relevance and linking

13. **P1 — Map one primary search intent to each page.** Prioritize real service and location queries using Search Console, customer language, and qualified inquiry data; do not target every synonym on every page.
14. **P1 — Refine title tags and descriptions per page.** Keep them distinct, accurate, readable, and aligned with the page's content. Do not spend time tuning the meta keywords list.
15. **P1 — Audit headings and primary content.** Confirm one descriptive page-level H1, useful H2/H3 structure, and that the first screen explains the service, location, and next action without requiring a filter or video to load.
16. **P1 — Strengthen internal links.** Link service pages to relevant project cases, project cases to services and locations, and all deeper pages to parent/category pages using descriptive anchor text.
17. **P1 — Remove editor-facing placeholders.** Replace the founder biography instruction with approved text and review all records for incomplete bilingual fields, empty descriptions, sample text, and inconsistent naming before publication.
18. **P1 — Reconcile factual claims.** Verify the “250+ projects,” “12 years,” and “98%” claims and their calculation dates. Keep unsupported or stale numbers out of page copy and structured data.

### Validate structured data and local presence

19. **P1 — Reconcile business identity data.** Establish one approved English/Arabic name, address, telephone, hours, email, and service-area source and match the visible site, JSON-LD, Google Business Profile, and major listings.
20. **P1 — Improve the organization entity logo.** Use the approved full-size wordmark or a qualifying logo asset rather than the small favicon; validate the image URL, dimensions, and crawlability.
21. **P1 — Validate JSON-LD on production.** Test the organization/site graph and any future page-level markup with Schema Markup Validator and Google's Rich Results Test; remove unsupported, inaccurate, or invisible claims.
22. **P1 — Keep review markup policy-safe.** Show genuine, permissioned testimonials for users, but do not expect business-controlled first-party reviews to qualify for LocalBusiness review stars. Never fabricate or aggregate ratings from other sites.
23. **P2 — Add `Service` markup only where it matches visible detail pages.** Keep markup specific to substantive service content, not generic cards or hidden text.
24. **P2 — Add breadcrumb navigation and markup when deeper routes exist.** Use crawlable links that match the actual hierarchy for project, service, and location pages.

### Improve media, speed, and measurement

25. **P1 — Modernize image delivery.** Convert large assets to AVIF/WebP, provide responsive widths and dimensions, lazy-load below-the-fold images, and prioritize only the real LCP image. Use descriptive, truthful alt text; mark decorative backgrounds as decorative.
26. **P1 — Give background video a deliberate mobile strategy.** Add a representative poster, ensure useful content appears before video playback, respect reduced-motion/data-saver settings, and measure transfer size and startup on mobile networks. Add captions/transcripts when the video conveys information.
27. **P1 — Measure Core Web Vitals.** Collect field data and repeatable mobile lab tests for LCP, INP, and CLS. Fix the largest measured bottleneck rather than optimizing an unverified score.
28. **P1 — Complete the mobile/accessibility matrix.** Check narrow and wide phones, tablet, desktop, Arabic RTL, keyboard focus, touch targets, text zoom, contrast, sticky elements, form labels, and horizontal overflow.
29. **P1 — Verify production delivery.** Inspect cache headers, compression, HSTS, redirects, canonical host, 404 behavior, and image/video byte-range requests. Preserve secure response headers and tune caching for static assets and page content.
30. **P1 — Track qualified outcomes and SEO changes.** Measure quote starts/submits, call clicks, WhatsApp clicks, and qualified inquiries with consent-aware analytics; annotate releases and compare landing-page query and conversion trends monthly.

## Official references

- [Google Search Central: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google Search Central: sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search Central: canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google Search Central: LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Google Search Central: review snippet structured data](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
- [Google Search Central: Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
