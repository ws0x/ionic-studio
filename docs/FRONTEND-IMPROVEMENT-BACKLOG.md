# Ionic Design House frontend audit and 38-item backlog

30 November 2026. Scope covers the current Next.js website. The earlier frontend audit covers removed routes and a different content system. This audit uses the current local build, fresh in-app browser captures, DOM observations and source review.

## Page and journey review

| Step | Surface | Finding and current health |
| --- | --- | --- |
| 1 | Home | The mobile hero had a faint subtitle, a scroll ornament beside the calls to action, and an immediate video source. The revised hero keeps the two actions readable and starts with a still. Services, portfolio, team, reviews, quote and contact remain reachable. |
| 2 | Projects | The first capture showed the filters and project section fading in. Location and area were hover-only. The revised screen has visible filters, a declared selection, color imagery and visible project details. Cards remain previews. |
| 3 | Founders | The first capture showed a black background and a blank area before the portraits appeared. The revised page shows a still and visible cards, with video available on demand on mobile. One portrait source still needs editorial confirmation. |
| 4 | Testimonials | The initial screen looked empty below the introduction while cards revealed. Cards now remain visible, signatures have stronger contrast, and ratings have readable names in both languages. Attribution and the project-count claim need evidence. |
| 5 | Quote and contact | Controls already had associated labels. Empty submission now announces an error and moves focus to the first missing field. The form explains the WhatsApp step. Browser verification stopped at local validation. |
| 6 | Admin sign-in | Reviewed the signed-out screen. The username now starts empty. Authentication itself was outside the interaction check. |
| 7 | Admin overview and leads | Overview sent the signed-out visitor to sign-in. Leads originally presented a loading/empty CRM shell. Leads now handles a 401 with a sign-in redirect and gives fetch errors their own state. Authenticated records and actions remain unverified. |
| 8 | Missing page and error handling | A missing URL displayed recovery links. The runtime error boundary has a retry control in source. Its error state was not induced. |

English public routes were measured at browser viewport presets 375, 768 and 1440 CSS px before edits. Effective content widths were 360, 753 and 1425 px because of scrollbars. All four had equal document and viewport widths. Mobile English and Arabic were rechecked after the first change pass with no document overflow and zero unlabeled form fields in the DOM. Browser captures covered each public entry screen and admin sign-in. These checks do not establish accessibility compliance, behavior on physical devices, or production performance.

## Execution backlog

**Applied** means source changed locally. **Checked** means the stated existing behavior was observed. **Open** means further work remains. Each item describes the acceptance condition.

