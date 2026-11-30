# Ionic Design House — Frontend & CMS Audit
> **Status note (2026-11-30):** the "Content CMS review" section below describes the removed legacy admin CMS. Content is now managed with Keystatic — see `docs/HANDOFF.md`.


Date: 2026-11-30 · Build: Next 16.2.7 / React 19 · Method: `npm run lint/test/build`, scripted DOM audit in a live dev server (desktop 1440×900, mobile 375×812), screenshots, code read.

Evidence tags: **[M]** measured in browser · **[V]** seen in screenshot · **[C]** read in code · **[R]** recommendation (not a defect in itself).
Per-page counts = page-specific items + the global items (G1–G12) that apply there.

## 0. Check results

| Check | Result |
|---|---|
| `npm install` | OK, 497 packages. `npm audit`: 22 vulns (1 critical in `next` range ≤16.4.4, high in `sharp`, `nanoid`, `postcss`). Fix = upgrade Next. |
| `npm run lint` | Clean |
| `npm test` | 34 files / 129 tests pass (~150 s, slow) |
| `npm run build` | Passes, 31 routes (`/`, `/about`, `/team`… static; `/quote/[ref]` + APIs dynamic) |
| Fixed | `.claude/launch.json` port 3000 → 3007 (dev script uses 3007) |

## 1. Global issues (apply to every page)

- **G1 Same `<title>` on every page [M].** All pages are `"use client"`, so none can export `metadata`. Only `/simulate` has its own, and it is duplicated: "3D Space Simulator | Ionic Design House | Ionic Design House". Fix: split into server `page.tsx` + client component.
- **G2 No canonical URL, no `og:image`/twitter image [M].** Sharing any link gives no preview card. Add `alternates.canonical`, OG image, JSON-LD (`LocalBusiness`/`Organization`).
- **G3 Language is applied after hydration [M].** SSR sends `lang="en" dir="ltr"`; Arabic (stored in `localStorage`) flips to `rtl` client-side → layout flash, crawlers never see Arabic, no `hreflang`. Consider `/ar` route segment or cookie-driven SSR locale.
- **G4 Form labels not bound to inputs [M][C].** `<label>` has no `htmlFor` in Contact/Quote/CostEstimator → 10 unlabeled controls on `/`, 5 on `/about` & `/team`. Screen readers announce blank fields.
- **G5 Small touch/click targets [M].** Desktop nav links 41×16 px; mobile language/menu buttons 32–36 px (<44). 40 targets under 44 px on mobile home.
- **G6 Tiny text [M].** 135 text nodes <12 px on home (10–11 px uppercase tracked labels). Arabic at this size is hard to read.
- **G7 Mobile menu stays open after switching language [V]**; inactive menu items are low-contrast grey on white.
- **G8 No `not-found.tsx`, `error.tsx`, `loading.tsx` [C].** Bad URLs and runtime errors get the framework default.
- **G9 100% remote stock imagery (Unsplash) [C].** Portfolio, team, founders and before/after are not the studio's real work; third-party dependency for LCP; Next warned the LCP image on `/` should be `loading="eager"`/`priority`.
- **G10 `scroll-behavior: smooth` warning [M].** Add `data-scroll-behavior="smooth"` on `<html>`.
- **G11 Dependency security.** Upgrade Next past 16.4.4 and run `npm audit fix`.
- **G12 Domain inconsistency [C].** Site metadata/sitemap use `ionicdesignhouse.com`; `lib/notifications.ts` builds tracking links on `ionicstudio.eg`. Clients would receive a wrong link.

---

## 2. Public pages

