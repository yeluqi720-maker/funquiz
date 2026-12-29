# FunQuiz — 交接文档（当前有效）

Last updated: 2026-12-29 14:00 Asia/Shanghai

**One-line status:** FunQuiz 已从 `main` 重新部署到生产，首页 H1/title/meta/FAQ、七美德页内链和旧 sitemap URL 的 301 重定向均已上线并通过部署后验证。GSC 的 API/service-account 目前不可用（`GSC_SERVICE_ACCOUNT_JSON` 指向的文件不存在），sitemap 回读仍需 owner 在 GSC UI 核对。

> **2026-12-29 更新：** 2026-12-23 版本里的“生产重部署待做”“apex 301 待上线”“GSC 当前状态”等说法以本段和 README 为准。当前生产验证见 README 的 Production acceptance；部署记录见 `.ship-report.json`。下面的 2026-12-23 详情保留为历史排查背景。

> 本文替代 2026-12-19 的旧 `HANDOVER.md`。旧文件里的“Phase A 未做”“GSC 未连接”“卡片仍是文字封面”“第二个按钮精确为 7 Heavenly Virtues Test”等说法都已经过时，**不要再按旧文件操作**。旧 Phase A 设计提示和 Phase B 结果页计划也不再是当前任务。

---

## 1. 项目基础

| 项目 | 当前值 |
|---|---|
| 站点 | https://www.funquiz.lol |
| 生产域名 | www 为 canonical；apex `funquiz.lol` 源码配置已改 301 → www（2026-12-26，待重新部署；线上仍为 308） |
| 仓库 | https://github.com/yeluqi720-maker/funquiz（private） |
| 本地路径 | `D:\CH项目\funquiz` |
| 平台 | Vercel 项目 `funquiz`，team `yelvs-projects-8fd85021`；Git 集成从 `main` 部署 |
| 栈 | Astro 5 静态输出、Tailwind CSS 4、TypeScript、`@astrojs/sitemap`、Playwright、Node 26 |
| 最新代码 commit | `ee07a7b` — `fix(seo): clean internal link anchors and quiz wording`（2026-12-22） |
| 当前生产部署 | `5r8PXMLbnav7ENMB7C9csZhVooyM`，READY |
| 回滚点 | promote `62A3DDVpY5omFPkDexuAhGxygkh6`（commit `e8fe453`）或 `git revert ee07a7b` 后 push |
| 站点地图 URL | `https://www.funquiz.lol/sitemap.xml`（sitemap index）；`https://www.funquiz.lol/sitemap-0.xml`（15 条 URL 的 urlset） |
| GSC 资源 | `sc-domain:funquiz.lol`（Domain 资源） |
| GSC 账号 | `yeluqi720@gmail.com` |
| 部署报告 | `.ship-report.json`（gitignored，已更新为 `ee07a7b`） |

站点共 **10 个测验**、**15 个可索引 URL**（首页、`/quizzes/`、9 个内页测验、About/Contact/Privacy/Terms；404 不进 sitemap）。首页自身是 Seven Deadly Sins Test。所有页面文案英文，对话/文档中文，commit message 英文。

**当前代码状态：** `git status` 应只显示本 `HANDOVER.md` 的文档改动；代码工作区是干净的。本交接文档尚未提交/推送。是否提交由 owner 决定；docs-only push 会触发一次 Vercel 构建（不改变站点内容）。不要 `reset --hard`、不要 force push。

---

## 2. 我们现在在做什么

当前任务是 **现有 15 个 URL 的收录与站内信号整改**，不是新增页面，也不是设计改版或外链批次。owner 已明确：

- 只改现有页面；**不新增页面，不改 URL/slug**。
- 不改测验题库、评分、结果 hash、localStorage、分享逻辑、表单、后端。
- 不改 DNS/TXT/Google 验证，不改 Vercel 域名/重定向。
- 保留 footer、Privacy 的 AI 插画披露、各测验免责声明、设计系统和响应式。
- 目标主词：首页 `seven deadly sins test`；Virtues `seven heavenly virtues test`；Green Flag `green flag quiz`；Fourth Wing `fourth wing dragon quiz`；Historical `which historical figure are you`。
- 一页只主攻一个主词；长尾（如 `which deadly sin am i`）只有在拿到可引用的搜索量/难度证据后才加 FAQ。
- 外链/GEO 外站提及是后续独立批次；当前不执行。

