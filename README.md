# FunQuiz

A static, English-language quiz library with ten browser-only personality quizzes.

Production domain: **https://www.funquiz.lol**

The site is live. The library expansion, contact-form trigger, and production hardening are in this repository. The remaining launch follow-ups are listed below.

## Quiz library

| Route | Quiz | Results | Main cross-test |
|---|---|---:|---|
| `/` | Seven Deadly Sins Test | 7 | 7 Heavenly Virtues Test |
| `/quizzes/7-heavenly-virtues-test/` | 7 Heavenly Virtues Test | 7 | Seven Deadly Sins Test |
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
- Hash result URLs such as `/#result-wrath` and `/quizzes/us-president-quiz/#result-lincoln`.
- Local resume, saved result, Retake, Clear local data, and a no-JavaScript fallback.
- Local 1:1 and 9:16 result cards, native share with copy fallback, copy link/caption, X, and Pinterest.
- Visible breadcrumbs on quiz, library, About, Contact, Privacy, and Terms pages.
- Internal related-quiz cards, a full quiz library, and category-based discovery.
- A clear AI-assisted-art disclosure, plus disclaimers for attachment, love-language, political, and fan content.

## SEO and site structure

- `/` remains the Seven Deadly Sins flagship page; `/quizzes/` is the directory.
- Each quiz page has a unique title, description, H1, canonical, and page-specific OG image.
- Schema: WebSite + FAQPage on the home; BreadcrumbList + FAQPage on quiz pages; BreadcrumbList + ItemList + FAQPage on the library; BreadcrumbList on inner legal pages.
- The home links to six featured quizzes and the full library. The header and footer link to the library and the core relationships quizzes.
- `robots.txt`, `sitemap-index.xml`, `sitemap.xml`, and `llms.txt` are generated at build.
- `vercel.json` sets `trailingSlash: true`, long-lived cache for public assets, and security headers including a tested Content-Security-Policy.
- The former Games navigation and the “arcade loading” placeholder were removed. There is no empty Games page.

## Stack

