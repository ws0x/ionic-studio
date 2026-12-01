# Ionic Design House — Handoff (as of 2026-11-30)

Read `AGENTS.md` first: this is **Next.js 16.2.x** (breaking changes vs. older Next). Docs live in
`node_modules/next/dist/docs/`. Metadata only works in Server Components; `middleware` is now `proxy`;
`error.tsx` receives `unstable_retry`.

## 1. What the project is
Bilingual (AR/EN, RTL-aware) marketing site for **Ionic Design House** (Egyptian architecture / finishing /
contracting studio). Dev: `npm run dev` → http://localhost:3007. Checks: `npm run lint`, `npm test`, `npm run build`
(all green at time of writing: 0 lint issues, 93 tests, 26 routes build).

## 2. Content = Keystatic only (done)
Architecture mirrors makkacorp.com / automation.makkacorp.com:

* `editor/` — separate Next 16 app with Keystatic (`editor/keystatic.config.ts`), **GitHub storage**
  (`ws0x/ionic-studio`, branches `ionic-content/*`), Basic-Auth + origin gate in `editor/proxy.ts`
  (fails closed in production). Intended as its own Vercel project with root dir `editor/`.
* `content/**.json` — the data (committed). Collections: `projects`, `before-after`, `founders`, `testimonials`,
  `packages` (EGP/m² rates), `services`; singletons: `stats`, `site-media` (hero + founders videos).
* `lib/cms.ts` — server-side loaders (`getProjects()`, `getPackages()`, `getFounders()`, `getSiteMedia()`, …).
  Server pages (`app/page.tsx`, `app/projects/page.tsx`, `app/founders/page.tsx`, `app/testimonials/page.tsx`,
  `app/quote/[ref]/page.tsx`) load content and pass it as props to client components
  (`HomeClient`, `ProjectsClient`, `FoundersClient`, `TestimonialsClient`, `QuoteClient`).
* Uploads: `public/images/**`, `public/videos/**` (written by the editor).
* Every JSON file was validated against the Keystatic schema with `@keystatic/core/reader`.
* Image fields: each has an upload field plus an `external…` URL fallback (the seed data uses Unsplash URLs).
* **Removed (old CMS):** admin pages/APIs for projects, packages, before-after; `/api/content`;
  `data/db/content.json` and the content functions in `lib/db`; hardcoded content arrays in `lib/content.ts`
  (types + filters/options/locations remain there); related tests.

Not verified: the Keystatic editor UI against real GitHub storage (needs the GitHub App + env vars, see
`editor/.env.example`). Local mode could not be used because Keystatic derives its file tree from `git ls-files`
relative to the editor's cwd (`editor/`), not the repo root.

## 3. Videos
`components/BackgroundVideo.tsx` (autoplay/muted/loop, pause + sound buttons, poster, honours reduced-motion
and data-saver). Used by `Hero` (landing) and `PageHero` (founders page).
**Both slots are empty** — the Instagram reels could not be downloaded. Someone must upload MP4s + posters in
Keystatic → "Site media (videos)". Fallback = still image. The player was verified with a temporary sample clip.

## 4. Founders
Three founders in `content/founders/`: Sherif El-Maghalawy (existing Unsplash photo), Mohamed Ashraf
(`public/images/founders/mohamed-ashraf.png`), Mahmoud El-Najjar (`…/mahmoud-el-najjar.png`).
Photo→name mapping follows the order the user listed them (first image = Mohamed, second = Mahmoud) —
**ask the user to confirm**. Mahmoud's bio/title are placeholders (no real info was provided); empty
bio2/quote/credentials are hidden by the page.

## 5. Logo
Placeholder "I" badges were replaced by `components/Logo.tsx` using `public/brand/ionic-wordmark.png`
(also used in footer, admin sidebar, quote sheet, and the OG image `app/opengraph-image.tsx`).
**Quality caveat:** the only asset obtainable was the Instagram profile photo (150×150 px,
`public/brand/ionic-logo-source.jpg`), upscaled/keyed to transparent → slightly soft. Calling Instagram's
private API for a larger version was refused, so it was not done. **Ask the user for the original SVG/PNG**
and overwrite `public/brand/ionic-wordmark.png` (or change the `src` in `Logo.tsx`). The favicon
(`public/favicon.svg`, `app/favicon.ico`) is still the old placeholder.

## 6. Earlier work this session (all done)
* Simulator (3D) removed entirely; `three` kept only for `components/viewer/PanoramaViewer.tsx`.
* SEO: per-route metadata via `lib/seo.ts` + route `layout.tsx` files, canonical/OG, JSON-LD from `lib/site.ts`,
  sitemap, `not-found`/`error` pages, `noindex` for `/track`, `/quote/*`, `/admin/*`, security headers.
* A11y/UX: labels bound to inputs, skip link, `<main id="main">`, 44px targets in nav, Escape closes mobile
  menu, keyboard-operable project cards, text ≥12px, contrast fixes, `/privacy` page.
