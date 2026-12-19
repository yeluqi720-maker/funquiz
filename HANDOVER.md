# FunQuiz — Session Handover

Last updated: 2026-12-19 14:20 Asia/Shanghai

**One-line status:** FunQuiz is live with ten quizzes and ten custom hero posters. The next task is a **design-review UX polish (Phase A)** that has been specified but **not implemented**. The FormSubmit activation is still pending and is the only external blocker.

---

## 1. What we are doing

FunQuiz is a free, static, browser-only personality quiz library at **https://www.funquiz.lol**.

- Owner/contact: `yeluqi720@gmail.com`
- Private repo: `https://github.com/yeluqi720-maker/funquiz`
- Local project: `D:\CH项目\funquiz`
- GitHub account already authenticated as `yeluqi720-maker`; `gh auth status` shows a valid `repo` scope.
- Production host: Vercel project `funquiz` (team `yelvs-projects-8fd85021`), Git integration from `main`.
- Stack: Astro 5 static output, Tailwind CSS 4, TypeScript, `@astrojs/sitemap`, `astro-seo`, local Playwright, Node 26.x. No login, database, payment, ads, subscription, email capture, or server runtime.
- Design system: local `anime-zine` pack; cream paper, berry red, marigold, ink black, small mint/chrome; thick ink outlines, hard offset shadows, halftone, stickers; self-hosted Bricolage Grotesque / DM Sans / Caveat.
- All site copy is English. Conversation with the owner is Chinese. Commit messages are English.
- The site is live and the tree is clean. **The latest site code commit is `b3bf3e1`** (`feat(art): add themed posters to all quiz pages`). This `HANDOVER.md` is a separate local docs commit unless it was pushed later.

Read these first in a new session:

1. `AGENTS.md` — project invariants and design system.
2. `README.md` — current architecture, QA, deployment, open items.
3. `docs/QUIZ_CONTENT_SPEC.md` — content/scoring rules.
4. `docs/PRD.md` — product requirements and the §16 expansion.
5. The source files listed in §7 below.

---

## 2. Current state and evidence

### Ten quizzes

| # | Quiz | Route |
|---|------|-------|
| 1 | Seven Deadly Sins Test | `/` |
| 2 | 7 Heavenly Virtues Test | `/quizzes/7-heavenly-virtues-test/` |
| 3 | Love Language Test | `/quizzes/love-language-test/` |
| 4 | Attachment Style Quiz | `/quizzes/attachment-style-quiz/` |
| 5 | Green Flag Quiz | `/quizzes/green-flag-quiz/` |
| 6 | What Role Are You in the Group Chat? | `/quizzes/group-chat-role/` |
| 7 | Core Aesthetic Personality Quiz | `/quizzes/core-aesthetic-personality-quiz/` |
| 8 | Fourth Wing Dragon Quiz | `/quizzes/fourth-wing-dragon-quiz/` |
| 9 | Which Historical Figure Are You? | `/quizzes/which-historical-figure-are-you/` |
| 10 | US President Quiz | `/quizzes/us-president-quiz/` |

- Results: 7, 7, 5, 4, 7, 7, 7, 7, 7, 7.
- Each quiz: 14 questions × 4 options, four distinct axes per question, balanced axis counts, own question bank, FAQ, and page copy.
- Results are stored in the URL hash (`#result-<axis>`) and localStorage (`funquiz.quiz.v1.<slug>`). There are currently **no indexable result pages** and no query-string result URLs.
- Build: **16 pages**, **15 sitemap URLs**, 15 llms entries.
- The `/quizzes/` page is the library; the home shows six featured quizzes plus a “Browse all 10 quizzes” link.

### Current visual work: ten hero posters

All ten quiz pages now use image posters, not typographic covers:

- `public/images/gen/chrome-angel.webp` — Seven Deadly Sins
- `public/images/gen/virtue-halo.webp` — 7 Heavenly Virtues
- `public/images/gen/love-language.webp` — Love Language
- `public/images/gen/attachment-style.webp` — Attachment Style
- `public/images/gen/green-flag.webp` — Green Flag
- `public/images/gen/group-chat.webp` — Group Chat Role
- `public/images/gen/core-aesthetic.webp` — Core Aesthetic
- `public/images/gen/fourth-wing-dragon.webp` — Fourth Wing Dragon
- `public/images/gen/historical-figure.webp` — Which Historical Figure
- `public/images/gen/us-president.webp` — US President

Each is **900×1125 WebP**, local, with a `.webp.json` prompt/model manifest. They share the Chrome Angel visual direction. The eight new ones use original fictional characters, one original dragon, and symbolic still lifes for history and presidents. No real-person likenesses, official characters, or official art. The eight prompts are recorded in `scripts/poster-images.json`.

**Important:** the library cards (`QuizCard.astro`) still use text + initials color chips and do **not** yet have 16:10 cover images. That is part of the next Phase A task, not done.

### Verification already run

- `npm run typecheck`: 0 errors (one non-blocking deprecation hint for `document.execCommand` in `src/scripts/quiz.ts`).
- `npm test`: **14/14** pass. The new test verifies all ten hero posters exist, are 900×1125, have alt text, have their manifest, and are ≤250 KB.
- `npm run build`: 16 pages, 15 sitemap URLs, 15 llms entries.
- `npm run assets:check`: 16 assets current.
- Local smoke: 10 quizzes × 1440/390, tie-break, hash, resume, Retake, Clear, share cards, library, no-JS, **and poster load check**. Passed.
- Production smoke via `QUIZ_SMOKE_URL=https://www.funquiz.lol npm run smoke`: passed.
- Visual QA: **32/32** screenshots and **32/32 layout checks**, 0 warnings, 0 failures. Report: `D:\知识库\tools\codex-starter-library\_reports\visual-qa\funquiz\visual-qa.md`.
- Crawl files: 21 pass / 0 warn / 0 fail.
- Demo content scan: none.
- PRD replacement: ready 100.
- Readiness: ready 100.
- Production verification: all 10 quiz pages return 200; every hero image is referenced, preloaded, and the browser loads it. The push to `main` was followed by a live HTML change and a passing production smoke; the live site is serving the `b3bf3e1` poster set.

The full `_reports/projects/funquiz-quality-gates.md` report is from the earlier full wrapper run and still says `ready` / visual QA 32/32. The poster pass re-ran the component checks above, not the whole wrapper from the playground. Do not claim a fresh full quality-gate wrapper run.

### QA tooling fix that must not be reverted

The visual QA layout audit was silently not running. `commands/visual-qa.ps1` generated `.codex-layout-check.spec.js`, which was listed in the site `.gitignore`; Playwright therefore did not discover it. The script printed `[captured; layout failed]` but its summary still said passed because of how it counted.

Fixed in `D:\知识库\tools\codex-starter-library\commands\visual-qa.ps1`:

- Generated spec filename is now **`codex-layout-check.spec.js`** (no leading dot).
- The command invokes the non-dot filename.
- The site `.gitignore` must **not** ignore the non-dot filename. Currently it only has `.codex-layout-check.spec.js`.
- The generated spec is removed by the script after the run.
- The final report now shows `[captured; layout passed]` and `1 passed` in the layout logs.

Do not add `codex-layout-check.spec.js` back to `.gitignore` or rename it back to a dotfile. If a future visual QA says “No tests found”, check this first.

---

## 3. What is completed