| # | Priority | Area | Status and acceptance |
|---|---|---|---|
| 1 | P0 | Route inventory | Checked. Current public marketing routes are home, projects, founders and testimonials. Include sign-in, private surfaces and missing-page recovery in QA. |
| 2 | P0 | Responsive baseline | Checked. All four public pages fit the initial phone, tablet and desktop widths. |
| 3 | P0 | RTL baseline | Checked. All four public pages rendered Arabic headings and RTL without document overflow at the mobile preset after hydration. |
| 4 | P0 | Hidden mobile links | Applied. The closed mobile menu is hidden from pointer and keyboard navigation. |
| 5 | P0 | Menu keyboard behavior | Applied. Escape closes the menu and returns focus to its trigger. |
| 6 | P1 | Menu viewport fit | Applied. The panel scrolls within the viewport and closes at the desktop breakpoint. |
| 7 | P1 | Menu semantics | Applied. Trigger announces state and destination, and the active route is indicated. |
| 8 | P1 | Language switch | Applied. Target language is named and the menu closes on language change. |
| 9 | P1 | Touch targets | Applied. Language, menu, filter, founder disclosure and footer social controls use at least 44 px in their main tap dimension. |
| 10 | P0 | Content visibility | Applied. Scroll reveals keep content visible before hydration and observer callbacks. |
| 11 | P1 | Continuous motion | Applied. The repeated animated service strip is a single wrapping list. |
| 12 | P1 | Focus and anchors | Applied. Shared focus outline and sticky-header anchor offset. |
| 13 | P1 | Hero mobile composition | Applied. Stable small viewport height, centered actions, and desktop-only scroll ornament. |
| 14 | P1 | Color and contrast | Applied. Darker secondary text on light sections and a stronger text overlay on both hero types. Full contrast audit remains open. |
| 15 | P1 | Typography | Applied. English display and Arabic fonts reference the Next font variables at the element where they are in scope. |
| 16 | P0 | Video request | Applied. Both films wait for Play at every viewport width, avoiding a competing background headline on desktop and a default large media request on phones. |
| 17 | P1 | Video fallback | Applied. A responsive still remains behind the film. The film starts muted when visitors request playback. |
| 18 | P1 | Media controls | Applied. Play and sound controls have localized names and sound has a stable pressed state. |
| 19 | P1 | Responsive hero images | Applied. Image sizes and an eager request for the hero still. |
| 20 | P1 | Responsive portfolio media | Applied. Reserved card aspect ratios and responsive images for supported sources. |
| 21 | P1 | Portfolio touch usability | Applied. Color, location and area are visible without hovering. |
| 22 | P1 | Project filter feedback | Applied. Pressed state, live result count, and empty category message. Selecting Office returned two results in the browser. |
| 23 | P1 | Supporting images | Applied. Responsive portrait, About and Contact images. Decorative imagery avoids implying that stock images are verified company assets. |
| 24 | P2 | Founders layout | Applied. Three-column teaser layout on wide screens, shorter mobile crops and no empty quotation boxes. |
| 25 | P1 | Testimonials accessibility | Applied. Localized accessible rating, clearer role text and visible cards. |
| 26 | P0 | Quote validation | Applied. Empty submission focuses the first missing field and provides an announced error. |
| 27 | P1 | Form usability | Applied. Visible select affordance, larger input text, phone keyboard and clear WhatsApp handoff. |
| 28 | P1 | Floating chat | Applied. Hidden shortcut is removed from tab order and bottom spacing accounts for the safe area. |
| 29 | P1 | Admin sign-in and mobile shell | Applied. Empty username, named admin menu with expanded state, and a shrinkable main pane for tables. |
| 30 | P0 | Leads loading and failure | Applied. Signed-out API response redirects to sign-in. Fetch failure has a distinct retry state and search has an explicit label. |
| 31 | P1 | Recovery routes | Verified locally. Four localized missing URLs returned 404. The recovery regression test covered reconnecting and retry. A cold offline visit still depends on the browser. |
| 32 | P1 | Arabic page URLs | Applied locally. English paths remain stable. Arabic URLs use `/ar`, with server-rendered language and direction, crawlable navigation, canonicals and reciprocal alternates. |
| 33 | P1 | Information architecture | Partial. Six service guides in both languages cover when to choose a service and what to prepare. Individual project case studies require verified scope, outcomes and permitted images. |
| 34 | P1 | Authentic photography | Partial. Portfolio stock images are labeled illustrative. The stock founder portrait is withheld. Actual project imagery, its publication permission and an approved replacement portrait remain open. |
| 35 | P1 | Trust and conversion | Open. Testimonial permissions, project and satisfaction figures, and qualified lead outcomes require source records. |
| 36 | P1 | Performance budgets | Partial. Lighthouse mobile lab baselines exist for the live alias and local homepage. The route check enforces HTML, script and font preload budgets and no default video markup. Live candidate field data remains open. |
| 37 | P1 | Cross-browser accessibility | Partial. All 20 localized pages fit the 320 px and 1440 px browser presets. Keyboard filtering worked. Remaining checks include assistive technologies, text zoom and Safari on iOS. |
| 38 | P1 | Release verification | Partial. Built a local production candidate and verified all sitemap pages, four missing routes, the share image and synthetic admin sign-in, dashboard, leads and sign-out. Live promotion and verification remain open. |

## Performance evidence

Before the changes the mobile DOM had a video source on home and founders, and respectively 12, 9, 3 and 1 raw images without responsive candidates on home, projects, founders and testimonials. The two configured local video files are about 8.33 MB combined on disk. This figure is asset size, not observed network transfer. The revised mobile entry avoids both automatic video sources and uses responsive images for the default public assets. Production transfer, decode time, Core Web Vitals and any conversion effect still require measurement.

### Mobile Lighthouse baseline

| Homepage build | Performance | Accessibility | LCP | CLS | Total blocking time | Total bytes |
|---|---:|---:|---:|---:|---:|---:|
| Live Vercel alias | 78 | 93 | 1.1 s | 0 | 610 ms | 803 KiB |
| Local candidate before contrast follow-up | 95 | 97 | 1.0 s | 0 | 220 ms | 527 KiB |
| Local candidate after contrast follow-up | 90 | 100 | 0.9 s | 0 | 390 ms | 459 KiB |