### 2.1 Home `/` (desktop 13,176 px · mobile 21,893 px ≈ 27 screens · 1,045 DOM nodes)
1. 18 stacked sections; mobile page is 27 screens long — group/shorten (cut one of Contact/Quote, collapse Careers/FoundersTeaser). [M]
2. **Two lead forms** back-to-back (Quote + Contact) plus Cost Estimator: three conversion paths dilute the CTA. [C]
3. Portfolio, BeforeAfter and CostEstimator each `fetch("/api/content")` after hydration (3 identical requests) → CMS content is not in the HTML, causes layout shift, invisible to SEO. Fetch once on the server. [C]
4. Heading hierarchy skips (h1 → h3 under Stats/Services; 1 skip) [M].
5. Hero: 3 CTAs on mobile have different widths and misaligned left edges. [V]
6. Hero/background photos are `grayscale opacity-25` over black — low contrast, heavy bytes for little visual value; LCP warning. [M][V]
7. Services section appeared as a blank black block on first scroll (reveal-on-scroll not firing yet) — add a no-JS/initial-visible fallback. [V — verify]
8. Marquee track is `w-max` and reports overflow; ensure pause on hover/focus and a reduced-motion stop (CSS has a reduced-motion block, confirm marquee is covered). [M][R]
9. Stats (e.g. "99.4%", "180+ projects") are hardcoded in `lib/content.ts`, not editable by CMS. [C]
10. Hero small labels ("ARCHITECTURAL BENCHMARK…") and stat captions are <12 px. [M]
11. Floating WhatsApp button + dev badge overlap bottom-left on mobile; make sure it does not cover form submit buttons. [V]
12. `ClientLocations` and `FoundersTeaser` use only static data (no CMS) and add little new information — candidates to merge into About. [C]
13. No structured data, no `og:image`, same title as every page (G1/G2).
14. Hero heading text-only LCP is fine, but the `Image` for hero should carry `priority` and `sizes`. [M]

### 2.2 `/about` (3,789 px · 1 image · 275 nodes)
1. Only one image on a 3.8k px text page; add team/process imagery. [M]
2. Outlined decorative "stroke" text spans overflow the right edge (hidden by `overflow`, but they are in the layout). [M]
3. Heading levels skip (h2 → h4 in footer region; 1 skip). [M]
4. Unlabeled form fields in the embedded Contact form (5). [M]
5. Generic title/description inherited from layout (G1).
6. No `Organization` JSON-LD with address, phone, founders (data exists in `lib/site.ts`). [R]
7. Claims (years, brands, projects) are not sourced; add proof (logos, case study links). [R]
8. PageHero has a 25 % grayscale image — check contrast of white subtitle text. [V]
9. No internal links from About to `/team`, `/founders`, `/projects` beyond nav. [R]
10. CTA "Start your project" opens what? Make it a deep link to `/#quote` consistently. [R]
11. Arabic copy at 10–11 px labels. [M]
12. Content is hardcoded in the page, not CMS. [C]

### 2.3 `/team` (3,351 px · 6 images · 283 nodes)
1. Team photos are stock images — replace with real staff, otherwise it harms trust. [C]
2. 5 unlabeled inputs (Contact form). [M]
3. Heading skip (h1 → h3 for member names). [M]
4. Member cards lack `role`/credentials structure that can become `Person` JSON-LD. [R]
5. "Careers" content is in a separate home section; link from /team to open roles. [R]
6. Decorative outline text overflow (same as About). [M]
7. Title/OG identical to home (G1/G2).
8. No hover/tap affordance on cards on touch devices — confirm whether cards are interactive. [R]
9. Team data hardcoded, not CMS-editable. [C]
10. Mobile page is 6,797 px for 6 people — switch to 2-column grid. [M]
11. Image `alt` present (no missing alt) — good; make alt describe person + role. [M]
12. Tiny text under 12 px in role labels. [M]

### 2.4 `/founders` (4,084 px · 3 images · 276 nodes)
1. Background image `object-cover opacity-25 grayscale` reported as overflowing the viewport edge (clipped; verify parent has `overflow-hidden`). [M]
2. Heading skip h2 → h4. [M]
3. Founder portraits are stock/placeholder — real photos needed. [C]
4. Long biography blocks lack subheads/pull-quotes; page is 5.6k px on mobile. [M]
5. Reuse founder data (`site.founders`, `content.founders`) from one source; two sources exist. [C]
6. Title/OG identical (G1/G2).
7. No `Person` structured data. [R]
8. 20–21 text nodes <12 px (credential labels). [M]
9. No "download company profile" / contact CTA specific to founders. [R]
10. No CMS editing. [C]
11. Image sizes: confirm `sizes` attribute on `Image` (KB 154 transferred on desktop). [M]