- Ten independent quizzes, 8 from PRD Phase 2–4 plus the original sins/virtues.
- `/quizzes/` hub, categories, related cards, home featured grid, navigation/footer links.
- SEO: per-quiz meta/canonical, 10 page OG cards, 15-URL sitemap, BreadcrumbList / FAQPage / ItemList / WebSite schema, OG cards, llms.txt.
- P2 hardening: Games removed, trailing slashes 308, mobile menu full-width drawer, cache/security headers, CSP. Deployed and production smoke tested under CSP.
- P3: Astro 7 upgrade assessment in `docs/ASTRO_UPGRADE.md`. Current Astro 5 audit has 12 advisories (2 critical, 5 high, 4 moderate, 1 low); upgrade postponed to a separate branch. The site does not use the affected SSR server features.
- All ten quiz pages now have unique local hero posters, manifests, alt text, preloads, and tests.
- Privacy/Terms/README/AGENTS/PRD/QUIZ_CONTENT_SPEC updated for the poster art model.
- 14 unit tests, 10-quiz browser smoke, 32/32 visual QA, production smoke.
- Production is live. Rollback: promote the previous Vercel production deployment or revert the offending commit and push.

---

## 4. Current blockers and open items

1. **P1 — FormSubmit activation is still pending.**
   - Target: `yeluqi720@gmail.com`. One real submission was made earlier to trigger activation.
   - The owner reported **no FormSubmit message in Gmail**. FormSubmit’s AJAX endpoint timed out from this environment; a normal POST returned FormSubmit’s generic homepage rather than an activation confirmation. We cannot verify activation/delivery from here.
   - The contact form is **not live**. The direct email fallback remains.
   - Do not claim delivery. Do not switch providers without the owner’s decision.
   - The old autonomous goal (`goal-e88389ca-dace-4b09-9ebb-240a7d692289`) was marked **blocked** at round 3 for this reason. It is not active.
2. **GSC** is not connected; submit the sitemap when access exists.
3. **Analytics** is env-gated only. GA4 and Microsoft Clarity support is deployed but disabled until IDs are configured; add matching Privacy copy before enabling anything.
4. **Privacy/Terms** still need owner/legal review.
5. **Trademark/name check** for FunQuiz is open.
6. **Astro 7 upgrade** is a separate task; do not mix it into the design pass.
7. **Next design task is not started.** The owner supplied a detailed design-review fix list and asked for an executable prompt only. That prompt is in §8. No Phase A code changes have been made.

---

## 5. Next plan

### Step 1 — execute the Phase A design fix (the immediate next task)

Use the prompt in §8. It covers:

- Darker hero lede + quiz note.
- Progress bar height/radius and Clear local data relocation.
- Next as the only primary, Back as a secondary baseline-aligned link.
- THE IDEA 1.4fr/1fr layout.
- Mobile hero spacing, 45vh poster, 44px buttons, shortened second-button label.
- Section dividers.
- Ten 16:10 library cover images and 3/2/1 column responsive cards with two-line titles.
- Mobile navigation CTA hierarchy.
- H1 clamp and mobile line limit.
- 390/768/1440 design review, target ≥9/10.

Do not start Phase B in that same pass.

### Step 2 — verify Phase A

- `npm run typecheck`, `npm test`, `npm run build`, `npm run assets:check`, `npm run smoke`, visual QA.
- Add tests for card covers and mobile nav/poster visibility where practical.
- Check 390/768/1440 screenshots; confirm the mobile hero description is no longer washed out.
- Check that no font-family/token, quiz logic, result-state, or first-screen order changed.
- Report the design review score. If below 9, fix the failing items before claiming done.

### Step 3 — deploy after design acceptance

Only after the owner accepts the design/QA report. Use Git integration; verify production HTML/assets and run the production smoke. `vercel whoami` previously timed out in this environment, so do not block on the CLI: push to `main`, then verify the live site and Vercel deployment.

### Step 4 — Phase B (separate, only after Phase A approval)

1. Build **14 static indexable long-tail result pages**: 7 sin results and 7 virtue results.
   - Self-canonical URLs, unique copy, pairing, FAQ, CTA, OG, breadcrumbs, structured data.
   - Keep the interactive result hash unchanged. Do not use query-string result URLs.
   - This conflicts with the current `AGENTS.md` invariant “no indexable result routes”; Phase B must deliberately update that invariant, tests, README, PRD, sitemap and llms. Do not sneak it into Phase A.
