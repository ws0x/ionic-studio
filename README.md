# Ionic Design House — website

Bilingual (Arabic / English) marketing site for Ionic Design House, built with Next.js 16 (App Router).

## Content management — Keystatic only

All editable website content is managed through **Keystatic** at `/admin/content` in the main site.
Content is stored in this repository and edited in GitHub mode.

| What | Where it lives | Edited in Keystatic as |
|---|---|---|
| Project gallery images, captions, alt text and filters | `content/gallery/*.json` | Project gallery |
| Projects (portfolio) | `content/projects/*.json` | Projects |
| Founders (photos, bios) | `content/founders/*.json` | Founders |
| Testimonials | `content/testimonials/*.json` | Testimonials |
| Landing hero video / Founders page video | `content/site-media.json` | Site media (videos) |
| Uploaded images / videos | `public/images/**`, `public/videos/**` | (uploaded through the editor) |

The website reads these files at build time through `lib/cms.ts`. There is no legacy content CMS or
content database. Editing flow: Keystatic commits to a branch `ionic-content/*` in
`ws0x/ionic-studio` → pull request → merge → Vercel redeploys the site.

### Running the content studio locally

```powershell
npm run dev              # then open http://localhost:3007/admin/content
```

Production setup in the main Vercel project needs the variables listed in
`editor/.env.example`: GitHub App credentials (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
`KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`) and the Basic-Auth gate
(`EDITOR_BASIC_AUTH_USER`, `EDITOR_BASIC_AUTH_PASSWORD`, `EDITOR_ALLOWED_ORIGINS`). The editor refuses to
serve in production until GitHub credentials and the gate are configured. `/admin/content` and its API
return 503 until then.

### Videos

Upload an MP4/WebM (≈ 1080p, H.264, < 15 MB, muted loop works best) in **Site media (videos)**:

* **Landing page hero video** — full-bleed autoplaying film behind the hero (with pause / sound controls).
* **Founders page video** — same treatment behind the Founders page header.

Add a poster image too: it is shown while the video loads and to visitors with reduced-motion / data-saver.
If no video is set the pages fall back to the still image.

## Operations console (not a CMS)

`/admin` and `/admin/leads` are staff-only views for **leads** (CRM), protected by role-based
sessions. Set `ADMIN_PASSWORD`, `SALES_PASSWORD` and `ADMIN_SESSION_SECRET` in production.

## Scripts

```powershell
npm run dev      # site on http://localhost:3007
npm run lint
npm test
npm run build
npm run check    # lint + test + build
```