### 2.5 `/projects` (4,146 px · 9 images · 374 nodes)
1. Filter chips overflow the viewport on mobile (3 buttons flagged right of 375 px) — wrap or make a scroller with a fade. [M]
2. Filters are not tabs/`aria-pressed`; selected state is visual only. [R]
3. Project list fetched client-side from `/api/content` after hydration (empty → fallback flash). [C]
4. No per-project URL (`/projects/[slug]`); modal content cannot be linked, indexed or shared. [C]
5. Modal: has `role=dialog`/Escape (good); check focus trap and return focus. [C]
6. Grid images are grayscale until hover — touch devices never see colour. [V]
7. Heading skip h2 → h4. [M]
8. Category labels 10–11 px. [M]
9. Admin can add projects but not edit/delete/reorder (see CMS §4). [C]
10. No pagination or "load more" (will not scale past ~20 cards). [R]
11. Stock images, not real work (G9).
12. Title/OG identical (G1/G2).

### 2.6 `/testimonials` (3,233 px · 1 image · 346 nodes)
1. Testimonials are hardcoded in `lib/content.ts` (no CMS, no moderation). [C]
2. No client photos/company logos; quotes look unverifiable. [R]
3. No `Review`/`AggregateRating` structured data. [R]
4. Page transferred 337 KB on desktop for 1 image — check what is large (fonts/Unsplash). [M]
5. Heading skip h2 → h4. [M]
6. 17–18 tiny text nodes (client voice labels). [M]
7. Star ratings: verify `aria-label` ("5 out of 5") rather than glyphs. [R]
8. Long page on mobile (5,057 px); use a carousel or "show more". [M]
9. Contact form duplicated at bottom; unlabeled fields (G4).
10. Title/OG identical (G1/G2).

### 2.7 `/track` (1,414 px · no images · 213 nodes)
1. No `noindex`: tracking lookup pages should not be indexed. [R]
2. Reference code input has no visible example/format hint in the empty state. [V]
3. Error state for unknown ID not announced (`aria-live`) — verify. [R]
4. Page is accessible by guessing short refs like `ION-7824` (sample data in repo); consider rate-limit + longer random IDs. [C]
5. Mobile: tiny text in "GENERAL CONTRACTING"/"LOCATION" labels. [M]
6. Uses only h4 headings (h1 then h4s) — structure. [M]
7. No loading skeleton while fetching. [R]
8. Photos in updates come from Unsplash (sample); real uploads served from `/uploads` on local disk (does not persist on Vercel). [C]
9. "Share/print" actions missing on the tracker view (exists on quote). [R]
10. No Arabic number formatting for dates/percent. [R]
11. Title/OG identical (G1/G2).

### 2.8 `/quote/[ref]` (1,293 px · no `<main>` landmark)
1. No `<main>` element [M].
2. Title is generic; add "Quote IONIC-xxxx" and `noindex`. [R]
3. Heading skip h1 → h3. [M]
4. Return/Print buttons 16–36 px high on desktop. [M]
5. Unknown ref (`IONIC-TEST`) shows what? Add explicit "not found" state and link back. [R]
6. Print stylesheet — verify background/white text prints readable. [R]
7. Quote is computed client-side from `finishingPackages` import, not from DB rates the admin edits — **prices can differ from the CMS** (`app/quote/[ref]/page.tsx` imports static `finishingPackages`). [C]
8. Tiny uppercase labels (23 nodes <12 px). [M]
9. No PDF export/WhatsApp share. [R]
10. Public lookup by reference reveals client data? confirm API returns only needed fields. [R]
11. Page loads 2.3 s DCL in dev (fetch before paint); show skeleton. [M]