* Security: `lib/admin-guard.ts` role enforcement on admin APIs; no hardcoded prod passwords/secrets
  (set `ADMIN_PASSWORD`, `ENGINEER_PASSWORD`, `SALES_PASSWORD`, `ADMIN_SESSION_SECRET`); login presets removed.

## 7. Still not CMS-managed / known gaps
* Client locations (`primeLocations`), team leaders (`app/team/page.tsx`), careers, contact info (`lib/site.ts`),
  i18n strings (`lib/i18n.tsx`) are still in code.
* `/admin` is **not** a CMS any more: it is the staff console for **leads** and the **client project tracker**
  (JSON files in `data/db/`, uploads to `public/uploads/` — neither persists on Vercel; needs a real DB/storage).
  `/track` looks projects up by reference **or phone number** (privacy risk).
* All imagery is Unsplash stock; portfolio/team photos are not real work.
* `/quote/[ref]` shows a Commercial Registration / Tax ID that could not be verified.
* `npm audit` reports advisories (upgrade Next/sharp). A few older tests have `tsc` typing warnings
  (`NextRequest`) but run fine.
* Dev quirk: right after deleting `.next`, Turbopack's first Google-font compile may 500
  ("next/font/google queries have exactly one entry") — restart the dev server.
* Phone numbers: `lib/site.ts` is the source of truth; double-check with the client.
* Open items from `docs/FRONTEND-AUDIT.md` (per-page audit): heading-level skips, image alt quality, SSR locale (`/ar` route).

## 8. Suggested next steps
1. Get real assets from the client: logo (SVG), the two reels (MP4), real photos, Mahmoud's bio, favicon.
2. Create the GitHub App + Vercel project for `editor/`, set env vars, test an edit → PR → deploy cycle.
3. Move remaining hardcoded content (locations, team, careers, site settings) into Keystatic.
4. Replace JSON-file storage of leads/tracker with a database + object storage.
5. Finish the SEO/a11y items still open in `docs/FRONTEND-AUDIT.md`.


---
## UPDATE — later in the session (supersedes conflicting statements above)
* **UI restored to the original (HEAD 1c75e16 = live ionicstudiohouse.vercel.app) layout.** Earlier visual tweaks
  (hero buttons/stat bar, text sizes, colours, grayscale-on-mobile, nav sizes, privacy link) were reverted by
  re-checking-out the original components and re-applying only functional changes (CMS props, video slot,
  real logo, invisible a11y: labels, aria, Escape/inert, keyboard overlay on project cards). The ionicstudiohouse.vercel.app
  site itself could not be opened by the browser tool (permission denied), so "live" was assumed to equal HEAD.
* **Removed completely:** Careers (section, form, nav), Track Project (`/track`, `/api/track`, tracker admin page/API,
  `lib/notifications.ts`, tracker data/types in `lib/db`, tracker tests), `/team` page, `/privacy` page,
  the 3D "simulate" links, admin upload API/uploader, and the `site_engineer` role/`ENGINEER_PASSWORD`.
  Nav/footer now: Home, About, Projects, **Founders**, Contact. `/about` links to `/founders`.
* `/admin` now = leads CRM only (roles: super_admin/admin, sales_rep).
* **Videos wired:** hero → `public/videos/From planning to building _ great projects start with a strong team.✨#Ionic #TeamWork #StrongTea.mp4`;
  founders page → `public/videos/behind IONIC stands a group of experienced mindsowners ….mp4` (the second reel the user
  placed there). Both are in `content/site-media.json` and editable in Keystatic. `lib/cms.ts` URL-encodes the file names
  (spaces, `#`, emoji). Both clips are portrait 720×1280, so `object-cover` crops them on desktop.
* Verified in the browser: old layout, hero video plays behind it, nav shows Founders only, 3 founders render.
  Checks: lint clean; tests/build were green after these changes (see final run).


---
## UPDATE 2 — the ACTUAL live UI is restored (supersedes "UI restored" above)
* **Correction:** the production deployment on Vercel (project `ionic-studio`, ionicstudiohouse.vercel.app) is built from
  commit **844b287** ("bigger logo, Simulate nav tab, favicon ICO fix") — NOT from HEAD 1c75e16. HEAD/earlier commits
  (e7ba7fa, 82d14a7, 1c75e16) were a later dark/square "reference-egypt" redesign. The previous attempt restored the wrong design.
* **Now restored from 844b287:** `app/globals.css`, `lib/i18n.tsx`, and components Nav, Hero, Marquee, Stats, Services, Portfolio,
  About, FoundersTeaser, Testimonials, Quote, Contact, Footer, FloatingWhatsApp, PageHero, Reveal, SectionHeading; pages `/`,
  `/projects`, `/founders`, `/testimonials` (light "paper" theme, pill/circular controls, original fonts/spacing).
  Home = Hero, Marquee, Stats, Services, Portfolio, About, FoundersTeaser, Testimonials, Quote, Contact.
* **Content = the live site's content**, migrated into Keystatic (`content/`): 8 projects, 6 services, 4 stats, 6 testimonials,
  founders (3). The later-redesign content (Valu/PAUL projects, packages, before/after) is preserved only in git history.