---

## 3. 已经完成并上线

### 3.1 站内 SEO 改动（commit `ee07a7b`）

- **首页**：从“6 个 featured”改成直接链接其余 **9 个测验**；首页自身是 Seven Deadly Sins Test，不自链。三个原缺口 `us-president-quiz`、`which-historical-figure-are-you`、`fourth-wing-dragon-quiz` 已有直链。
- **卡片锚文本**：首页和 `/quizzes/` 的卡片根元素改为 `<article>`；真实 `<a>` 只包住测验标题（如 `Green Flag Quiz`），通过 `::after` 让整张卡片仍可点击。HTML 中不再有 `<a class="index-card quiz-card">`。
- **内页回链**：9 个内页测验的 More tests 区显示 3 个相关测验，并在正文增加 `Seven Deadly Sins Test` → `/` 与 `All Quizzes` → `/quizzes/` 两个按钮。
- **相关推荐**：抽取 `getRelatedQuizzes()`；优先出站 cross-test、入站 cross-test、同分类、featured。`group-chat-role` 会回链 `fourth-wing-dragon-quiz`，保证第四翼页面至少有 3 条正文入链。
- **Virtues 词面**：`seoTitle` = `Seven Heavenly Virtues Test: Which Virtue Are You?`（50 字符）；H1 = `Seven Heavenly Virtues Test`；description 153 字符；FAQ 标题、页脚、404、首页按钮、分享文案同步改为完整 `Seven`；**URL `/quizzes/7-heavenly-virtues-test/` 保持不变，没有 301**。
- **GEO 定义式 FAQ**：9 个内页现在都有 `What is ...?` 定义式问答，可见 FAQ 与 `FAQPage` JSON-LD 同步；Virtues 新增 `What is the Seven Heavenly Virtues Test?`；Historical/US President 把泛泛问句改成具体测验名。
- **robots.txt**：删除重复的 `sitemap-index.xml` 声明，只保留 `https://www.funquiz.lol/sitemap.xml`。
- **测试与 README**：更新 FAQ 数量、SEO 标题长度、定义式 FAQ、每个内页至少 3 条正文入链的测试；冒烟测试改为首页 9 张、库页 10 张标题链接，并加入整卡点击回归测试。`README.md` 已同步。

关键文件：

- `src/components/QuizCard.astro` — 标题锚文本 + 整卡 stretched link。
- `src/pages/index.astro` — 首页 9 个其他测验 + `All Quizzes`。
- `src/components/QuizPage.astro` — 内页正文回链 + 相关推荐。
- `src/data/quiz-catalog.ts` — `getRelatedQuizzes()`。
- `src/data/quiz-virtues.ts` — Virtues 标题/H1/FAQ。
- `src/pages/robots.txt.ts` — 单条 Sitemap 声明。
- `tests/quiz.test.mjs`、`tests/quiz-smoke.mjs`、`tests/phase-a-visual-qa.mjs`。
- `README.md`。

### 3.2 验证结果（2026-12-22）

- `npm run typecheck`：0 errors，1 个既有的 `document.execCommand` 弃用 hint。
- `npm test`：**20/20 通过**。
- `npm run build`：**16 页**、**15 个 sitemap URL**、15 条 llms 条目。
- `npm run assets:check`：通过（16 个 assets）。
- 本地浏览器冒烟：通过（10 个测验、桌面/移动、tie-break、hash、resume、Retake、分享、移动导航、no-JS、整卡点击）。
- 本地视觉 QA：**16 条路由 × 3 个视口（1440/768/390）通过**，58 张截图。
- 生产断点检查：**29/29 通过**（首页/库页卡片、Virtues 标题/H1/meta、robots、sitemap、15 个 URL 全部 200、llms、404、apex 308（当时代码；2026-12-26 源码已改 301，待重新部署）、JSON-LD）。
- 生产浏览器冒烟：通过（第一次因本机 `ERR_NETWORK_CHANGED` 失败，重试通过）。
- IndexNow：15 个 URL 已提交，HTTP 200。
- starter-library 质量门：typecheck/build/assets/爬虫文件/readiness 通过；`clean-generated` 因其只允许清理 starter-library 内的项目而标记 blocked（工具路径限制，不是站点问题）。