### 2.9 `/simulate` (3D simulator)
1. **No `<h1>` and no `<main>` landmark [M].**
2. Title duplicated "… | Ionic Design House | Ionic Design House" [M].
3. Mobile (375 px): top bar clips — language toggle cut off at right edge; bottom toolbar overflows both edges [V][M].
4. 3 buttons without accessible names (icon-only toolbar) [M].
5. 13 targets under 44 px; the room selector row is 16 px high [M].
6. Side panel opened by a tiny "<" tab at mid-left — easy to miss on mobile [V].
7. Canvas renders blank in the embedded browser (no WebGL?) — confirm `WebGLBoundary` fallback is visible and explains why [V — verify].
8. 3D bundle (three.js, drei) ~246 KB first load in dev; lazy-load only on this route (already separate route; confirm dynamic import for panels). [M]
9. Touch controls: orbit/pan vs page scroll conflict (`touch-action`) — verify. [R]
10. No keyboard alternative or `aria-label` for canvas; add description. [R]
11. Save/share link relies on `/api/simulation/[id]` backed by local disk (not persistent on Vercel). [C]
12. BOQ modal prices: confirm they use the same rates as `/admin/packages`. [R]
13. `html lang` stays `en` while the page language toggle switches UI to Arabic (G3).

### 2.10 Shared header, footer, floating UI (every page)
1. Nav items 16 px high (G5). 2. Active link state only colour. 3. Menu open/close focus management; Escape does not close (verify). 4. Language toggle label "ع"/"EN" 9 px. 5. Footer attribution/backlink styling prominent — check it doesn't read as ad. 6. Footer social icons 36 px. 7. FloatingWhatsApp has no safe-area inset on iOS. 8. No skip-to-content link [R]. 9. Footer repeats Contact form on content pages. 10. Phone/WhatsApp should be `tel:` links with schema. 11. Footer has no legal pages (privacy, terms) while forms collect phone numbers — compliance gap. [R]

---

## 3. Admin pages (login + CMS shell)

### 3.1 `/admin/login`
1. **Default passwords are printed in the UI** as clickable "Quick role presets" that pre-fill the password [C][V]. Remove for production.
2. Default passwords and session secret hardcoded as fallbacks in `lib/admin-auth.ts` [C]. Fail closed if env vars are missing.
3. Page is not marked `noindex` (robots.txt disallows `/admin/`, but meta robots would be safer). [R]
4. 2 inputs unlabeled [M]. 5. No `<main>`/ landmark. [M] 6. "Show" toggle 24 px high. [M] 7. No rate limiting/lockout on login. [C] 8. 7-day session, no rotation/revocation. [C] 9. Preset chips truncate names on mobile ("Studio …", "Site Eng…") [V]. 10. Autocomplete attributes (`username`, `current-password`) missing — verify. 11. Error text not `role="alert"`. [R]

### 3.2 `/admin` dashboard
1. First paint 3.4 s (dev); show skeleton. [M] 2. KPI "Pipeline value 374.2M" mixes test leads with real ones — data is seeded test data (`Automated Audit Lead`). [C] 3. Contract rate 0 % — leads store is polluted. 4. Sidebar nav items 36 px high; fine on desktop, not collapsible on mobile — verify. 5. Charts/funnel lack text alternatives. 6. Only 17 tiny text nodes. 7. Admin title is the public site title (G1). 8. Overview shows "+4 new in last 7 d" — formats not localized. 9. Export backup works via API but has no restore UI. 10. No audit log of who changed what.

---

## 4. Content CMS review

**What exists:** `/admin/projects` (list + add), `/admin/before-after` (list + add), `/admin/packages` (edit min/max rate + months), image upload; data in `data/db/content.json`, served via `/api/content`.

**What is editable vs hardcoded**

