# FunQuiz — project notes

FunQuiz is a static Astro quiz library with ten browser-only quizzes:

- `/` — Seven Deadly Sins Test
- `/quizzes/` — the full quiz library
- `/quizzes/7-heavenly-virtues-test/`
- `/quizzes/love-language-test/`
- `/quizzes/attachment-style-quiz/`
- `/quizzes/green-flag-quiz/`
- `/quizzes/group-chat-role/`
- `/quizzes/core-aesthetic-personality-quiz/`
- `/quizzes/fourth-wing-dragon-quiz/`
- `/quizzes/which-historical-figure-are-you/`
- `/quizzes/us-president-quiz/`

## Keep these invariants

- Every quiz has its own question bank, scores, results, FAQ, and page content. Never reuse one quiz's bank for another.
- Each quiz has 14 questions, four options per question, and four distinct axes per question. Result counts are 4, 5, or 7. Axis counts are balanced: 7 results → 8 each, 5 results → 11/12, 4 results → 14 each. Keep `npm test` green.
- Result state belongs in the URL hash (`#result-<axis>`) and localStorage. Do not create indexable result routes or query-string result URLs.
- Keep localStorage keys versioned as `funquiz.quiz.v1.<slug>`.
- Keep Retake, Clear local data, resume, tie-break, and local share-card downloads working without a backend.
- Keep the cross-test pair targets valid. The two original quizzes are reciprocal; the new quizzes use one-way pair links.
- Keep the Contact feedback form with FormSubmit, `yeluqi720@gmail.com` as the target, source-site fields, and the direct email fallback.
- Keep the Privacy disclosure for AI-assisted illustrations. Do not put AI-assisted wording in the footer. Every quiz hero poster and 16:10 quiz-card cover is an AI-assisted editorial illustration in the same visual system, recorded with its prompt and model manifest under `docs/art-manifests/` (not public). Historical and president posters and covers stay symbolic still lifes; never depict real people.
- Every quiz result has a local 1024×1024 Western-comic result illustration with its prompt/model manifest under `docs/art-manifests/results/` (not public). The eight character quizzes use original fictional young adults; the historical-figure and US-president results use symbolic still lifes and never depict real people. Regenerate the typed map with `node scripts/result-art.mjs --data`.
- Keep all art, fonts, and scripts local. Do not add remote images, remote fonts, official characters, logos, or existing-game assets.
- The Fourth Wing, Love Language, Attachment, historical, and US-president quizzes must keep their respective unofficial / not-a-diagnosis / not-a-political-survey disclaimers.
- Do not add login, database, payment, subscriptions, advertising, or a server runtime.
- Keep `vercel.json` trailing-slash, cache, security-header, and CSP rules working; test them on a Vercel preview, not just locally.
- The Games navigation and coming-soon section are intentionally removed. Do not add an empty Games page.

## Design system

The page shell uses the local `anime-zine` style pack:

- Cream paper, berry red, marigold, ink black, with small mint and chrome accents.
- Split hero: copy on the left, holographic/chrome poster on the right.
- On narrow screens (≤767px), the home and quiz-detail hero reorders to H1, meta line, one primary CTA, cover, secondary text link, and trust line. The library hero keeps its own compressed variant, and desktop/tablet (≥768px) keeps the split hero.
- The quiz card uses full-row option labels (at least 44px tall), an explicit Continue button that is disabled until an answer is selected, Undo after advancing, and a bottom bar with Back on the left and the privacy note on the right.
- The five GSC-zero quiz pages (attachment-style, group-chat-role, historical-figure, love-language, us-president) keep a visible 40–60 word server-rendered hero summary between the H1/meta line and Start; do not add that summary to FAQ structured data unless the FAQ content itself changes.
- On ≤767px, result pages add a fixed result share bar with native share (hidden when unavailable), copy link, and download 1:1 card. The shared/copied URL must carry the result hash, and the result card/footer must keep bottom clearance above the bar.
- The two flagship pages use the AI-assisted Chrome Angel / Chrome Halo character posters; the other quiz pages use theme-specific editorial posters in the same palette, line work, chrome accents, and cream-paper halftone background.
- Thick ink outlines, hard offset shadows, halftone textures, sticker labels, and Bricolage Grotesque / DM Sans / Caveat.
- The site uses `#FFF6EA`, `#C8283F`, `#1C1630`; keep the style-pack tokens and components in sync when changing the shell.
- Result pages pair a result-specific Western-comic illustration with the existing cream/berry/marigold/ink system. The 1:1 and 9:16 share cards use the same art; do not replace it with remote art, official characters, or real-person likenesses.
- `src/styles/global.css` imports Tailwind, the style-pack base, the style-pack CSS, and local site CSS.

## Commands

```powershell
npm run dev
npm run typecheck
npm test
npm run build
npm run assets
npm run assets:check
npm run smoke
```

## QA

Run the library's project quality gate from `D:\知识库\tools\codex-starter-library` after content or design changes. Check the home, `/quizzes/`, all quiz pages, and legal pages at 1440px, 768px, and 390px. Re-test the full quiz flow, tie-break, refresh/resume, Retake, Clear local data, hash result load, share card downloads, the library, mobile navigation, and the no-JavaScript fallback.

## Status limitations

- FormSubmit: a real submission was made to trigger the activation email on 2026-12-18; activation remains pending until the owner clicks the email. Do not claim delivery until a real message is received.
- The site is deployed on Vercel at https://www.funquiz.lol; DNS is verified for www and apex. `vercel.json` uses explicit 301s for the four legacy sitemap URLs; the apex → www redirect is handled at the Vercel domain layer (currently 308, not app-defined).
- The ten-quiz library, Phase A design fixes, and `vercel.json` hardening are deployed and verified; the production smoke passes all ten quizzes under the CSP.
- Google Search Console property `sc-domain:funquiz.lol` exists, but API/service-account access is not configured in this workspace. The IndexNow key is live and the 15 sitemap URLs are submitted for Bing/Yandex.
- Vercel Web Analytics is enabled in Production via `PUBLIC_VERCEL_ANALYTICS=1` (cookieless; matches the PRD's no-GA4 rule). GA4 and Clarity IDs are not configured. Vercel CLI access is available for project settings.
- Privacy and Terms still need owner/legal review.
- The Astro 5 dependency advisories are tracked in `docs/ASTRO_UPGRADE.md`; the Astro 7 upgrade is a separate task.
