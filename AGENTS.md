# FunQuiz — project notes

FunQuiz is a static Astro site with two independent, browser-only quizzes:

- `/` — Seven Deadly Sins Test
- `/quizzes/7-heavenly-virtues-test/` — 7 Heavenly Virtues Test

## Keep these invariants

- The two quizzes have separate question banks, scores, results, and FAQ content. Do not reuse one bank for the other or reverse-score one into the other.
- Each quiz has 14 questions, four options per question, four distinct axes per question, and each axis appears eight times. Keep `npm test` green.
- Result state belongs in the URL hash (`#result-<axis>`) and localStorage. Do not create indexable result routes or query-string result URLs.
- Keep the localStorage keys versioned as `funquiz.quiz.v1.<slug>`.
- Keep Retake, Clear local data, resume behavior, tie-break behavior, and the local share-card downloads working without a backend.
- Keep the Contact feedback form with FormSubmit, `yeluqi720@gmail.com` as the target, source-site hidden fields, and the direct email fallback.
- Keep the footer and Privacy disclosure for AI-assisted illustrations.
- Keep the hero and share card assets local. Do not add remote images, fonts, scripts, or existing anime/game IP.
- Do not add login, database, payment, subscriptions, advertising, or a server runtime.

## Design system

The page shell uses the local `anime-zine` style pack:

- Cream paper, berry red, marigold, ink black, with small mint and chrome accents.
- Split hero: copy on the left, holographic/chrome poster on the right.
- Thick ink outlines, hard offset shadows, halftone textures, sticker labels, and Bricolage Grotesque / DM Sans / Caveat.
- The site uses `#FFF6EA`, `#C8283F`, `#1C1630`; keep the style pack tokens and components in sync when changing the shell.
- `src/styles/global.css` imports Tailwind, the style-pack base, the style-pack CSS, and local site CSS.

## Commands

```powershell
npm run dev
npm run typecheck
npm test
npm run build
npm run assets
npm run assets:check
```

## QA

Run the library's project quality gate from `D:\知识库\tools\codex-starter-library` after content or design changes. Check both core routes at 1440px, 768px, and 390px. Re-test the full quiz flow, tie-break, refresh/resume, Retake, Clear local data, hash result load, share actions, and card downloads.

## Status limitations

- FormSubmit activation is pending.
- The site is deployed on Vercel with the GitHub repository connected; the custom `www.funquiz.lol` domain is attached but DNS verification is still pending.
- Analytics is deferred to the post-launch phase.
- Privacy and Terms still need owner/legal review.