Single Lighthouse 13.6.0 runs in Chrome Headless Shell, using the default mobile lab profile. These are separate builds running on separate hosts. Total blocking time is a lab metric. Field INP requires real visitor data. Use the 75th percentile targets in the [Web Vitals guidance](https://web.dev/articles/vitals) after release.

The same lab profile covered the four main English pages, Arabic home, and the Arabic interior design guide. Automated accessibility scored 100 on these six pages after the contrast repairs. The Arabic homepage and guide measured 1.0 s and 0.8 s LCP respectively. After raising hero image priority and lowering portfolio image priority, Projects measured 4.1 s LCP, 670 ms total blocking time, and 616 KiB transfer. Founders measured 3.4 s LCP and 413 KiB, and Testimonials measured 3.5 s and 407 KiB. Projects remains the largest opportunity. Its measured transfer included about 269 KiB of imagery and 193 KiB of scripts, and its main thread spent substantial time in layout and script evaluation. Recheck multiple cold mobile runs on the deployed candidate before attributing changes to image priority.

Run `node scripts/check-frontend-candidate.mjs https://candidate-host.example` against the candidate to verify all sitemap routes and collect gzip estimates and preloaded font bytes. The budgets allow 26 KiB HTML, 225 KiB first-response JavaScript, and 120 KiB preloaded fonts per page. The script also checks language, direction, canonicals, alternates, default video markup, the share image, and missing-route responses.

The isolated full test suite passed 44 tests across 10 files, including the reconnect and retry check. The browser confirmed that activating the skip link places focus on the main landmark, the mobile menu closes with Escape, the language link keeps the equivalent page, and the localized service guide has one H1 followed by its two H2s. Initial field-data lookup for the alias returned HTTP 429, so no field result is available.

### Portfolio rendering follow-up

Removed the per-card reveal animation and made offscreen project cards eligible for deferred rendering. Removed the decorative grain layer on interior-page heroes. All eight projects remain in the page. English keyboard filtering showed two office cards and returned to eight after clearing the filter. The Arabic page confirmed eight card headings and no horizontal overflow at the 320 px preset.

| Mobile lab run | Transferred | LCP | Total blocking time | CLS | Automated accessibility |
|---|---:|---:|---:|---:|---:|
| English Projects before rendering follow-up | 616 KiB | 4.1 s | 670 ms | 0 | 100 |
| English Projects after rendering follow-up | 487 KiB | 3.8 s | 280 ms | 0 | 100 |
| Arabic Projects after rendering follow-up | 521 KiB | 3.8 s | 50 ms | 0 | 100 |

Each row is one Lighthouse run. The smaller transfer is useful evidence, and the 3.8 s lab LCP leaves room for further work. The candidate build, lint, eight focused regression tests, and 20-page release check passed. The release check now compares alternates in both HTML and sitemap XML and verifies the robots sitemap declaration, asset crawler access, and sign-in noindex header.

## Evidence needed for the remaining content and release items

| Item | Required input and acceptance |
|---|---|
| 33–34 | Match actual project photos to verified project names and approved public locations. Record scope, decisions and outcome per case, and confirm publishing permission. Obtain an approved Sherif portrait and confirm the two local portrait identifications. |
| 35 | Confirm permission, attribution and wording for each of the six testimonials. Supply the period and counting rules for project totals, experience, headcount and satisfaction. Compare the two inquiry paths using qualified-lead outcomes, with source attribution and without collecting message text in analytics. |
| 37 | Complete VoiceOver, TalkBack and iOS Safari checks on appropriate devices. Verify reading order, focus and touch behavior at enlarged text sizes. Use the [WCAG reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). |
| 38 | The intended domain still returns NXDOMAIN. Confirm domain ownership and DNS, then verify the release on the intended hostname, including TLS, redirects, alternating language URLs, sitemap, images and signed-in workflows. Local verification uses an isolated copy of the app runtime with its own synthetic credentials and storage. |

For each of the eight existing project records, collect the approved public name and location, project type, Ionic’s actual scope, a constraint and how it was resolved, completion or outcome evidence, and at least one permissioned image with credit and localized alt text. Record who approved publication and when. Start with the strongest documented project rather than publishing every teaser as a case study.

Measure direct WhatsApp clicks and quote-to-WhatsApp handoffs as two separate intent events. Compare those with qualified inquiries recorded by the business. Configure the approved analytics property and consent handling before collecting events. A click alone cannot confirm that a message or qualified inquiry was received.
