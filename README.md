# FunQuiz

A small, static, English-language quiz site for the Seven Deadly Sins Test and the 7 Heavenly Virtues Test.

Production domain: **https://www.funquiz.lol**

Status: local build and tests pass. The site is **not deployed** yet; DNS and Vercel access still need to be configured.

## What is in this build

- `/` — Seven Deadly Sins Test, with a 14-question quiz and seven named results.
- `/quizzes/7-heavenly-virtues-test/` — independent 14-question quiz with its own results.
- `/about/`, `/contact/`, `/privacy/`, `/terms/`, and a real 404 page.
- Separate question banks, scoring, tie-break flow, and result content for each quiz.
- Hash-based result URLs such as `/#result-wrath` and `/quizzes/7-heavenly-virtues-test/#result-kindness`.
- Local resume state, Retake, Clear local data, and a hash-linked saved result.
- Local 1:1 and 9:16 result cards, native share with copy fallback, copy link/caption, X, and Pinterest.
- FAQPage schema on both tests, WebSite schema on the home page, and BreadcrumbList on the virtues page.
- Self-hosted OFL webfonts and local image assets.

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
```

For the browser smoke test, start a preview server first, then point the smoke at it:

```powershell
npm run preview -- --port 4332
$env:QUIZ_SMOKE_URL = "http://localhost:4332"
npm run smoke
```

The smoke covers both viewports, both quizzes, tie-break, saved resume, Retake, Clear local data, share-card downloads, hash results, and the no-JavaScript fallback.

The home page and the virtues page are the two core routes. The build also produces `robots.txt`, `sitemap-index.xml`, `sitemap.xml`, `llms.txt`, and the page-specific Open Graph images in `public/og/`.

## Content and data

- `src/data/quiz-sins.ts` — Seven Deadly Sins questions, axes, results, and FAQs.
- `src/data/quiz-virtues.ts` — independent 7 Heavenly Virtues content.
- `src/lib/quiz-engine.ts` — scoring and unique-top calculation.
- `src/scripts/quiz.ts` — browser behavior, local storage, result rendering, share cards, and share actions.
- `src/components/Quiz.astro` — server-rendered quiz markup.
- `src/components/FeedbackForm.astro` — contact form with FormSubmit and source-site fields.

The question banks are checked by `npm test`: 14 questions per quiz, four distinct axes per question, each axis eight times, all seven results reachable, tie-breaks resolvable, and seeded 100,000-run coverage of every result.

## AI-assisted illustrations

The hero portraits are AI-assisted concept art made for this project:

- `public/images/gen/chrome-angel.webp` — Seven Deadly Sins hero.
- `public/images/gen/virtue-halo.webp` — 7 Heavenly Virtues hero.

Prompt and model records are stored next to each image as `.webp.json`. The images contain no baked-in text or logos and were checked for face, eye, and hand issues. The footer and Privacy page disclose the AI assistance. Decorative stickers and print textures are original local SVG assets with provenance in `public/assets/zine/manifest.json`.

## Contact form

The Contact page posts a message through FormSubmit to `yeluqi720@gmail.com`. The message is required; the reply email is optional. Hidden fields send `site_name`, `site_url`, `site_domain`, `page_url`, and `source_site`, and the subject includes the site name.

FormSubmit sends a one-time activation email to the target inbox on the first submission. Until that activation is confirmed, the form is present but the delivery path must be treated as **pending activation**. The page keeps a direct email fallback.

## Local browser data

The two quizzes use versioned keys:

- `funquiz.quiz.v1.seven-deadly-sins`
- `funquiz.quiz.v1.7-heavenly-virtues`

They store answers, the current question, the tie-break state if any, and the last result. Answers are not sent to a server. Each test has a Clear local data button, and Privacy explains how to clear site data in the browser.

## Deployment

- Production domain: `https://www.funquiz.lol` (www canonical; apex redirects 308 to www)
- GitHub repository: https://github.com/yeluqi720-maker/funquiz
- Vercel project: `funquiz` (team scope `yelvs-projects-8fd85021`; project ID `prj_SO81beVMEtqFcKtRV2Irg7kOPPXY`)
- Vercel settings: Astro preset; install `npm ci`; build `npm run build`; output `dist`; Node 26.x; production branch `main`; Git commit status on
- First production deployment: `dpl_GAzTWmdM7mPW9L2tVXnaNPAAdUGk` at 2026-12-18 14:24 +08; Vercel reports Ready; GitHub commit status success
- Production URL: https://www.funquiz.lol
- Vercel deployment URL: https://funquiz-h3am7k70c-yelvs-projects-8fd85021.vercel.app
- Production aliases: https://www.funquiz.lol, https://funquiz-liard.vercel.app, and https://funquiz-yelvs-projects-8fd85021.vercel.app
- Custom domain status: **live**. `www.funquiz.lol` is verified through its CNAME; `funquiz.lol` is verified through its A records and redirects 308 to www. Vercel `domains verify` returns `configured-correctly` for both; the certificate is issued and expires 2027-03-18.
- DNS provider: Name.com. Current records: `A @ 216.198.79.1`, `A @ 64.29.17.1`, `CNAME www 987b955c7a7cf170.vercel-dns-017.com.`; nameservers remain Name.com (`ns1cnb.name.com`, `ns2hjl.name.com`, `ns3cna.name.com`, `ns4sxy.name.com`).
- Last production verification date: 2026-12-18. `www` returns 200, `funquiz.lol` returns 308 to `www`, `http` redirects to `https`, and the Vercel certificate is valid. The production browser smoke passed for both quizzes at 1440 and 390.
- Rollback: promote the previous production deployment in Vercel, or revert the offending Git commit and push.
- Google Search Console: pending property/service-account access.