2. Build a complete internal-link graph so each of the 10 quiz pages can reach the other 9 with natural anchors, not only 3 related cards.
3. Backlinks: target **30–60 referring domains**, using the `backlink-ops` skill with evidence, no paid/spam links. Background: target difficulty 32.1, weakest SERP occupancy ~DR 11; home Title/H1 already targets `seven deadly sins test`. The owner wants the design review at ≥9 first.
4. GSC: submit the sitemap when access is available; if not, report the blocker.
5. Re-run design review after Phase B; target ≥9. Do not touch the font system, quiz answer-shell structure, or first-screen information order.

### Step 5 — P1 follow-up

When the owner confirms the Gmail activation click, send one real test message, verify receipt, then close P1. If it still fails, consider a provider/API path with the owner rather than silently switching.

---

## 6. Pitfalls — do not step on these

### Product / design

- **Do not change the font system** or add remote fonts. Bricolage Grotesque / DM Sans / Caveat are self-hosted and central to the approved look.
- **Do not reorder the first screen**: eyebrow → H1 → description → CTAs → trust line → poster. Only spacing/size changes.
- **Do not rewrite the quiz answer-shell structure** or scoring/localStorage/hash/share logic. The design task only changes progress, Clear, Back/Next, and bottom note affordances.
- **Do not replace the thick ink outlines, hard shadows, halftone, sticker system** with generic thin borders. The divider change is for section-level rules only.
- **Do not use initials/color chips as the library card cover.** The owner explicitly called this a “text wall”. All 10 cards need real themed 16:10 cover images.
- **Do not alter the home Title/H1 keyword direction** (`seven deadly sins test`) or other SEO H1/title copy in Phase A.
- **Do not add official IP, real-person likenesses, celebrity faces, or brand logos.** Historical/US-president art stays symbolic still life. Fourth Wing is an original dragon, unofficial fan test. Keep the existing disclaimers.
- **Do not reintroduce the old brand.** The product is **FunQuiz**; no `SIN/SAINT`, `sinsaint`, or former working name in site copy, PRD, metadata, or art. This was a hard prior requirement.
- **Do not add remote images/fonts.** All art is local.
- **Do not add login, database, payment, subscriptions, ads, or a server runtime.** Analytics is limited to the env-gated GA4 / Microsoft Clarity loaders already added to BaseLayout; keep the Privacy page in sync and do not enable them without the owner's IDs.
- **Do not re-add Games.** The Games nav/section/placeholder was intentionally removed.
- **Do not use official character art or official sources.** AI illustrations are disclosed in footer, Privacy, Terms; prompt/model manifests live beside images.
- **Do not “fix” the second hero button by rewriting other copy.** The owner’s exact label is `7 Heavenly Virtues Test`.

### QA / technical

- **Do not ignore the `.gitignore` Playwright discovery issue.** The generated visual-QA spec must be the non-dot `codex-layout-check.spec.js`. Check that the report’s lines say `layout passed`, not just that the top-line status says passed.
- **Do not trust a visual QA that reports `No tests found`** in layout logs. It means the layout audit did not run.
- **Do not remove `public/images/gen/*.webp.json`.** They are provenance. If regenerating/recompressing a poster, update the manifest size/sha or regenerate via the tool.
- **Do not use AI-generated text in posters.** Use local CSS/HTML for OG cards and text; no text in generated images.
- **Do not remove the poster test.** It enforces 900×1125, local files, alt text, manifests.
- **Catalog imports use `.ts` extensions; `tsconfig` has `allowImportingTsExtensions`.** Node 26 tests rely on this. Do not turn them into extensionless imports.
- **Node 26 test runner + `node:test`**: avoid putting the leaf test runner files where Playwright will try to load them as Playwright specs. The current layout spec is a non-dot temp file and works.
- **Do not run a full quality gate from a path outside the starter library.** `clean-generated.ps1` refuses paths outside; the previous workflow synced to `_playground/funquiz`. The poster pass instead ran the individual component checks. If a full wrapper run is needed, sync first.
- **Vercel CLI may time out** (`vercel whoami` failed once). Git push is the deployment path. Verify with production HTTP and browser smoke, not assumptions.
- **Do not print keys.** Image-generation credentials live in `~/.dsh/secrets/image-api.env`; never echo them. The image-gen skill is at `C:\Users\Administrator\.dsh\skills\image-gen`.
- **Do not use stale DNS values from memory.** Current production uses Name.com DNS; only use values from current code/platform output if needed. Site already verified `www` canonical, apex 308, HTTPS.
- **Do not mark P1 complete without a real delivered email.** The FormSubmit activation is still pending. The goal is blocked for a reason.
- **Do not push a docs-only handover commit if it would trigger an unnecessary production deploy** unless the owner asks. The handover file is for the next session; local is sufficient. (If it was pushed later, that is a docs-only deployment.)
- **Do not use `git reset --hard` / force-push.** Not authorized; preserve history.
- **Do not treat the previous “visual QA 32/32” claim as proof that layout checks ran.** That was only true after the spec filename fix. The current report is truthful; the old logs show the silent failure.

