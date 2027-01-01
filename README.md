# FunQuiz

A static, English-language quiz library with ten browser-only personality quizzes.

Production domain: **https://www.funquiz.lol**

The site is live. The library expansion, contact-form trigger, and production hardening are in this repository. The remaining launch follow-ups are listed below.

## Quiz library

| Route | Quiz | Results | Main cross-test |
|---|---|---:|---|
| `/` | Seven Deadly Sins Test | 7 | Seven Heavenly Virtues Test |
| `/quizzes/7-heavenly-virtues-test/` | Seven Heavenly Virtues Test | 7 | Seven Deadly Sins Test |
| `/quizzes/love-language-test/` | Love Language Test | 5 | Attachment Style Quiz |
| `/quizzes/attachment-style-quiz/` | Attachment Style Quiz | 4 | Love Language Test |
| `/quizzes/green-flag-quiz/` | Green Flag Quiz | 7 | Attachment Style Quiz |
| `/quizzes/group-chat-role/` | What Role Are You in the Group Chat? | 7 | Core Aesthetic Personality Quiz |
| `/quizzes/core-aesthetic-personality-quiz/` | Core Aesthetic Personality Quiz | 7 | Group Chat Role |
| `/quizzes/fourth-wing-dragon-quiz/` | Fourth Wing Dragon Quiz (unofficial fan test) | 7 | Group Chat Role |
| `/quizzes/which-historical-figure-are-you/` | Which Historical Figure Are You? | 7 | US President Quiz |
| `/quizzes/us-president-quiz/` | US President Quiz | 7 | Which Historical Figure Are You? |

`/quizzes/` is the quiz library. `/about/`, `/contact/`, `/privacy/`, `/terms/`, and the 404 page are the trust and recovery pages.

Every quiz has its own question bank, scoring, tie-break, result copy, FAQs, and share cards. The result count is variable: 4, 5, or 7. A result can point to a fixed partner on another quiz; the partner is not calculated from the answers. The library does not use official characters, logos, or art. The Fourth Wing page is an unofficial fan test with original dragon archetypes.

## User-facing features

- 14 questions per quiz, four options per question, no timer.
- Quiz card: full-row option labels with 44px+ tap targets, an explicit Continue button that stays disabled until an answer is selected, Undo after advancing, and a bottom bar with Back left and the privacy note right.
- Mobile hero order on the home and quiz-detail pages: H1, the "14 questions · about 2 minutes" meta line, one Start the test button, the cover illustration, a secondary text link, and the trust line. On the five GSC-zero quiz pages, a 40–60 word summary sits between the meta line and Start. The library page keeps its own compressed hero.
- Hash result URLs such as `/#result-wrath` and `/quizzes/us-president-quiz/#result-lincoln`.
- Five GSC-zero quiz pages (attachment-style, group-chat-role, historical-figure, love-language, us-president) have query-aligned H1/first-paragraph copy and a visible 40–60 word server-rendered hero summary. The summary is intentionally not part of the FAQ schema.
- Mobile result pages (≤767px) have a fixed share bar: native share when available, copy link, and download the 1:1 card. Without native share it falls back to the two remaining actions. The copied/native URL carries the result hash, the result card and page reserve bottom clearance, and a small status pill confirms the action.
- Local resume, saved result, Retake and Start over with confirmation, a Privacy-page saved-data delete, and a no-JavaScript fallback.
- Local 1:1 and 9:16 result cards, native share with copy fallback, copy link/caption, X, and Pinterest. Own results lead with Share result; shared results lead with Take the test.
- Every quiz result has its own local Western-comic illustration. The result page and both share cards use it, with original fictional characters for the eight character quizzes and symbolic still lifes for the historical and US-president results.
- Visible breadcrumbs on quiz, library, About, Contact, Privacy, and Terms pages.
- Internal related-quiz cards, a full quiz library, and category-based discovery.
- A clear AI-assisted-art disclosure, plus disclaimers for attachment, love-language, political, and fan content.

## SEO and site structure