### 3.3 站点地图内容审计（2026-12-23）

审计结论：**内容完整，没有发现错误，无需改代码/重新部署。**

- 本地构建页面 **15 个**，sitemap URL **15 个**，完全一致：缺失 0、多余 0、重复 0。
- 15 个 URL 全部 HTTP 200；每个页面的 canonical 与 sitemap URL 一致；`meta robots` 都是 `index, follow`，没有 noindex。
- XML 可解析；`sitemap-index.xml` 指向 `sitemap-0.xml`；`sitemap-0.xml` 是 15 条 URL 的 urlset。
- `robots.txt` 只有一条 `Sitemap: https://www.funquiz.lol/sitemap.xml`。
- 无 `X-Robots-Tag`；`Content-Type: application/xml`。
- 没有 `<lastmod>`：这是可选字段，不是错误，也不是 GSC 无法读取的原因。不要为了让 GSC 通过而随便加构建时间。
- `sitemap.xml` 当前是 **sitemap index 的副本**（`scripts/sitemap-alias.mjs` 复制 `sitemap-index.xml`），不是 15 条 URL 的直接列表。`sitemap-0.xml` 才是直接列表。

### 3.4 GSC 已执行的操作与最后已知状态

**最后确认状态集中在 2026-12-22；之后用户手动提交了新 sitemap，本会话未再核对。**

- 资源：`sc-domain:funquiz.lol`，账号 `yeluqi720@gmail.com`。
- Pages 报告（12/22）：**2 页已编入索引**：
  - `https://www.funquiz.lol/`
  - `https://www.funquiz.lol/quizzes/core-aesthetic-personality-quiz/`
- **2 页未编入索引**，GSC 给出的原因是“网页会自动重定向”；具体两个 URL 未能展开。当前 sitemap 的 URL 都返回 200，这 2 个大概率是旧 URL。
- 按 15 个 sitemap URL 计算，其余 **11 页不在“所有已知网页”列表中**，属于尚未被发现。
- URL 检查：`green-flag-quiz` 和 `7-heavenly-virtues-test` 当时都是“网址尚未收录到 Google / Google 无法识别此网址”；实时测试后，12/22 已分别提交“请求编入索引”，两次都出现“已请求编入索引”成功弹窗（green-flag 明确提示已将 URL 加入优先抓取队列）。
- 首页已编入索引，**没有**对首页请求编入索引。
- 2026-12-22 曾重新提交 `www/sitemap.xml`，并直接提交子 sitemap `www/sitemap-0.xml`；两者都成功提交，但 Google 在 **2026-12-22** 重新读取后仍显示“无法读取此站点地图”，已发现网页 **0**。
- 当时 GSC 中还有 5 条 sitemap 提交：`www/sitemap-0.xml`、`www/sitemap.xml`、`www/sitemap-index.xml`、`es.funquiz.lol/sitemap.xml`、`en.funquiz.lol/sitemap.xml`，全部“无法抓取”。
- 之后用户说：**“已提交新的站点地图，并删除旧 sitemap”**。本会话没有在那一轮之后重新读取 GSC，所以**新 sitemap 的当前状态未知**；新会话第一步必须核对。
- 服务器侧复核：Vercel 4 个 A IP（`216.198.79.1/.65`、`64.29.17.1/.65`）在 Googlebot UA 下，`sitemap.xml`、`sitemap-0.xml`、`robots.txt` 全部 **200**；sitemap 是合法 XML。问题不在 404/403/重定向/robots/XML 格式。
- GSC 详情只显示“无法读取此站点地图”，没有暴露具体 HTTP 状态码。sitemap 的“更多选项”里只有“移除站点地图”。

---

## 4. 当前卡点与开放项