- Astro 5 static output
- Tailwind CSS 4 via Vite
- TypeScript
- `@astrojs/sitemap`, `astro-seo`, `sharp`, and local Playwright for QA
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
```

For the browser smoke test, start a preview server first, then point the smoke at it:

```powershell
npm run preview -- --port 4332
$env:QUIZ_SMOKE_URL = "http://localhost:4332"
npm run smoke
```

The smoke now covers all ten quizzes at 1440 and 390, tie-break, saved resume, Back, Retake, Clear local data, 1:1 and 9:16 downloads, hash results, the library page, all ten lazy 16:10 card covers, the mobile header CTA, and the no-JavaScript fallback.

`npm run visual:qa` checks all content routes at 390, 768, and 1440, captures the Phase A review screenshots, and verifies the contrast, heading, poster, cover, navigation, and section-rhythm checks. It writes local artifacts under `artifacts/phase-a/`; point it at a preview with `QUIZ_SMOKE_URL`.

## Content and data

- `src/data/quiz-sins.ts` — Seven Deadly Sins content.
- `src/data/quiz-virtues.ts` — 7 Heavenly Virtues content.
- `src/data/quiz-*.ts` — the eight new quizzes.
- `src/data/quiz-catalog.ts` — the library, categories, poster art, and cross-test mapping.
- `src/data/quiz-types.ts` — shared data and page-content contracts.
- `src/lib/quiz-engine.ts` — scoring and unique-top calculation.
- `src/scripts/quiz.ts` — browser behavior, local storage, result rendering, share cards, and share actions.
- `src/components/Quiz.astro` — server-rendered quiz markup.
- `src/components/QuizPage.astro` — generic inner quiz template.
- `src/components/QuizCard.astro` — library and related-quiz cards.
- `src/components/Breadcrumbs.astro` — visible breadcrumb trail.
- `src/components/FeedbackForm.astro` — contact form with FormSubmit and source-site fields.
- `docs/QUIZ_CONTENT_SPEC.md` — content and scoring rules for the expanded library.

`npm test` checks 14 questions per quiz, four options and four distinct axes per question, balanced axis counts, reachable results, tie-breaks, 100,000 seeded random runs per quiz, result/FAQ word ranges, pair-label integrity, SEO limits, page-copy minimums, and the ten local 4:5 hero posters and ten local 16:10 card covers with their prompt manifests.

## AI-assisted illustrations

All ten quiz hero posters are AI-assisted editorial illustrations in one visual system:

- `public/images/gen/chrome-angel.webp` — Seven Deadly Sins hero.
- `public/images/gen/virtue-halo.webp` — 7 Heavenly Virtues hero.
- `public/images/gen/love-language.webp` — Love Language Test hero.
- `public/images/gen/attachment-style.webp` — Attachment Style Quiz hero.
- `public/images/gen/green-flag.webp` — Green Flag Quiz hero.
- `public/images/gen/group-chat.webp` — Group Chat Role hero.
- `public/images/gen/core-aesthetic.webp` — Core Aesthetic Personality hero.
- `public/images/gen/fourth-wing-dragon.webp` — Fourth Wing Dragon hero.
- `public/images/gen/historical-figure.webp` — Which Historical Figure Are You? hero.
- `public/images/gen/us-president.webp` — US President Quiz hero.

The eight new posters use original fictional characters, an original dragon, and symbolic still lifes for history and presidents; none depicts real people. Prompt and model records are stored next to each image as `.webp.json`. Each quiz also has a dedicated 16:10 card cover in `public/images/gen/covers/`, generated in the same visual system with its own `.webp.json` manifest. The decorative stickers and print textures are original local SVG assets; provenance is in `public/assets/zine/manifest.json`. The footer, Privacy page, and Terms page disclose AI assistance.

## Contact form

The Contact page posts a message through FormSubmit to `yeluqi720@gmail.com`. The message is required; the reply email is optional. Hidden fields send `site_name`, `site_url`, `site_domain`, `page_url`, and `source_site`, and the subject includes the site name.

A real test submission was made on 2026-12-18 to trigger FormSubmit's activation email. **The form remains pending activation until the target inbox clicks that email.** Until then, the page keeps the direct email fallback and does not claim delivery confirmation. After activation, send one real test message and record the result.

## Local browser data

Every quiz uses a versioned key:

```text
funquiz.quiz.v1.<slug>
```

Examples: `funquiz.quiz.v1.seven-deadly-sins`, `funquiz.quiz.v1.us-president`, and `funquiz.quiz.v1.love-language`. Answers are stored locally, not sent to a server. Each quiz has a Clear local data button.

## Deployment

- Production domain: `https://www.funquiz.lol` (www canonical; apex redirects 308 to www)
- GitHub repository: https://github.com/yeluqi720-maker/funquiz
- Vercel project: `funquiz` (team scope `yelvs-projects-8fd85021`; project ID `prj_SO81beVMEtqFcKtRV2Irg7kOPPXY`)
- Vercel settings: Astro preset; install `npm ci`; build `npm run build`; output `dist`; Node 26.x; production branch `main`; Git commit status on
- Production URL: https://www.funquiz.lol
- Custom domain: Name.com DNS remains in place; `A @ 216.198.79.1`, `A @ 64.29.17.1`, `CNAME www 987b955c7a7cf170.vercel-dns-017.com.`; Vercel verifies both domains; HTTPS certificates are issued.
- Rollback: promote the previous production deployment in Vercel, or revert the offending Git commit and push.
- Google Search Console: pending property/service-account access.

## Production acceptance

The ten-quiz library and `vercel.json` hardening are deployed to production. Verified on 2026-12-18:

- `www.funquiz.lol` returns 200; apex and HTTP redirect to HTTPS.
- `/about` and `/quizzes/us-president-quiz` without a trailing slash return 308 to the slash version.
- CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, and HSTS are present.
- Images cache for 30 days, fonts for one year immutable, OG cards for 7 days.
- Home, `/quizzes/`, all ten quizzes, About, Contact, Privacy, and Terms return 200; the 404 returns 404.
- The sitemap has 15 URLs. The build has 16 pages (the 404 is excluded).
- 14 unit tests pass, including the ten-poster file/dimension/provenance guard; the browser smoke passes all ten quizzes at 1440 and 390, checking each poster hero and the CSP.
- 16 assets are current: favicons, `og.png`, and ten page-specific OG cards.
- Starter-library quality gate: **ready** — clean, typecheck, build, assets, crawl 21/0/0, demo scan none, PRD replacement 100, readiness 100, visual QA 32/32.

Visual QA: passed **32/32** (16 routes at 1440 and 390) with **0 layout warnings and 0 layout failures**. The library's screenshot helper now uses the Playwright API with GPU disabled, disabled animations, and retries; the previous CLI capture flake is resolved. The visual-QA layout spec is generated as a non-ignored filename, so Playwright discovers it and the per-route layout audit actually runs.

Open items:

- FormSubmit activation and one real delivered test message.
- Google Search Console verification and sitemap submission.
- Analytics is deferred; add it with matching Privacy copy before enabling.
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
```

The starter-library quality gate passed **ready** for the ten-quiz playground on 2026-12-18. It is run from `D:\知识库\tools\codex-starter-library`.