## Production acceptance (2026-12-18)

Passed:

- Home, both quiz pages, About, Contact, Privacy, Terms: 200.
- `/this-page-does-not-exist/`: 404; `/this-page-does-not-exist/` is `noindex, follow`.
- Apex and HTTP traffic redirect to `https://www.funquiz.lol`.
- Sitemap index, sitemap-0, and all six sitemap URLs return 200.
- `robots.txt`, `llms.txt`, favicons, and CSS/assets return 200.
- All three OG images return 200 as 1200x630 PNG.
- Canonical, title, description, `og:image:alt`, and JSON-LD are present; the home has WebSite + FAQPage, the virtues page has BreadcrumbList + FAQPage.
- Mobile menu opens and shows the nav links; no console errors on the audited pages.
- Full browser smoke passes: both quizzes, 1440/390, tie-break, hash results, saved resume, Retake, Clear local data, share-card downloads, and no-JS fallback.

Open items:

- FormSubmit activation is still pending; the form renders and posts correctly but delivery must not be claimed until the owner clicks the activation email.
- The Games section is a coming-soon teaser with no playable game.
- `/about` and `/quizzes/7-heavenly-virtues-test` without a trailing slash return 200 rather than a 308. Canonicals are correct; add `vercel.json` `trailingSlash` if the PRD's 308 behavior is required.
- The mobile menu button remains labelled "Menu" while open; its rounded panel corner can let a sliver of hero text show through.
- Public images and fonts are served with `max-age=0, must-revalidate`; consider long-lived cache headers (or fingerprinted paths).
- Only HSTS is present from the common security headers; consider `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a tested CSP.
- `npm audit --omit=dev` still reports the Astro 5 advisories noted below.

The apex `funquiz.lol` should redirect to `www.funquiz.lol`, which is the canonical origin.

## Known gaps before launch

- FormSubmit activation and a real delivered test message.
- Google Search Console verification and sitemap submission.
- Analytics: this build does not load a third-party analytics script. The PRD lists Vercel Analytics and events for the post-launch phase; add that with matching Privacy copy before enabling it.
- Human legal review of Privacy and Terms.
- A basic trademark/name check for the FunQuiz name.
- Dependency audit: `npm audit --omit=dev` reports critical advisories in the Astro 5 line and moderate transitive advisories. The site is static and does not use the affected server/SSR features, but upgrading to Astro 7 is a breaking change and should be scheduled before or immediately after launch.

## Assets and licenses

- OFL 1.1 fonts: Bricolage Grotesque, DM Sans, and Caveat, self-hosted under `public/fonts/`. License texts are stored beside the font files.
- Original style-pack SVGs: see `public/assets/zine/manifest.json`.
- AI-assisted hero art: see the `.webp.json` prompt records.
- No remote images, remote fonts, existing anime/game characters, real celebrity likenesses, or brand logos are used.

## Verification

```powershell
npm run typecheck
npm test
npm run build
npm run assets:check
node "D:\知识库\tools\codex-starter-library\commands\check-crawl-files.mjs" --dist .\dist
```

The starter-library quality gate is run from `D:\知识库\tools\codex-starter-library`.