### Scope boundaries

- The last user request was only to **produce the design prompt**, not to implement it. The site is still at `b3bf3e1` with text library cards and the old typography/spacing.
- Phase A and Phase B must stay separate. The owner explicitly said the SEO/result-page work can wait.
- Do not spend the Phase A pass on the 14 result pages, backlinks, or `seven deadly sins` keyword expansions.
- The owner wants a re-review target of ≥9; do not declare it without screenshots and measured acceptance.

---

## 7. Useful files and commands

Key site files:

- `src/data/quiz-catalog.ts` — all ten catalog entries, featured order, hero poster paths/alts.
- `src/data/quiz-types.ts` — shared types.
- `src/data/quiz-sins.ts` — home flagship content; the second hero button label lives here.
- `src/data/quiz-*.ts` — per-quiz content.
- `src/scripts/quiz.ts` — browser engine; progress/next/back/clear logic.
- `src/components/Quiz.astro` — quiz shell markup (progress, clear, actions, note).
- `src/components/QuizPage.astro` — generic inner hero template.
- `src/components/QuizCard.astro` — library/home cards (text-only today; target of the 16:10 cover change).
- `src/components/Breadcrumbs.astro`.
- `src/layouts/BaseLayout.astro` — nav/header/footer.
- `src/pages/index.astro` — home, 1.4fr/1fr THE IDEA section, hero buttons, poster.
- `src/pages/quizzes/index.astro` — library.
- `src/pages/quizzes/[slug].astro` — dynamic inner pages.
- `src/styles/site.css`, `src/styles/anime-zine.css`, `src/styles/zine-base.css`.
- `tests/quiz.test.mjs` — 14 tests; includes poster guard.
- `tests/quiz-smoke.mjs` — Playwright flow; includes poster load checks.
- `public/images/gen/` — poster images + `.webp.json` manifests.
- `scripts/poster-images.json` — the eight new poster prompts/spec.
- `scripts/assets.mjs` — OG/favicon generator; do not use AI for text-based OG cards.
- `vercel.json` — trailingSlash, cache, CSP/security headers.
- `docs/ASTRO_UPGRADE.md`, `docs/PRD.md`, `docs/QUIZ_CONTENT_SPEC.md`, `README.md`, `AGENTS.md`.

Commands:

```powershell
cd "D:\CH项目\funquiz"
npm run dev
npm run typecheck
npm test
npm run build
npm run assets:check
npm run smoke
# 10-quiz production smoke:
$env:QUIZ_SMOKE_URL='https://www.funquiz.lol'; npm run smoke
```

Visual QA (from the library tooling):