- `/` remains the Seven Deadly Sins flagship page; `/quizzes/` is the directory.
- Each quiz page has a unique title, description, H1, canonical, and page-specific OG image.
- Schema: WebSite + FAQPage on the home; BreadcrumbList + FAQPage on quiz pages; BreadcrumbList + ItemList + FAQPage on the library; BreadcrumbList on inner legal pages.
- The home links to the other nine quizzes and the full library. The header and footer link to the library and the core relationships quizzes.
- `robots.txt` declares only `https://www.funquiz.lol/sitemap/sitemap.xml`; the sitemap under `/sitemap/` and `llms.txt` are generated at build. `/sitemap.xml` remains as the default-path copy; the old `/sitemap-index.xml`, `/sitemap-0.xml`, `/sitemap/sitemap-index.xml`, and `/sitemap/sitemap-0.xml` URLs 301-redirect to the canonical sitemap so Google does not crawl them as content.
- The IndexNow verification key is served at `/65f9e0a4dadc4654b5ae692040cde999.txt`; the sitemap URLs are submitted to IndexNow for Bing/Yandex while GSC access is pending.
- `vercel.json` sets `trailingSlash: true`, long-lived cache for public assets, and security headers including a tested Content-Security-Policy.
- The former Games navigation and the “arcade loading” placeholder were removed. There is no empty Games page.

## Stack

- Astro 5 static output
- Tailwind CSS 4 via Vite
- TypeScript
- `@astrojs/sitemap`, `astro-seo`, `sharp`, and local Playwright for QA
- Vercel Web Analytics (cookieless) behind `PUBLIC_VERCEL_ANALYTICS=1`; optional GA4 and Microsoft Clarity loaders behind `PUBLIC_GA4_ID` / `PUBLIC_CLARITY_ID` remain off while unset
- No login, database, payment, subscription, or server runtime

## Local commands

```powershell
npm install
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
npm run assets
npm run assets:check
npm run smoke
npm run visual:qa
npm run test:mobile
```

For the browser smoke test, start a preview server first, then point the smoke at it:

```powershell
npm run preview -- --port 4332
$env:QUIZ_SMOKE_URL = "http://localhost:4332"
npm run smoke
```

The smoke now covers all ten quizzes at 1440 and 390, explicit Continue, tie-break, saved resume, Back, Undo, Retake/Start over confirmation, 1:1 and 9:16 downloads, read-only hash results, the result illustrations, the library page, all ten lazy 16:10 card covers, the mobile header CTA, and the no-JavaScript fallback.

`npm run visual:qa` checks all content routes at 390, 768, and 1440, captures the Phase A review screenshots, and verifies the contrast, heading, poster, cover, navigation, and section-rhythm checks. It writes local artifacts under `artifacts/phase-a/`; point it at a preview with `QUIZ_SMOKE_URL`.

`npm run test:mobile` runs the focused mobile regression: read-only shared results (Chromium and WebKit), state preservation, the header CTA, share-first own results, the mobile result share bar (native fallback, copied hash link, feedback, bottom clearance), the library first screen, the home and quiz-detail first screen, the five GSC-zero quiz summaries (SSR HTML, word count, FAQ-schema check), quiz-card option/Continue/bottom-bar checks, the 14-question Undo/Back/resume flow, tie-break wording, Privacy data deletion, and 320/360/390 overflow checks. It writes screenshots under `artifacts/mobile-regression/`. Set `QUIZ_BROWSER_CHANNEL=chromium` to use the full Chromium channel instead of the bundled headless shell.

## Content and data

- `src/data/quiz-sins.ts` — Seven Deadly Sins content.
- `src/data/quiz-virtues.ts` — Seven Heavenly Virtues content.
- `src/data/quiz-*.ts` — the eight new quizzes.
- `src/data/quiz-catalog.ts` — the library, categories, poster art, and cross-test mapping.
- `src/data/result-art.ts` — generated result-illustration map (one 1024×1024 comic image per result).
- `scripts/result-art.mjs` — builds the result-art prompt specs, the typed map, and moves manifests.
- `src/data/quiz-types.ts` — shared data and page-content contracts.
- `src/lib/quiz-engine.ts` — scoring and unique-top calculation.
- `src/scripts/quiz.ts` — browser behavior, local storage, result rendering, share cards, and share actions.
- `src/components/Quiz.astro` — server-rendered quiz markup.
- `src/components/QuizPage.astro` — generic inner quiz template.
- `src/components/QuizCard.astro` — library and related-quiz cards.
- `src/components/Breadcrumbs.astro` — visible breadcrumb trail.
- `src/components/FeedbackForm.astro` — contact form with FormSubmit and source-site fields.
- `docs/QUIZ_CONTENT_SPEC.md` — content and scoring rules for the expanded library.