1. **主要阻塞：GSC 站点地图读取失败。** 内容/服务器已核对正常；问题集中在 Google/GSC 抓取侧或边缘层。用户已手动提交新 sitemap 并删除旧条目；当前状态未核对。
2. **11 页尚未被发现。** 两个重点页的索引请求在队列中，通常需要数天到数周，不会立即变成已编入索引。
3. **2 个“网页会自动重定向”的未编入索引页面**：具体 URL 未展开，大概率是旧 URL；不影响当前 15 个有效 URL。
4. **GSC 没有 API/Service Account 凭据。** 只能使用 owner 已登录的 Chrome 里的 GSC UI。不要假装读取或提交。
5. **Chrome 是共享的。** 另一个 DSH 会话（Headbop/Name.com）会切换标签页；操作 GSC 前必须先确认当前选中 `sc-domain:funquiz.lol`，否则会读到/操作到别的站点。不要在另一个会话使用时强行抢标签。
6. **README/AGENTS 的 GSC 状态仍写着“未连接”**。当前已确认资源 `sc-domain:funquiz.lol`；需要时更新文档，但不要为纯文档改动做无意义的频繁部署。
7. **OG 分享图文字仍是旧名。** `scripts/assets.mjs` 的 `PAGE_CARDS` 仍把 Virtues 卡片命名为 `7 Heavenly Virtues Test`；本轮遵循“不改分享/设计系统”没有重生成 OG 图。页面 Title/H1/card anchors 已经是完整 `Seven`。若之后要统一，需要改生成脚本并跑 `npm run assets`，同时检查图片布局。
8. **长尾词 `which deadly sin am i` 尚未加 FAQ**：缺少可引用搜索量/难度证据，按约定未加。
9. **外链/GEO 外站提及尚未开始**；先用收录稳定，再按 `backlink-ops` 证据化执行。机会数据（前一轮分析，待复核）：`seven deadly sins test`（KD 32.1、1.5 万/月、前 10 最弱 DR 11、约需 30–60 引用域）；`green flag quiz`、`fourth wing dragon quiz`、`which historical figure are you`（预筛难度 0–4）。
10. **遗留的无关开放项**（详见 `AGENTS.md` 和 `README.md`）：FormSubmit 激活仍未确认，联系表单不要宣称已上线；GA4/Clarity 仍 env-gated；Privacy/Terms 需 owner/legal review；Astro 5 依赖升级另开任务。

---

## 5. 下一步计划（按顺序）

### Step 1 — 先核对 GSC 当前状态（不要先改代码）

在 owner 打开的 Chrome 中确认资源是 **`sc-domain:funquiz.lol`**，然后：

1. 打开 GSC →「站点地图」：
   - 现在到底有几条？应该只保留 owner 新提交的那一条（通常是 `sitemap-0.xml`），或至少只有一条 www 的。
   - 看「上次读取时间」和「已发现的网页」。
   - **通过标准**：状态为成功/已读取，已发现网页逐步到 15。
   - 如果上次读取时间还没更新到 owner 提交之后，说明 Google 还没重新读取，继续等；不要把旧状态当成新失败。
   - 如果上次读取时间已更新到 12/22 之后仍显示无法读取，进入 Step 3 失败分支。
2. 打开 GSC →「网页索引编制」：
   - 已知网页总数（之前是 4）是否向 15 增加。
   - 之前 11 个未发现页是否进入“已发现未编入索引”或“已编入索引”。
   - 2 个自动重定向页仍可忽略。
3. 用网址检查看 `green-flag-quiz` 和 `7-heavenly-virtues-test`：
   - 12/22 已请求成功；**如果仍是排队状态，不要重复点**。
   - 只有确认请求从未成功提交时，才重新请求。

### Step 2 — 等待 24–72 小时

- 首页已收录，不要请求首页。
- 两个重点页已请求；不要为了“加速”反复提交同一 URL，GSC 明确说重复提交不改变队列顺序或优先级。
- 不要新增页面、不要继续改 Title/H1/锚文本，先让 Google 抓当前版本。

### Step 3 — 如果 72 小时后 sitemap 仍失败

1. 确认只有一条 sitemap 提交，不要再保留 `sitemap-index.xml`、`es`、`en` 旧条目。
2. 查 Vercel 访问日志/防火墙：Google 的 sitemap 请求是否到达、返回什么状态。
3. 如果 Vercel 显示全部 200、GSC 仍失败：把“服务器 200 + GSC 无法读取 + 读取时间”作为证据提交 Google Search Console 支持，或继续等待。
4. 不要反复删除/重加 sitemap；如真要重试，只做一次，然后等 24–48 小时。
5. 不要继续改 sitemap 内容：15 个 URL 已审计完整。

### Step 4 — 7 天后仍只有 2 页已编入索引