| Content | Where it lives | CMS? |
|---|---|---|
| Projects | `content.json` | add only (no edit/delete/reorder; `updateDbProject` exists in lib but no route/UI) |
| Before/After | `content.json` | add only |
| Finishing package rates | `content.json` | edit rates only (not names/features) |
| Stats, Services, Testimonials, Founders, Team, Careers, Locations, Marquee brands, site phone/WhatsApp/address | `lib/content.ts`, `lib/site.ts`, components | **No** — requires a deploy |
| Leads, Tracker projects | `leads.json`, `projects_tracking.json` | yes |

**Findings**
1. **RBAC hole [C].** All `/api/admin/*` routes (projects, packages, before-after, upload, backup, analytics, leads, tracker) use `isAuthenticated()` — any valid session, including **sales_rep and site_engineer**, can call them directly. The UI hides links, the API does not enforce roles. `verifyRoleAuthorization` exists but is unused by routes. High priority.
2. **Persistence [C].** Writes go to `data/db/*.json` and `public/uploads/`; on Vercel the filesystem is read-only/ephemeral, so every CMS save or upload fails or disappears. Needs DB (Supabase/Postgres) + object storage (Vercel Blob/Supabase Storage).
3. **Race conditions [C].** Read-modify-write on whole JSON files without locking; two admins saving at once lose data. `projects` are addressed by array index, so concurrent insert at index 0 (`unshift`) changes which item an index points to.
4. **No edit/delete/reorder/draft/publish** for projects and showcases; no slug/ID on projects; no preview. [C]
5. **Validation [C].** `POST /api/admin/projects` only checks titles and image; category, area, year, URLs not validated; body is trusted as `Project` (mass-assignment of any field). Package PATCH converts with `Number()` without bounds (negative or NaN rates; min > max accepted).
6. **Upload [C].** MIME is trusted from the client (`file.type`), no magic-byte check, no image resizing/optimisation, filenames not tied to the user; 23 test PNGs already committed under `public/uploads/`.
7. **Form UX [C][V].** Project form builds Arabic category from a 3-value ternary (`residential/commercial/office`) — other sectors (hospitality, F&B, retail, administration) get an **English-only** category label with no Arabic. Success/error feedback is missing on failed POST (silent `console.error`).
8. **Public API cache [C].** `/api/content` sets `s-maxage=60`; admin changes take up to a minute to show, and front-end components fetch client-side (see Home #3). Use `revalidateTag`/ISR and server fetch.
9. **Packages vs Quote/Estimator mismatch [C].** `/quote/[ref]` and server quote code use static `finishingPackages`; CostEstimator uses DB rates. Rate edits in admin can produce different prices in different places.
10. **Bilingual integrity.** Nothing enforces both `ar` and `en` for services/testimonials/etc. because they are not in the CMS; for projects the form requires both titles but not descriptions (falls back to the title).
11. **No audit trail, no backup restore UI, no media library, no SEO fields (slug, alt text, meta).**
12. **Seed/test data in repo/runtime [C].** `leads.json` (gitignored) contains "Automated Audit Lead"/"Fault Tolerant Lead"; analytics are skewed.

**Suggested CMS roadmap:** (a) enforce roles in every route; (b) move to Postgres + blob storage; (c) generic `content` collection with slug/status/order; (d) CRUD for projects, showcases, testimonials, team, services, stats, site settings; (e) server-side data fetching with tag revalidation; (f) zod validation on every payload; (g) per-field AR/EN completeness check before publish.

---

## 5. Suggested priority order
1. Security: remove login presets + hardcoded secrets, enforce roles in API, upgrade Next.
2. Persistence (DB + storage) — blocks real production use of CMS/leads/tracker/uploads.
3. SEO foundation: server `metadata` per page, canonical/OG, JSON-LD, SSR locale, `/projects/[slug]`.
4. Accessibility: label binding, target sizes, h-levels, landmarks, simulator names.
5. Mobile polish: simulator toolbar, filter chips, menu behaviour, page length.
6. CMS completeness (edit/delete + hardcoded content moved into CMS).
7. Replace stock photography; fix `ionicstudio.eg` link; test-data cleanup; README.