`npm test` checks 14 questions per quiz, four options and four distinct axes per question, balanced axis counts, reachable results, tie-breaks, 100,000 seeded random runs per quiz, result/FAQ word ranges, pair-label integrity, SEO limits, page-copy minimums, the ten local 4:5 hero posters and ten local 16:10 card covers, and all 65 local result illustrations with their prompt manifests under `docs/art-manifests/`.

## AI-assisted illustrations

All ten quiz hero posters are AI-assisted editorial illustrations in one visual system:

- `public/images/gen/chrome-angel.webp` — Seven Deadly Sins hero.
- `public/images/gen/virtue-halo.webp` — Seven Heavenly Virtues hero.
- `public/images/gen/love-language.webp` — Love Language Test hero.
- `public/images/gen/attachment-style.webp` — Attachment Style Quiz hero.
- `public/images/gen/green-flag.webp` — Green Flag Quiz hero.
- `public/images/gen/group-chat.webp` — Group Chat Role hero.
- `public/images/gen/core-aesthetic.webp` — Core Aesthetic Personality hero.
- `public/images/gen/fourth-wing-dragon.webp` — Fourth Wing Dragon hero.
- `public/images/gen/historical-figure.webp` — Which Historical Figure Are You? hero.
- `public/images/gen/us-president.webp` — US President Quiz hero.

The eight new posters use original fictional characters, an original dragon, and symbolic still lifes for history and presidents; none depicts real people. Prompt and model records are stored under `docs/art-manifests/` (mirroring the `public/images/gen/` layout) as `.webp.json` and are not served. Each quiz also has a dedicated 16:10 card cover in `public/images/gen/covers/`, generated in the same visual system with its own manifest under `docs/art-manifests/covers/`. The decorative stickers and print textures are original local SVG assets; provenance is in `public/assets/zine/manifest.json`. The Privacy and Terms pages disclose AI assistance; the footer uses a short free/no-sign-up note.

The 65 result illustrations live in `public/images/gen/results/<slug>-<axis>.webp` (1024×1024). Each has a prompt/model manifest under `docs/art-manifests/results/`. The eight character quizzes use original fictional young adults; the historical-figure and US-president results use symbolic still lifes and never depict real people. The prompt subjects are maintained in `scripts/result-art.mjs`; `node scripts/result-art.mjs --specs` writes the batch specs, `--data` rebuilds `src/data/result-art.ts`, and `--manifests` moves generated manifests out of `public/`.

## Contact form

The Contact page posts a message through FormSubmit to `yeluqi720@gmail.com`. The message is required; the reply email is optional. Hidden fields send `site_name`, `site_url`, `site_domain`, `page_url`, and `source_site`, and the subject includes the site name.

A real test submission was made on 2026-12-18 to trigger FormSubmit's activation email. **The form remains pending activation until the target inbox clicks that email.** Until then, the page keeps the direct email fallback and does not claim delivery confirmation. After activation, send one real test message and record the result.

## Local browser data

Every quiz uses a versioned key:

```text
funquiz.quiz.v1.<slug>
```

Examples: `funquiz.quiz.v1.seven-deadly-sins`, `funquiz.quiz.v1.us-president`, and `funquiz.quiz.v1.love-language`. Answers are stored locally, not sent to a server. While answering, Start over clears the current quiz after confirmation; the Privacy page can delete every saved FunQuiz quiz. Opening a shared result never writes to local storage.

## Deployment