再按每天约 2 个 URL 请求下一批，优先：

- `love-language-test`
- `attachment-style-quiz`
- `which-historical-figure-are-you`

不要请求首页。不要在 sitemap 已成功、页面正在自然抓取时大量用掉额度。

### Step 5 — 收录稳定后再做增长

- 外链/引用域：`seven deadly sins test` 这类主词需要 30–60 个引用域；按 `backlink-ops` 证据化执行，不做垃圾外链。
- 长尾 `which deadly sin am i`：先补搜索结果/搜索量证据，再决定是否加首页 FAQ。
- 更新 `README.md`/`AGENTS.md` 的 GSC 状态与资源名；如果 owner 同意，再提交文档改动。

---

## 6. 绝对不要再踩的坑

### 旧文档/旧任务

- **不要照 2026-12-19 的旧 HANDOVER 操作。** 旧文件的 Phase A 设计提示、Phase B 结果页计划、“GSC 未连接”、“卡片仍是文字”、“第二个按钮精确为 7 Heavenly Virtues Test”都已经过时。
- **不要把测验标题改回 `7 Heavenly Virtues Test`。** owner 已明确把可见标题改为 `Seven Heavenly Virtues Test`；旧文件里的 exact-label 指令已作废。
- **不要改 Virtues 的 slug/URL。** 保持 `/quizzes/7-heavenly-virtues-test/`，不要加 301；标题改字，URL 不改。
- **不要重新引入旧 Phase A 的页面结构改动或旧品牌。** 当前十测验/海报/卡片封面/Phase A 设计已在线上；设计系统见 `AGENTS.md`。

### 卡片和内链

- **不要把卡片根元素改回 `<a>`。** 当前结构是 `<article>` + 标题里的 `<a class="card-title-link quiz-card__link">`；`::after` 覆盖整卡。
- **不要把 line-clamp 放回 `<h3>` 的 `overflow:hidden` 上而让 overlay 被裁剪。** 当前 `h3` 不再 `overflow:hidden`，line-clamp 在内部 `.quiz-card__title-text` span；否则只有标题本身可点，图片/描述点击失效。
- **不要把首页改回“featured 前 6 个”。** 首页必须直接链接其余 9 个测验；冒烟测试断言首页 9 张卡片、库页 10 张。
- **不要删掉内页的 `Seven Deadly Sins Test` / `All Quizzes` 正文链接。** 它们保证每个内页至少有 3 条正文入链。
- **不要删掉 `getRelatedQuizzes()` 里的入站 cross-test 逻辑。** 没有它，`fourth-wing-dragon-quiz` 只有首页 + 库页 2 条入链，测试会失败。
- **不要改卡片锚文本成整卡文案/编号/描述。** 锚文本必须是测验标题本身。
- **不要改 `robots.txt` 重新加入两条 Sitemap 声明。** 当前只保留 `sitemap.xml`。

### GSC 和 sitemap

- **不要把 GSC 的“无法读取此站点地图”当成内容错误。** 内容已审计：15/15、全部 200、canonical 一致、index/follow、XML 有效。直接 URL set `sitemap-0.xml` 也失败，问题不在 sitemap index 或内容。
- **不要为了“修”GSC 去改 sitemap 内容、加 lastmod、换目录或重构生成器。** 这不是当前失败的原因；先做状态核对和服务器日志检查。
- **不要重复点“请求编入索引”。** 12/22 已对 `green-flag-quiz` 和 `7-heavenly-virtues-test` 成功提交；首页已编入索引，不要请求首页。重复提交不改变队列顺序。
- **不要操作错 GSC 资源。** 账号里有多个站点（headbopmaker.space、mymirrorplay.fun 等）；必须选中 `sc-domain:funquiz.lol`。看到别的域名内容时，先切资源，不要继续点。
- **不要在没有 owner 授权时删除/修改 GSC sitemap 条目。** 旧条目是 owner 手动处理的；新会话先读取当前列表再决定。用户明确说过要手动提交，所以不要擅自再改。
- **不要假装有 GSC API 凭据。** 本环境没有 `GSC_SERVICE_ACCOUNT_JSON`；只能用 owner 的浏览器 UI。不要把其他项目（例如 Headbop）的 token 拿来用。
- **Chrome 是共享的。** 另一个 DSH 会话会切标签/切站点；每次执行 GSC 操作前确认当前活动窗口/标签和资源。不要在别人操作时抢。
- **不要在 GSC 还显示“无法抓取”时反复重新提交/删除。** 先确认上次读取时间是否已刷新；旧状态不是新失败。
- **不要声称 sitemap 已成功。** 截至本会话最后核对，www 的两个 sitemap 仍失败；用户后续手动提交后的状态未核对。新会话以当前 GSC 为准。