```powershell
& 'D:\知识库\tools\codex-starter-library\commands\visual-qa.ps1' `
  -ProjectPath 'D:\CH项目\funquiz' -Port 4323 -Paths '/,/quizzes/,/quizzes/7-heavenly-virtues-test/,/quizzes/love-language-test/,/quizzes/attachment-style-quiz/,/quizzes/green-flag-quiz/,/quizzes/group-chat-role/,/quizzes/core-aesthetic-personality-quiz/,/quizzes/fourth-wing-dragon-quiz/,/quizzes/which-historical-figure-are-you/,/quizzes/us-president-quiz/,/about/,/contact/,/privacy/,/terms/,/does-not-exist/'
```

Reports:

- `D:\知识库\tools\codex-starter-library\_reports\visual-qa\funquiz\visual-qa.md`
- `D:\知识库\tools\codex-starter-library\_reports\projects\funquiz.md`
- `D:\知识库\tools\codex-starter-library\_reports\projects\funquiz-quality-gates.md` (older full wrapper run)
- `D:\CH项目\funquiz\.ship-report.json` (gitignored, current ship/deploy report)

Deployment/rollback:

- Push `main`; Vercel Git integration builds and deploys.
- Rollback: promote the previous Vercel production deployment or `git revert` the offending commit and push.
- Production canonical: `https://www.funquiz.lol`; apex 308 → www; HTTPS.

---

## 8. Appendix — ready-to-use prompt for the next design pass

Copy this as the next session’s instruction. It is **not yet executed**.

```text
你在 FunQuiz 仓库 D:\CH项目\funquiz 执行下一轮设计审稿修复。先读 AGENTS.md、README.md、docs/QUIZ_CONTENT_SPEC.md，以及 src/styles/site.css、src/styles/anime-zine.css、src/styles/zine-base.css、src/components/Quiz.astro、src/components/QuizPage.astro、src/components/QuizCard.astro、src/layouts/BaseLayout.astro、src/pages/index.astro、src/pages/quizzes/index.astro、src/scripts/quiz.ts、src/data/quiz-catalog.ts、src/data/quiz-sins.ts、tests/。以当前代码为准，不要凭记忆改。

## 本轮范围与冻结项

本轮只做 Phase A：视觉、移动端、信息层级、题库卡片封面。不要启动 Phase B。

冻结，不要改：
- 字体系统与自托管字体，不引入新字体或远程字体。
- 答题卡主体结构：题目、选项、进度/计分/恢复逻辑、无 JS fallback、hash、localStorage、分享卡逻辑。
- 首屏信息顺序：eyebrow → H1 → 描述 → 按钮 → trust → 海报。可以调间距和尺寸，不能重排。
- 所有 SEO title 和 H1 文案，唯一例外是首页第二个按钮改成 `7 Heavenly Virtues Test`。
- 站点英文文案、现有品牌色、anime-zine token、已有本地素材。
- 不加远程图片、远程字体、新依赖、官方 IP、真人肖像；历史/总统海报继续用象征性静物。

如果新生成卡片插画，必须保存在本地，带 prompt/model manifest、准确 alt，并同步更新 AI 插画披露（Privacy、Terms、AGENTS、README 如需）。

## Phase A：必须完成的设计修复

1. 文字对比度与字号
   - `.hero-lede` 和 `.quiz-note` 颜色改为 `#3B3554`；如用主色透明度方案，最终计算色也必须达到同等深色对比。
   - 手机端（≤680px）两者字号 14px，line-height 1.5；桌面保持现有层级但不要再用浅灰紫。
   - 验收：390px 宽首屏描述段清晰，不再发虚；`.quiz-note` 同步变深。

2. 进度条与 Clear local data
   - `.quiz-progress-track` 高度 7px，满圆角（999px），填充条同样满圆角。
   - 把 “Clear local data” 从进度条那一行拿开，放在进度条下方独立行，与进度条垂直间距 16px。
   - Clear 改成弱化文字链接：透明背景、无红底、无胶囊、无边框，保留 44px 点击高度和原有功能。
   - 进度条行只保留进度条和进度标签，不再挤 Clear。