- Production domain: `https://www.funquiz.lol` (www canonical; apex redirects to www at the Vercel domain layer, currently 308)
- GitHub repository: https://github.com/yeluqi720-maker/funquiz
- Vercel project: `funquiz` (team scope `yelvs-projects-8fd85021`; project ID `prj_SO81beVMEtqFcKtRV2Irg7kOPPXY`)
- Vercel settings: Astro preset; install `npm ci`; build `npm run build`; output `dist`; Node 26.x; production branch `main`; Git commit status on
- Production URL: https://www.funquiz.lol
- Custom domain: Name.com DNS remains in place; `A @ 216.198.79.1`, `A @ 64.29.17.1`, `CNAME www 987b955c7a7cf170.vercel-dns-017.com.`; Vercel verifies both domains; HTTPS certificates are issued.
- Rollback: promote the previous production deployment in Vercel, or revert the offending Git commit and push.
- Google Search Console: property `sc-domain:funquiz.lol` exists; API/service-account access is not configured in this workspace.

## Production acceptance

The ten-quiz library, Phase A design fixes, SEO/redirect update, and `vercel.json` hardening are deployed to production. Verified on 2026-12-29:

- `www.funquiz.lol` returns 200; apex and HTTP redirect to HTTPS. The apex → www redirect is a Vercel domain-layer 308, not an app-defined redirect.
- `/about` and `/quizzes/us-president-quiz` without a trailing slash return 308 to the slash version (Vercel `trailingSlash` platform normalisation, not an app-defined redirect).
- CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, and HSTS are present.
- Images cache for 30 days, fonts for one year immutable, OG cards for 7 days.
- Home, `/quizzes/`, all ten quizzes, About, Contact, Privacy, and Terms return 200; the 404 returns 404.
- The sitemap has 15 URLs. The build has 16 pages (the 404 is excluded). The canonical sitemap is `/sitemap/sitemap.xml`; `/sitemap.xml` is a copy, and the four legacy sitemap URLs return 301 to the canonical file.
- 22 unit tests pass, including the ten poster, ten 16:10 cover, and 65 result illustration file/dimension/provenance guards. The production browser smoke passes all ten quizzes at 1440 and 390 with tie-break, resume, Back, share cards, cover cards, result illustrations, mobile navigation, and the no-JavaScript fallback.
- 16 assets are current: favicons, `og.png`, and ten page-specific OG cards.
- The production audit has no P0 failures; indexability, unique page metadata, sitemap, robots, llms, 404 behavior, canonical URLs, JSON-LD, and security headers pass. The remaining SiteGate P1 is the still-disabled analytics endpoint.

Phase A visual QA passed **16 routes at 390 / 768 / 1440** with **58 screenshots** and zero layout failures. The first-screen poster, card-cover, mobile-navigation, quiz-chrome, heading, and contrast checks are implemented in `tests/phase-a-visual-qa.mjs`.

Open items:

- FormSubmit activation and one real delivered test message.
- Google Search Console: property `sc-domain:funquiz.lol` exists, but API/service-account access is not configured in this workspace; sitemap submission and readback remain owner-side actions.
- GSC 28-day check (2026-11-29..2026-12-27): attachment-style, group-chat-role, historical-figure, love-language, and us-president had zero impressions. Re-check these five four weeks after the summaries ship; the exported report is `D:\知识库\outputs\site-gate\reports\gsc-analysis-data-2026-12-29.json`.
- Vercel Web Analytics is enabled in Production via `PUBLIC_VERCEL_ANALYTICS=1` (cookieless). GA4 and Microsoft Clarity remain unconfigured behind `PUBLIC_GA4_ID` / `PUBLIC_CLARITY_ID`.
- Human legal review of Privacy and Terms.
- A basic trademark/name check for FunQuiz.
- Astro 5 dependency advisories (12 total, 2 critical); the Astro 7 upgrade assessment is in `docs/ASTRO_UPGRADE.md`.

## Verification

```powershell
npm run typecheck
npm test
npm run build
npm run assets:check
node "D:\知识库\tools\codex-starter-library\commands\check-crawl-files.mjs" --dist .\dist
npm run visual:qa
```

Run `npm run smoke` and `npm run visual:qa` with `QUIZ_SMOKE_URL` pointed at the local preview or production. The production deployment is verified against the current `main` commit; the previous production deployment remains available for rollback in Vercel.