### 交付/环境

- **不要用 `git reset --hard` 或 force push。**
- **Vercel API/CLI 可能超时。** 部署主通道是 push `main` → Vercel Git 集成；用 GitHub commit status 确认部署，再用生产 HTTP/浏览器验证。不要因为 `vercel whoami` 超时就判定没有凭据。
- **不要部署未通过构建的代码。** 部署前跑 typecheck/test/build；需要时跑 preflight/生产断点检查。
- **不要把密钥打印到对话或仓库。** `.env.local` 不进仓库；`.ship-report.json` 是 gitignored。
- **不要为纯 HANDOVER/文档改动做无意义的频繁部署。** 本文件目前未提交/推送；是否 commit/push 由 owner 决定。
- **不要删除 `public/images/gen/*.webp.json` 或相关 poster 测试。** 它们是 AI 插画 provenance。
- **不要移除 FormSubmit 联系表单或把激活状态写成已完成。** 激活仍未确认；不要宣称邮件已送达。
- **不要启动外链/新页面/Phase B 结果页**，除非 owner 明确要求。当前先修复收录，且要保持现有 15 个 URL。

---

## 7. 有用命令与检查

```powershell
cd "D:\CH项目\funquiz"
npm run typecheck
npm test
npm run build
npm run assets:check
npm run smoke
$env:QUIZ_SMOKE_URL = "https://www.funquiz.lol"; npm run smoke
npm run visual:qa
```

本地预览：

```powershell
npm run preview -- --port 4332
$env:QUIZ_SMOKE_URL = "http://localhost:4332"; npm run smoke
```

生产验证重点：

- 首页：9 个 `card-title-link`、3 个补链页面存在、无整卡 `<a>` 根。
- `/quizzes/`：10 个 `card-title-link`。
- `/quizzes/7-heavenly-virtues-test/`：H1 = `Seven Heavenly Virtues Test`，URL 仍是 `/quizzes/7-heavenly-virtues-test/`。
- `sitemap.xml` 是 index；`sitemap-0.xml` 是 15 条 URL；robots 只有一条 sitemap 声明。
- GSC 资源 `sc-domain:funquiz.lol`，不是别的站点。

GSC 相关页面：

- Sitemaps：`https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Afunquiz.lol`
- Pages：`https://search.google.com/search-console/index?resource_id=sc-domain%3Afunquiz.lol`
- URL inspection：用 GSC 顶部的“网址检查”输入完整 URL。

部署/回滚：

- 当前生产部署：`5r8PXMLbnav7ENMB7C9csZhVooyM`。
- 回滚：promote `62A3DDVpY5omFPkDexuAhGxygkh6`（commit `e8fe453`），或 `git revert ee07a7b` 后 push。
- 当前生产域名 canonical 仍是 `https://www.funquiz.lol`。

---

## 8. 新会话开局清单

- [ ] 读 `HANDOVER.md`（本文件）、`AGENTS.md`、`README.md`。
- [ ] `git status` / `git log -1`：确认 HEAD 是 `ee07a7b`，代码干净；`HANDOVER.md` 可能处于已修改未提交状态。
- [ ] 确认生产 `https://www.funquiz.lol` 可访问，首页 9 个标题卡片、库页 10 个标题卡片。
- [ ] 确认 GSC 当前资源是 `sc-domain:funquiz.lol`。
- [ ] **先读 GSC sitemap 当前状态（用户 12/22 晚新提交后的状态）**：条数、上次读取时间、已发现网页。
- [ ] 再决定是等待、查 Vercel 日志，还是提交 GSC 支持；不要先改 sitemap 内容。
- [ ] 检查 green-flag / virtues 是否已收录；已请求过就不要重复点。
- [ ] 不要把 FormSubmit、外链、Phase B 结果页混进当前任务。