3. Next / Back
   - `.quiz-actions` 只保留 Next 主按钮，靠右；Next 保持红底白字，`min-height: 44px`，`padding: 0 20px`，`display: inline-flex; align-items: center`。
   - Back 从主按钮行移出，放到答题卡底部 meta 行，与 `.quiz-note` 同一基线；改成无边框文字链接或 1px 浅描边，44px 点击高度，不能是红色主按钮。
   - 一屏只保留一个主按钮（Next）。Back 和说明文字不能垂直错位。
   - 手机端若说明文字换行，Back 需与第一行文字基线对齐；不能把 Back 做成第二个胶囊按钮。

4. THE IDEA 区块
   - `.brand-band-grid` 改为 `grid-template-columns: 1.4fr 1fr; align-items: start`。
   - 右栏 `.brand-band-copy` 左对齐，去掉居中；段落底部留白与左栏对齐，不能只居中一段。
   - 手机端继续单列，不要新增横向溢出。

5. 手机首屏
   - 手机端 H1 到 `.hero-lede` 的间距收到 16px。
   - 首屏插画限制 `max-height: 45vh`，`object-fit: cover`，不能变形、不能压扁、不能只露一条细缝。
   - 以 390×844 为验收基准：海报要么完整落在首屏，要么明确露出至少 50%；如果做不到，先调 hero 间距和海报高度，不能靠裁掉标题/描述实现。
   - 保留首屏信息顺序，不要把插画挪到标题前面。

6. 首屏两个按钮
   - `.hero-actions .button` 统一 `min-height: 44px`、`display: inline-flex; align-items: center`；按钮间距 12px。
   - 第二个按钮文案精确改为 `7 Heavenly Virtues Test`（只改这个文案，不改链接和 SEO 文案）。
   - 两个按钮在 390px 下不能溢出、不能挤成两行。

7. 分隔线
   - 只处理 section 级分割线和水平线：改成 `1px rgba(27,23,54,0.12)` 或直接去掉；用上下 64–80px 的 section padding 做节奏。
   - 不要动卡片、海报、按钮的粗墨线描边，它们是现有设计系统的一部分。

8. 题库卡片区：从“文字墙”改成封面卡
   - 给 10 个测验各配一张题材封面图，固定比例 16:10（优先），`aspect-ratio: 16 / 10`、`object-fit: cover`，圆角与卡片一致。
   - 优先用现有 10 张主题海报做 16:10 裁切；如果裁切会切掉脸或主体，重新生成同系列 16:10 版本。10 张必须各不相同，全部本地 WebP，带 alt；新图带 manifest。
   - 首字母色块（LL、AS、07V 等）不能再当封面。编号可保留为小号元信息，但不能压过图片。
   - `QuizCard.astro` 改为图片在上、标题/描述在下；首页 Featured 和 `/quizzes/` 目录同时生效。
   - 桌面 3 列、平板 2 列、手机 1 列。
   - 卡片标题最多两行，用 line-clamp 截断；卡片高度稳定，不能因为标题长短产生参差。
   - 封面图懒加载，首屏之外不要抢 hero 的预加载；保留链接、focus 态、现有 tape label 风格即可。
   - 禁止用一串文字、编号和缩写充当封面。

9. 手机导航
   - 解决“手机只剩一个 MENU 胶囊、与桌面红色主按钮等级错乱”的问题。
   - 二选一，但必须满足：
     * 方案一：header 右侧放紧凑的红色 `Take the test`，Menu 触发改为中性胶囊，drawer 里移除重复的红色 CTA；
     * 方案二：Menu 保持中性，把 `Take the test` 放进 drawer 作为全宽红色主按钮。
   - 任意时刻只能有一个红色主按钮；Menu 触发不能做成与主按钮同级的红色胶囊。
   - 360/390px 不换行、不横向溢出；保留当前 Menu/Close 文案切换和 aria-label；保留 CTA 原有目标地址。

10. 主标题
   - 所有页面 hero 的 H1 使用 `font-size: clamp(2.4rem, 8vw, 4rem)`，`letter-spacing: -0.02em`。
   - 手机端 H1 最多 3 行；如果某个 H1 超过 3 行，只能通过字号/字距/换行控制，不能改文案。
   - 首页 “Seven Deadly Sins Test” 的 Title/H1 关键词方向不变；10 个测验页现有 H1 文案不动。