* **Deleted (not part of the live design):** `/about`, `/quote/[ref]`, BeforeAfter, ClientLocations, CostEstimator,
  ProjectModal, VideoModal, PanoramaViewer (+ `three` dep), Keystatic collections for packages & before/after.
  Still present but now unused by the UI: `/api/quote` + `/admin` leads CRM (the restored Quote form is WhatsApp-based, as live).
* **Kept on top of the original UI:** Keystatic content, real logo (`components/Logo.tsx`), hero + founders videos
  (`BackgroundVideo`), 3 founders, Nav = Home / Projects / Founders / Testimonials / Contact (no Team, Careers, Track, Simulate).
* **Founders page redesigned compact:** 3-column card grid (portrait, name, title, bio; "Read more" reveals 2nd paragraph and
  credentials) instead of 3 full-width alternating rows (~2.8k px page height incl. footer).
* Checks: lint 0 errors (9 pre-existing `<img>` warnings from the original code), 43 tests, build OK.


---
## UPDATE 3 (latest)
* Branch `codex/keystatic-admin-deploy` is the working/production source (master is stale at 1c75e16). Production deploy of an earlier
  commit was done through the Vercel API (create_deployment, target production) because promote returned 422; production domains:
  ionicdesignhouse.com, www.ionicdesignhouse.com, ionicdesignhouse.vercel.app.
* Typography = ORIGINAL live behaviour again: `app/globals.css` uses plain `@theme` (not `@theme inline`) and the original
  `var(--font-display/--font-body/--font-arabic)` locale rules, so headings/body render with the original (system-sans) look.
  Do not "fix" this back to `@theme inline` (that switches to Cormorant/DM Sans).
* Founders: Sherif El-Maghalawy (portrait `public/images/founders/sherif-el-maghalawy.jpg`, 4:5 crop of the supplied photo), Mohamed Ashraf, **Amr Zayed**
  (was Mahmoud El-Najjar; file/slug/image renamed to amr-zayed). Home teaser shows only portrait/title/name (no bio, no quote).
* Phones: WhatsApp-only **+20 10 60483860** (`site.whatsapp`, `site.whatsappDisplay`), calls **+20 11 19988770** (`site.phone1`, `phone1Tel`).
  `phone2` removed; used by Contact, Footer, JSON-LD, FloatingWhatsApp, all `waLink()` CTAs.
* Home page no longer has the consultation form (`<Quote/>` removed from `HomeClient`); service-page CTA now points to `#contact`.
  The form remains on Projects/Founders/Testimonials pages.
* FloatingWhatsApp redesigned: WhatsApp-green button, soft halo (`wa-halo` keyframes in globals.css), label pill on tablet/desktop only.
* Mobile audit (320/375, EN + AR): no horizontal overflow anywhere; fixed collapsed contact buttons (`flex-1` in a column flex), 44px tap
  targets in footer/nav/admin login/social icons, 10px badges -> 11px, hero video controls moved so they never sit under the WhatsApp button,
  shorter founder portraits on phones.


---
## UPDATE 4 (latest)
* **master is now merged with codex/keystatic-admin-deploy** (fast-forward) and pushed; keep working on either, they are identical at this commit.
* Titles: all three founders are just **Co-Founder** (content/founders/*.json, JSON-LD). Mohamed's credential and the stats/About badge now say **7** years
  (Sherif's "15+ Years Experience" credential/bio was NOT changed - flag to client, it contradicts "7").
* Address everywhere = **New Damietta, Egypt / دمياط الجديدة ، مصر** (`lib/site.ts`, JSON-LD). `secondaryAddress` removed.
* Service cards on the home page no longer show the "…guide" link (the /services/[slug] pages still exist and are in the sitemap).
* Footer contact rows use icons (phone, WhatsApp, mail, pin) instead of text labels; Contact section WhatsApp row uses the WhatsApp glyph
  (`components/Icons.tsx`). The Contact side-panel shows the real logo instead of the "I" badge.
* **Title Case**: `lib/title-case.ts` is applied in `t()`/`tx()` (English), in `lib/cms.ts` (`bi()` for CMS strings) and around English literals
  in components. Only SHORT phrases (<= 9 words, no trailing period) are converted; paragraphs/sentences stay as written. Connector words
  (a, an, the, and, of, in, on, to, by ...) stay lower-case.
* **Logo quality**: `public/brand/ionic-wordmark.png` / `ionic-logo.png` were rebuilt (16x upscale + smoothstep edge reconstruction) from the 150px
  Instagram avatar; still limited by the source. Replace with the original SVG/PNG when available (`components/Logo.tsx` uses quality 100).
* **Favicons** (`app/favicon.ico`, `public/icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.svg`) are the IONIC wordmark on a black
  rounded square; wired in `app/SiteDocument.tsx`, `app/(studio)/layout.tsx`, and `editor/app/favicon.ico`.
* Hero: content is vertically centred (`items-center`). Nav glass is now 96% opaque (text no longer bleeds through). About inset image no longer clipped on lg.
* Audit (375px + 320px, EN + AR; desktop 1100px): no overflow, no <40px tap targets, no <11px text on all public pages.