## Phase A 验证与复评

- 运行：`npm run typecheck`、`npm test`、`npm run build`、`npm run assets:check`、`npm run smoke`，并跑 visual QA；检查 390/768/1440 三档。
- 新增/更新测试：每张卡片封面存在、本地、16:10、alt 有效、图不是缺失状态；首页和 `/quizzes/` 的卡片封面都加载；手机导航 CTA 状态符合选项；无横向溢出。
- 如果修改了 `Quiz.astro` 的结构，重新验证：答题、tie-break、刷新恢复、Retake、Clear local data、分享卡、无 JS fallback。
- 用 Playwright 截图检查：手机首屏描述段颜色/字号/行高、H1 行数、首屏海报可见比例、卡片封面对齐、手机 Menu 主按钮层级。
- 完成后做一次设计复评，按上面 10 项逐项打分，目标 ≥ 9/10。不能自我拔高；未达标项写清楚，先修再复评。

## 交付与停止条件

- 本轮只交付 Phase A 的改动清单、截图、测试结果、设计复评分和剩余风险。
- 本轮不要开始 Phase B，不要合并结果页/外链改动到生产。
- 先提交本地/分支和预览结果，等我确认设计后再决定是否 push/部署生产。

## Phase B：后续再做，本轮禁止启动

Phase B 是独立的一轮，必须在 Phase A 设计验收通过后再开：

1. SEO 结果页
   - 保持首页 Title/H1 对准 `seven deadly sins test`。
   - 为 7 个 sin 和 7 个 virtue 各建一个静态、可索引、自 canonical 的长尾结果页（共 14 页），支持独立标题、描述、正文、配对关系、FAQ、结果 CTA、OG、breadcrumb 和结构化数据。
   - 结果页目标独立长尾词，不复用同一套薄文案；交互结果仍可用 hash，静态结果页是单独 URL，不用 query-string 结果 URL。
   - 从交互结果页、测验结果卡片、题库页和结果页之间互相链接，保证 10 个测验页没有孤岛。
   - 同步更新 sitemap、llms、OG、面包屑和内部链接。
   - 当前 AGENTS.md 禁止可索引结果路由；这是明确的后续变更，先改不变量、测试、README、PRD，再实现，不要在 Phase A 偷偷改。

2. 内链矩阵
   - 让 10 个测验页每个都能直接到达其他 9 个测验，使用自然锚文本；不能只靠首页推荐或随机 3 张 related cards。
   - 结果页、题库页、测验页形成完整的主题内链网络，不制造重复锚文本堆砌。

3. 外部引用域
   - 设计和技术 SEO 通过后，用 backlink-ops 做证据化外链：目标 30–60 个 referring domains，记录来源、DR、锚文本、日期和状态；不做垃圾外链、不买排名链接。
   - 背景数据：目标词难度 32.1，最弱 SERP 占位约 DR 11；先积累真实引用域，再做排名判断。

4. 收尾
   - GSC 可访问时提交新 sitemap 并检查收录；没有权限就如实列出阻塞，不要擅自用别的资源。
   - Phase B 完成后再做一次设计复评并冲 ≥9 分；已经做对的字体系统、答题卡结构、首屏信息顺序继续保持不动。
```

---

## 9. Quick new-session checklist

- [ ] Read this file, `AGENTS.md`, `README.md`.
- [ ] `git status` / `git log -1`; confirm HEAD and no unrelated changes.
- [ ] Confirm production is still `https://www.funquiz.lol` and current commit.
- [ ] Execute §8 Phase A only.
- [ ] Verify with 390/768/1440 screenshots + test/build/smoke/visual QA.
- [ ] Report design review ≥9 and wait for production approval.
- [ ] Only then start Phase B.
- [ ] P1 blocker remains: owner must activate FormSubmit; do not mark the contact form live.
