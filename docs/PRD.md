# FunQuiz — 产品需求文档（PRD）

| 项目 | 内容 |
|---|---|
| 版本 | v1.0 / build-ready |
| 日期 | 2026-12-18 |
| 站点类型 | 英文趣味测试合集，首发为两页测试 MVP；小游戏后置 |
| 品牌 | **FunQuiz**（商标检索未做，见 §14） |
| 生产域名 | `www.funquiz.lol`（owner 于 2026-12-18 指定；DNS/部署待配置） |
| 目标上线 | 2026-12-18（今天） |
| 与 Mirrorplay 的关系 | **独立新站**：独立品牌、独立域名、独立代码仓库、独立内容；不修改 Mirrorplay，不复用其品牌资产与页面文案 |
| 用户可见语言 | 英文（US English） |
| 文档阅读者 | 建站执行人、文案、设计、QA |
| 状态 | 待执行；所有上线前依赖见 §11 与 §14 |

---

## 0. 结论先行

做一个面向英文年轻用户的趣味测试站，品牌 **FunQuiz**。首页是 **Seven Deadly Sins Test** 的 SEO 落地页，也是七宗罪测试本身；第二个可索引页是 **7 Heavenly Virtues Test**。两页各用独立题库、各自独立计分，通过固定配对、结果页和正文互链。首发只上这两页测试与必要信任页；小游戏、其余测试品类不进入今天的首页首发。

产品的第一目标不是“讲清楚我们为什么做这个站”，而是让一个从 TikTok、IG、Google 或朋友链接进来的人，在首屏知道这是什么、马上能开始、两分钟内拿到一个值得发出去的结果。

**首发承诺（对外可感知）：**

> Take a test. Get a result that sounds like you. Send it to the group chat.

**内部设计原则（不写进用户可见文案）：**

1. 首屏只服务一个动作：开始测试。
2. 结果必须具体、像在说人；不要星座式套话，不要道德审判。
3. 分享是结果的一部分，不是读完全文的奖励。
4. 不制造百分比、人数、“只有 X%”或虚假社会证明。
5. 不包装成心理诊断、宗教裁决、恋爱指导。
6. 用英文把话写得像一个嘴很快的朋友，不像品牌手册。

---

## 1. 已锁定决策

| ID | 决策 | 对实现的影响 |
|---|---|---|
| D1 | 另起新站，不升级 Mirrorplay | 新品牌、新域名、新仓库；不触碰现有站 |
| D2 | 首页首屏主推七宗罪测试；下方再放品牌、全部测试、小游戏入口 | `/` 的 Title、H1、首屏 CTA 都围绕 seven deadly sins test；其余内容是次级发现区 |
| D3 | 七宗罪与七美德各用独立题库 | 两套 14 题、两套结果；不是同一组答案的双轴计分 |
| D4 | 小游戏暂不实现；后续升级并单独做落地页 | 今天不做游戏逻辑、不做 `/games/` 收录页；首页保留游戏入口的预告态 |
| D5 | 视觉方向为时尚动漫风，参考 [adventwithfriend.com](https://adventwithfriend.com/) 的版式与交互气质 | 借用厚描边、奶油纸底、贴纸徽章、粗体字、硬边阴影；不复制其圣诞主题、插画、代码或文案 |
| D6 | 今天上线 | 首发范围限制为两页测试 + 信任页；其余全部后置 |
| D7 | 不做关键词量级判断，专注产品 | 不写 search volume / KD 目标，不拿数据当上线条件；不做外链计划 |
| D8 | P1 默认全部生效 | 免费、免注册、无支付、无广告；本地保存；英文；移动优先 |

**关于“双向结果”的解释（重要）：** 按 D3，两边不是同一套题的两种算法。实现为：

- 两个测试各自独立计分，各自有 7 个结果。
- 每个结果配一个**固定对应的另一侧**（例如 Wrath ↔ Patience），只作为内容配对和跨测试入口，不参与计分，也不宣称两边由同一组答案算出。
- 首页和七美德页的 Hero、结果页、FAQ、页脚都互链。
- 这种处理保留“人有一体两面”的产品叙事，同时不制造伪科学关联。

---

## 2. 目标用户与场景

### 2.1 受众

- 16–30 岁英文用户，全球（默认 US English），移动端优先。
- 想在 1–3 分钟里拿到一个可以自嘲、可以发给朋友、可以拿来起话题的结果。
- 对动漫、时尚、贴纸、塔罗、Y2K/亚文化审美有共鸣，但不需要是动漫迷。
- 已习惯 TikTok / IG Story / 群聊分享，不愿意注册账号，不愿意填邮箱。
- 略偏女性，但不做性别化文案，不把页面做成只有一种人才能代入。

### 2.2 核心场景

1. **搜索进入**：用户在 Google 搜 `seven deadly sins test`，落在一个能直接测的页面，而不是先读一篇长文。
2. **朋友分享**：在群聊看到“我测出来是 Wrath”，点进去，测完，把自己的结果发回去。
3. **情侣 / 同学互相拉人**：一个人测完，把另一侧测试或挑战链接发给对方，两边各测各的。
4. **二次游玩**：想再测另一个；或换一个答案组合再测一次。
5. **未来的小游戏**：以后官网首页的 Games 区能进入独立游戏落地页；今天不做。

### 2.3 用户不想要什么

- 不想注册、不想留邮箱、不想下载 App。
- 不想先读 1,500 词才看到测试。
- 不想被结果骂，也不想被结果哄。
- 不想被要求必须分享才能看结果。

### 2.4 产品要避免的误读

- 不是心理量表，不是宗教测验，不是恋爱咨询，不是道德评分。
- 不是“专家认证”的科学测试。用词里不出现 fake authority。
- 不把“sin”写成羞辱，不把“virtue”写成圣人标准，更不写成女性规训。

---

## 3. D0 范围与页面清单

### 3.1 今天上线（D0）的页面

| 路径 | 页面 | 是否索引 | 主要意图 | 备注 |
|---|---|---:|---|---|
| `/` | Seven Deadly Sins Test（首页，也是测试本体） | 是 | seven deadly sins test | Hero、互动测试、品牌区、全部测试、游戏入口、七个罪简述、FAQ |
| `/quizzes/7-heavenly-virtues-test/` | 7 Heavenly Virtues Test | 是 | 7 heavenly virtues test | 独立题库、独立结果、与首页互链 |
| `/about/` | About | 是（低优先级） | 品牌信任 | 只写用户能得到什么，不写内部目标 |
| `/contact/` | Contact | 是（低优先级） | 反馈 | 表单 + 直接邮箱兜底 |
| `/privacy/` | Privacy | 是（低优先级） | 信任 | 本地存储、分析、联系表单、AI 辅助美术说明 |
| `/terms/` | Terms | 是（低优先级） | 信任 | 娱乐性质、使用边界 |
| 404 | Not found | 否 | 恢复路径 | 带返回测试的 CTA |

**D0 不创建：** `/quizzes/` 测试列表页、`/games/`、任何单条游戏页、任何额外测试、博客、搜索结果页、独立 `/play/` 或 `/result/` 路由。

**索引策略：** D0 的可索引页面全部写进 sitemap（6 个 URL）；测试的答题状态、结果状态、Tie-break 状态都只存在于当前页面的 hash 状态里，不产生可索引 URL。

### 3.2 后续测试（按用户给定优先级，D0 不做）

| 阶段 | 路径 | 主要词 | 说明 |
|---|---|---|---|
| 2 | `/quizzes/love-language-test/` | love language test | 内页；独立题库；5 个结果形态 |
| 2 | `/quizzes/attachment-style-quiz/` | attachment style quiz | 内页；独立题库；4 个结果形态 |
| 3 | `/quizzes/us-president-quiz/` | us president quiz | 内页；不是首页；人物匹配结果 |
| 3 | `/quizzes/which-historical-figure-are-you/` | which historical figure are you | 内页 |
| 3 | `/quizzes/green-flag-quiz/` | green flag quiz | 内页；量小，不单独建首页 |
| 3 | `/quizzes/fourth-wing-dragon-quiz/` | fourth wing dragon quiz | 内页；粉丝测试，注意不使用官方 IP 素材 |
| 4 | `/quizzes/group-chat-role/` | what role are you in the group chat | 试水词；先做内页，等数据再决定是否主推 |
| 4 | `/quizzes/core-aesthetic-personality-quiz/` | core aesthetic personality quiz | 试水词；先做内页 |

这些页面必须：

- 每页独立主意图，独立 Title、Description、H1。
- 不复制 Mirrorplay 或其他站的题目、结果文案、图片。
- 用同一套站点外壳和视觉系统，但结果数量、题型可以不同；引擎不能写死 7 个结果。
- 每个新页面上线前仍走本 PRD 的 SEO、可访问性、内容与移动端验收。

### 3.3 小游戏（D4）

**今天不做。** 不在 `/games/` 创建空分类，不在 sitemap 放空页，不做“游戏即将上线”的可索引落地页。

- 首页 Games 区只做预告态：标题、短句、没有可点击的假页面。
- 后续每个游戏单独做落地页，路径为 `/games/<slug>/`。
- 第一个游戏上线前不建 `/games/` 总页；至少 2–3 个游戏再考虑总页。
- 每个游戏单独写 mini-PRD：搜索意图、玩法、单局时长、分享方式、无登录、无支付。
- 小游戏也不能用官方 IP 素材，不能伪造排行榜或分数。

### 3.4 明确不做

- 支付、结账、订阅、付费墙、广告、联盟链接。
- 账号、登录、数据库、云同步、排行榜、用户资料。
- 邮箱收集、newsletter、强制分享、分享解锁。
- 独立 comparisons、测试历史页、评论、UGC、社区、博客、多语言。
- 外链建设、投放、KOL 采购、邮件营销（按 D7 后置）。
- Google Analytics / Meta Pixel / 任何广告或社媒追踪像素；先用 Vercel Analytics + GSC。
- 使用 Mirrorplay 的页面、题目、结果文案、图片、代码。
- 官方影视 / 动漫 / 游戏 / 明星素材；真实品牌 logo；真人肖像。

---

## 4. 信息架构与导航

### 4.1 导航

**站点 Header（两页一致）：**

- 左：FunQuiz 字标（回 `/`）
- 中：`Tests`（到 `/#tests`）、`Games`（到 `/#games`）、`About`（到 `/about/`）
- 右：主 CTA `Take the test`（到当前页 `#quiz`）

**移动端：**

- 390px 内保留字标和主 CTA；Tests / Games / About 可折叠成菜单。
- 菜单不遮挡测试；打开/关闭可用键盘；Esc 可关。
- 触控目标 ≥ 44px。
- Header 不做重型固定条；如果固定，必须保证不遮挡输入与内容。

**Footer：**

- 字标 + 一句品牌短句。
- 链接：Seven Deadly Sins Test、7 Heavenly Virtues Test、About、Contact、Privacy、Terms。
- 小字：`For fun, not a diagnosis. Some illustrations are AI-assisted.`（具体措辞见 §8。）
- 版权年份。

### 4.2 首页 `/` 的信息顺序

1. Hero：H1、副标题、主 CTA、测试时长/问题数、信任短句、二次跨链、右侧/下方主视觉。
2. Quiz：同页开始的 14 题互动测试。
3. Brand band：品牌句 + 用户向短文案。
4. All tests：当前 2 个测试卡片；当前页面卡片标“You're here”，另一个可点。
5. Games：预告态；没有链接到空页。
6. How it works：三步说明。
7. The seven：七个罪的短解释，每个带固定对应的美德。
8. FAQ：8 个问答。
9. Footer。

> 顺序按 D2 的“首屏主推 → 下方品牌 / 全部测试 / 小游戏入口”落地；“How it works”和“七个罪”为 SEO 与理解服务，放在次级区域。

### 4.3 七美德页 `/quizzes/7-heavenly-virtues-test/` 的信息顺序

1. Hero：H1、副标题、主 CTA、信任短句、回首页测试的二次跨链。
2. Quiz：与首页不同的 14 题。
3. How it works：与首页不同措辞的三步。
4. The seven：七个美德的短解释，每个带固定对应的罪。
5. More tests：测试卡片（七宗罪、七美德）。
6. FAQ：8 个问答。
7. Footer。

### 4.4 互链矩阵（必须全部存在）

| 从 | 到 | 位置 |
|---|---|---|
| 首页 Hero | 七美德页 | 次要文字链 `Or take the 7 Heavenly Virtues Test` |
| 七美德页 Hero | 首页 | 次要文字链 `Take the Seven Deadly Sins Test` |
| 首页结果（任一罪） | 对应美德结果/测试 | 结果块中的 `The virtue that balances it` |
| 七美德结果（任一美德） | 对应罪的结果/测试 | 结果块中的 `The sin that tests it` |
| 首页 All tests | 七美德页 | 测试卡 |
| 七美德页 More tests | 首页 | 测试卡 |
| 两页正文 | 另一侧 | 至少 1 处自然上下文链接 |
| 两页 FAQ | 另一侧 | 至少 1 个跨链答案 |
| 两页 Footer | 另一侧 | 页脚文字链 |

锚文本必须是有描述性的英文（例如 `take the 7 Heavenly Virtues test`），不使用 `click here`。

### 4.5 路由与 URL 规则

- 全域用 `www`：`https://www.funquiz.lol`；apex `funquiz.lol` 308 到 `www`。
- 所有 URL 统一结尾斜杠；内部链接用绝对路径或站点根相对路径。
- 测试答题和结果**不生成新 URL**：用 `#quiz`、`#result-<axis>` 之类的 hash 状态；canonical 始终指回干净落地页。
- 不用 query 参数承载结果，避免重复收录。
- 404 必须返回 404 状态码，不返回 200 的软 404。

---

## 5. 页面规格

### 5.1 首页：Seven Deadly Sins Test

#### 5.1.1 SEO 字段（已按字数校对）

| 字段 | 值 | 长度 |
|---|---|---:|
| Title | `Seven Deadly Sins Test: Which of the 7 Are You?` | 47 |
| Meta description | `Find out which of the Seven Deadly Sins you are in 14 quick questions. Get a shareable result and the virtue that balances it. Free, no sign-up.` | 144 |
| H1 | `Seven Deadly Sins Test` | 22 |
| 主查询 | `seven deadly sins test` | — |
| 次查询 | `seven deadly sins quiz`、`which deadly sin are you`、`which of the seven deadly sins are you`、`7 deadly sins test` | — |
| Canonical | `https://www.funquiz.lol/` | — |
| OG image | `https://www.funquiz.lol/og/seven-deadly-sins-test.png`，1200×630 | — |

Title 默认不加品牌后缀；如果加，必须仍 ≤ 60 字符且不改变 hook 顺序。`og:site_name` 使用 `FunQuiz`。

#### 5.1.2 Hero（首屏）

用户可见文案：

- Eyebrow：`14 questions · about 2 minutes`
- H1：`Seven Deadly Sins Test`
- 副标题：`Pride or sloth? Pick the answer that sounds most like you and find out which of the seven sins fits. You'll also meet the virtue that balances it.`
- 主 CTA：`Start the test`
- 次要链接：`Or take the 7 Heavenly Virtues Test`
- 信任短句：`Free. No sign-up. No email.`

要求：

- 首屏（390px 与 1440px）内必须能看到 H1 和主 CTA。
- 主视觉是原创动漫风插画，位于 H1 右侧（桌面）或下方（移动）；移动端不得把 CTA 挤出首屏。
- 不把关键文字烘焙进图片；H1、CTA 必须是真实 HTML 文本。
- 首屏不放大段 SEO 文章；内容往下放。

#### 5.1.3 Quiz

- 同页内嵌，不跳转。
- 点 `Start the test` 后滚动到 `#quiz`，将焦点移到第一题。
- 14 道题；每题 4 个选项；无计时；可返回上一题。
- 进度显示 `Question X of 14` 与进度条。
- 如果前两名的分数相同，在第 14 题后显示 1 道 `Tie-break` 题；Tie-break 只含并列项。否则直接出结果。
- 结果触发后，将结果容器设为 `#result-<axis>`，把焦点移到结果标题。
- 详细计分与状态见 §6。
- 未选答案不允许前进；作答后自动前进，但 `Back` 始终可用。
- 只在浏览器本地保存进度，不发送答案到服务端。

#### 5.1.4 Brand band

- H2：`Everyone has a halo and a horn.`
- 正文：`Most of us just keep one in our pocket. Take a test, see which side turned up, and send it to the friend who will have opinions.`
- 视觉：字标 + 大号排版/小插画，不用“我们的使命”类句子。
- 不得写“we built this to…”、“our mission is to…”、“this site exists to…”。

#### 5.1.5 All tests

- Eyebrow：`All tests`
- H2：`Two ways to find out`
- 短句：`More tests are on the way.`
- 卡片：
  1. `Seven Deadly Sins Test` — `Which of the seven are you? Fourteen questions, one result, and a card worth sending.`
  2. `7 Heavenly Virtues Test` — `The other side of the list. A separate question bank, one result, and the sin that tests it.`
- 当前页卡片显示 `You're here`，不可重复点击到自身；另一张可点。
- 不出现空卡片或不存在的测试链接。

#### 5.1.6 Games

- H2：`The arcade is loading`
- 文案：`The first game is still loading. The tests are open in the meantime.`
- 视觉：进度条/像素小图标/贴纸即可。
- 无链接到 `/games/` 或任何不存在的页面。
- 不允许写“Coming soon”作为整页空的借口；它只是一个次级预告区。

#### 5.1.7 How it works

- H2：`How the test works`
- 三步：
  1. `Pick the answer that fits closest. Fourteen questions, no timer.`
  2. `The test counts how often each of the seven shows up in your answers.`
  3. `You get the winner, a short read, the virtue that balances it, and a card to send.`
- 三步用编号贴纸/卡片，不用假统计数据。

#### 5.1.8 The seven deadly sins, briefly

- H2：`The seven deadly sins, briefly`
- 7 个 H3 卡片，每个包含：名字、1 句描述、固定配对：
  - Pride — `The need to be right, seen, or both.` / `Paired with Humility`
  - Greed — `The urge to keep every option open, including the ones you don't need.` / `Paired with Charity`
  - Lust — `The appetite for the spark.` / `Paired with Chastity`
  - Envy — `The habit of watching what someone else has.` / `Paired with Kindness`
  - Gluttony — `The love of a little more.` / `Paired with Temperance`
  - Wrath — `The fast response to unfairness.` / `Paired with Patience`
  - Sloth — `The talent for putting it off, beautifully.` / `Paired with Diligence`
- 卡片不链接到结果状态；只展示罪名、短释义和固定配对，避免把结果内容做成可点击的假结果。结果只能由答题产生，或通过结果分享链接里的 hash 显示。

#### 5.1.9 FAQ

- H2：`Seven Deadly Sins Test FAQ`
- 8 个问答，做成可展开的 `<details>` 或等价无障碍折叠组件。
- 问题清单见 §8.4；所有答案可见于源码，不靠 JS 生成。
- 至少有 1 个答案跨链到七美德测试。
- 不放 `HowTo` 或无关 schema。

#### 5.1.10 首页正文厚度

- 除 quiz 选项文本外，至少 900 个英文单词的独有正文（Hero、How it works、品牌、测试说明、七个罪、FAQ 等合计）。
- 不重复 Mirrorplay 或其他站点的段落。
- 关键词自然出现；不堆砌；不为凑字数复制段落。

### 5.2 内页：7 Heavenly Virtues Test

#### 5.2.1 SEO 字段

| 字段 | 值 | 长度 |
|---|---|---:|
| Title | `7 Heavenly Virtues Test: Which Virtue Are You?` | 46 |
| Meta description | `Take the 7 Heavenly Virtues test and find out which virtue leads your life. 14 quick questions, a shareable result, and the shadow sin that tests it.` | 149 |
| H1 | `7 Heavenly Virtues Test` | 23 |
| 主查询 | `7 heavenly virtues test` | — |
| 次查询 | `seven heavenly virtues test`、`7 heavenly virtues quiz`、`seven heavenly virtues quiz`、`which heavenly virtue are you` | — |
| Canonical | `https://www.funquiz.lol/quizzes/7-heavenly-virtues-test/` | — |
| OG image | `https://www.funquiz.lol/og/7-heavenly-virtues-test.png`，1200×630 | — |

#### 5.2.2 Hero

用户可见文案：

- Eyebrow：`14 questions · about 2 minutes`
- H1：`7 Heavenly Virtues Test`
- 副标题：`Kindness, patience, humility, or one of the other four. Answer 14 questions to see which virtue shows up most in your life, and which sin pushes against it.`
- 主 CTA：`Start the test`
- 次要链接：`Take the Seven Deadly Sins Test`
- 信任短句：`Free. No sign-up. No email.`

要求与首页相同：首屏看到 H1 与 CTA；独立插画；不与首页共用一模一样的文案。

#### 5.2.3 Quiz

- 独立 14 题、独立 7 轴、独立结果；不能照抄首页题目或把首页答案反相。
- 其余交互与 §5.1.3 相同。
- 结果后可点击 `Take the Seven Deadly Sins Test`。

#### 5.2.4 How it works

- H2：`How the test works`
- 措辞与首页不同，例如：
  1. `Pick the answer that sounds most like you. There are no trick questions, only the ones you'd actually pick.`
  2. `The test adds up how often each of the seven virtues turns up in your answers.`
  3. `You get one virtue, the sin that tests it, and a card to send to someone who needs to see it.`

#### 5.2.5 The seven heavenly virtues, briefly

- H2：`The seven heavenly virtues, briefly`
- 7 个 H3 卡片：
  - Humility — `The confidence that doesn't need a microphone.` / `Paired with Pride`
  - Charity — `The instinct to share the load.` / `Paired with Greed`
  - Chastity — `The choice to go all in on one thing.` / `Paired with Lust`
  - Kindness — `The habit of making room.` / `Paired with Envy`
  - Temperance — `The skill of enough.` / `Paired with Gluttony`
  - Patience — `The ability to let the answer take its time.` / `Paired with Wrath`
  - Diligence — `The joy of finishing the thing.` / `Paired with Sloth`
- 不得把这套 virtues 写成“好女孩守则”或宗教训诫。

#### 5.2.6 More tests + FAQ

- H2：`More tests`，至少显示两张卡片（七宗罪、七美德），当前页标 `You're here`。
- FAQ 8 问，问题清单见 §8.4；至少 1 个答案跨链回首页。
- 正文厚度至少 900 英文单词；独立文案。

### 5.3 信任页与 404

- **About**：只写用户能得到什么；150–250 词；不写公司/团队目标；带一个测试 CTA。
- **Contact**：message 必填、email 可选；说明去向；直接邮箱兜底；不要承诺“24 小时内回复”。
- **Privacy**：本地存储、分析、联系表单、AI 辅助美术、无账号/无支付；清楚说明如何清除本地数据。
- **Terms**：娱乐性质、不是专业建议、年龄限制（13+）、可接受使用、知识产权、无结果保证。
- **404**：返回首页/开始测试两个入口；返回 404 状态码；不显示站点默认错误。
- 这些都是可索引页面，但优先级低于两个测试页。

---

## 6. 核心测试规格

### 6.1 题目与计分

**两个测试都采用同一套引擎规格，但内容完全独立。**

| 项 | 规格 |
|---|---|
| 题量 | 14 道选择题 |
| 选项 | 每题 4 个，单选 |
| 结果 | 7 个主结果 |
| 分数 | 每个选项 2 分；只给该选项对应的 1 个轴加分 |
| 映射平衡 | 整套题 56 个选项中，每个轴恰好出现 8 次；每题 4 个选项对应 4 个不同轴 |
| 平局 | 前两名同分时，显示 1 道 Tie-break 题，只列并列的轴；选中者 +1，随后出结果 |
| 结果计算 | 最高分唯一者胜出；不显示百分比、排名或“你有多 X” |
| 平衡性测试 | 随机答案模拟必须覆盖全部 7 个结果；单元测试验证每个结果可达、每个轴出现次数、每题不重复轴 |
| 保存 | 答题状态本地保存；刷新可续答 |
| 不发请求 | 答案不上传，不需要后端 |
| 无障碍 | 选项是真正的按钮/单选控件；可用键盘；可回退；结果焦点管理 |

#### 6.1.1 首页轴和配对

| Sin | 结果名（工作名） | 固定配对 Virtue |
|---|---|---|
| Pride | The Headliner | Humility |
| Greed | The Collector | Charity |
| Lust | The Spark | Chastity |
| Envy | The Side-Eye | Kindness |
| Gluttony | The Extra | Temperance |
| Wrath | The Matchstick | Patience |
| Sloth | The Soft Life | Diligence |

#### 6.1.2 七美德轴和配对

| Virtue | 结果名（工作名） | 固定配对 Sin |
|---|---|---|
| Humility | The Quiet Flex | Pride |
| Charity | The Open Hand | Greed |
| Chastity | The All-In | Lust |
| Kindness | The Soft Landing | Envy |
| Temperance | The Steady Hand | Gluttony |
| Patience | The Slow Burn | Wrath |
| Diligence | The Maker | Sloth |

结果名是工作名，最终需通过 voice QA；不能测试中暴露选项到轴的映射。

### 6.2 题目写作规则

- 用第二人称、现代英语、具体生活场景（群聊、聚会、约会、同事、室友、计划）。
- prompt 约 8–16 词；选项约 3–10 词。
- 4 个选项都必须“像人”，不能是“一个正确答案 + 三个坏人选项”。
- 不出现“你是一个糟糕的人”式选项；不涉及创伤、自伤、暴力、成瘾、性行为细节。
- 不包含任何真实品牌、名人、影视/动漫 IP。
- 不直接标明 sin / virtue 名称；不把题目写成“测试式道德选拔”。
- 顺序固定；不要每次刷新随机；不要重复同一脚本。
- 题目和结果不得抄 Mirrorplay 或其他站。
- 每题 4 个选项对应 4 个不同轴；整套每个轴出现 8 次。
- 题目不得写成“测试式心理诊断”；内容保持 playful。
- 题目语言保持 US English。

**示例（首页）**

> A friend gets the promotion you wanted. Your first thought is:
>
> - `What did they do that I didn't?` → Envy
> - `I would have done it better.` → Pride
> - `How much is the raise?` → Greed
> - `I need a treat to recover.` → Gluttony

**示例（七美德）**

> Your friend is late again, and you're already at the restaurant. What do you do?
>
> - `Save their seat and text them the menu.` → Kindness
> - `Order something for both of you.` → Charity
> - `Give them ten minutes and let it go.` → Patience
> - `Pick a quiet table and wait.` → Temperance

> 最终题目必须改写、扩写为 14 道真实内容；示例只用于锁定语气和映射方式。

### 6.3 Tie-break 规则

- 只在第一名同分时出现。
- 题面：`One quick tie-breaker. Which of these is more you?`
- 选项：只显示并列的轴，每个选项用该轴的 1 句短描述。
- 选中者 +1；结果唯一。
- Tie-break 不计入 14 题进度；页面显示 `Tie-break`。
- 测试要模拟大量随机作答，确认没有无法打破的平局或缺失结果。

### 6.4 结果页

每个结果至少包含以下字段：

- 轴标签（例如 `Your sin: Wrath` / `Your virtue: Kindness`）。
- 结果名（例如 `The Matchstick`）。
- 1 句钩子。
- 70–110 词的结果描述：先具体行为，再一句“代价/提醒”，最后一句行动建议；不是判决。
- 3 个简短 trait 标签。
- 固定对应的另一侧：`The virtue that balances it: Patience` / `The sin that tests it: Envy`，可点。
- `Take the [other test]` 跨链。
- Share 区（见 §6.5）。
- 小字 `For fun, not a diagnosis.`（或与全站一致的短句）。

**结果示例（Wrath）：**

> **Wrath — The Matchstick**
>
> You don't simmer. You light up. Someone cuts the line, takes credit for your idea, or says "calm down," and you're already answering. The heat usually points at something unfair, which is why people trust you when it matters. The trouble is that the fast version of you gets heard louder than the fair version, and people remember the spark longer than the reason. You don't need to feel less. You need a second between the spark and the sentence.
>
> `Fast fuse` · `Fairness radar` · `No filter`
>
> The virtue that balances it: **Patience**

**结果示例（Kindness）：**

> **Kindness — The Soft Landing**
>
> You notice what people need before they say it. That might look like saving them a seat, remembering the thing they were worried about, or giving them a way out of a bad story. You don't make a show of it, which is why people trust you. The catch is that being the soft place can make you forget to ask for one. One honest "I need a minute" doesn't undo the kindness. It keeps you around long enough to keep giving it.
>
> `Notices everything` · `Makes room` · `Low key`
>
> The sin that tests it: **Envy**

### 6.5 分享与结果链接

- 结果 URL 用 hash：`https://www.funquiz.lol/#result-wrath`；七美德页用 `/quizzes/7-heavenly-virtues-test/#result-kindness`。
- hash 只用于恢复页面状态；canonical 始终是干净 URL。
- 分享方式：
  - `Share`（Web Share API；不支持时显示复制链接）
  - `Copy link`
  - `Copy caption`
  - `Download 1:1`
  - `Download 9:16`
  - `X`
  - `Pinterest`
- 分享文案示例：
  - `I got Wrath, The Matchstick, on the Seven Deadly Sins Test. I have questions.`
  - `I got Kindness, The Soft Landing, on the 7 Heavenly Virtues Test. The sin that tests me? Envy.`
- 卡片渲染必须等字体加载完；生成期间禁用按钮并显示状态。
- 不强制分享才能看结果；不把分享按钮做成假按钮。
- 1:1 / 9:16 卡片包含：结果名、罪/美德标签、配对项、站名/URL、结果色；不包含用户姓名或任何个人信息。
- 分享卡是本地生成并用浏览器下载，不上传服务器。
- 社媒分享使用原生 intent URL；Pinterest 用静态 OG 图或可用的图片 URL，失败时保留复制/下载。
- `share` 事件要记录方法，但不记录分享文本。

### 6.6 本地状态与回流

- localStorage 键带版本：例如 `funquiz.quiz.v1.<slug>`。
- 每次作答后保存答案与当前位置；刷新后显示 `Continue`，不自动跳过。
- 完成后的结果可本地恢复；允许 `Retake` 和 `Clear local data`。
- localStorage 不可用或不支持时，测试仍可在内存中完整走完。
- 通过 hash 进入有效结果时，直接显示结果；无效 hash 忽略并回到测试初始状态。
- 不做账号、跨设备同步、公开主页、历史曲线。

---

## 7. SEO 执行规范

### 7.1 页面意图

| 页面 | 意图 | 必须满足 | 不能做 |
|---|---|---|---|
| `/` | 找 `seven deadly sins test` 的用户要立刻测 | 首屏 H1 + Start；测试在页内；结果可分享 | 把首页做成品牌聚合页；用另一页抢主词 |
| 七美德页 | 找 `7 heavenly virtues test` 的用户要独立测试 | 独立题库；H1 匹配；与七宗罪页互链 | 复制七宗罪题后反相；把结果写成“科学准确” |
| 未来内页 | 各自词 | 一页一意图；独立题目与结果 | 批量复制同一套模板文案；关键词堆砌 |

### 7.2 必须项

- 每页唯一 Title、Description、H1、canonical。
- 每页至少一个 FAQ 区；FAQ 与 FAQPage schema 一致。
- 每页至少 900 英文单词独有正文。
- 首页 A 到七美德页、七美德页 A 到首页（Hero/结果/FAQ/页脚）。
- 七美德页有 BreadcrumbList；首页可附 WebSite schema。
- OG/Twitter card：Title、Description、1200×630 图片、`og:site_name`。
- 图片有 alt、有 width/height；关键 LCP 图不懒加载，非首屏图懒加载。
- 全部图片本地；字体本地/自托管；不远程热链。
- `robots.txt` 允许抓取并指向 sitemap。
- sitemap 只含 canonical、可索引页；最后修改日期来自构建。
- 404 正确状态码。
- `lang="en"`；不设 hreflang。
- 不生成 query/hash 的结果页给搜索引擎；canonical 保持干净。
- 不使用 `noindex` 在核心测试页。
- 页面无 `aria-hidden` 的关键内容、无隐藏关键词。

### 7.3 文案与关键词规则

- 精确主词出现在 H1、Title 和第一屏/第一段自然文案中；不要在全页机械重复。
- 关键词必须放在通顺句子里；不允许把 `seven deadly sins test` 硬塞成句子。
- Title 用问题式 hook 捕获 CTR；Description 写清结果与时间，有 CTA。
- H2/H3 用真实用户问题和小标题；不要为了 LSI 造标题。
- 不用“best/accurate/真实测试/专家认证”或“only X%”表述。
- 不做关键词数据承诺、不做排名保证。
- 不创建 `keyword` meta；不堆砌同义词。
- 英文优先 US；不混用英英拼写。
- SEO 文案必须通过 §8 的 voice QA；不能为了关键词牺牲自然度。

### 7.4 上线后 SEO 动作（不做外链）

1. 部署后检查生产域名 200、canonical、robots、sitemap、404、OG 图。
2. Google Search Console 验证域名资源；提交 sitemap；查看页面是否被索引。
3. 3–6 周后查看两个主词及自然变体的 impressions/position；记录但不以此阻断产品（按 D7）。
4. 不做买链、目录批量提交、社媒群发、付费投放；外链是后续运营工作，不在本 PRD 范围。
5. 不把 7 天曝光当结论；也不为了排名重写已满足意图的页面。

---

## 8. 文案与内容规范

### 8.1 Voice

**一句话：像一个反应快、会玩、但不刻薄的朋友。**

- 用 `you` 和短句；具体场景多，空泛形容词少。
- 可以好笑，但不靠羞辱、刻板印象、身材/性别/阶层笑话。
- 结果写行为，不写“你本质上是个坏人”；不判道德。
- 允许一点现代口语，但不强行用网络热词；不使用 `bestie`、`slay`、`it's giving`、`delulu` 这类很快过时/很容易像营销号的话。
- 结果有“代价/提醒”，不是夸夸或占星。
- 每一个结果都能被另一个平等的人拿来开玩笑，不构成攻击。
- 文案里不出现内部术语：conversion、traffic、funnel、content strategy、SEO、audience、retention、KPI、user acquisition。
- 不出现 `we built this to…`、`our mission is to…`、`this site exists to…`、`the goal of this site is…`。
- 用户不需要知道“这个项目是干什么的”；只需知道“点哪里开始”和“我会得到什么”。

### 8.2 反 AI 味道检查（发布前逐页过）

| 不要 | 改成 |
|---|---|
| `Embark on a journey of self-discovery.` | 具体动作：`Pick the answer that sounds most like you.` |
| `Unlock your true self.` | `You'll get which of the seven fits, in two minutes.` |
| `In today's fast-paced world...` | 删除 |
| `It's not just a test. It's an experience.` | 删除 |
| `Whether you're an angel or a devil...` | 改成具体的人话 |
| `This quiz is meticulously designed to...` | 不出现在用户可见文案 |
| 每段都三连排比、堆三形容词 | 删到一句能站住的 |
| 大量破折号/省略号当装饰 | 用句号和逗号 |
| 空泛的 `vibes`、`energy`、`universe`、`manifest` | 用具体行为/场景 |
| 伪百分比、伪用户数、伪科学 | 不写 |
| 读起来像 therapist 的诊断 | 写成朋友读到的第一反应 |

**自检动作：**

- 朗读一遍；如果像广告公司提案，删。
- 找出任何可以原封不动放到其他结果里的句子，删。
- 找出所有抽象名词；能换成具体场景就换。
- 如果关键词让句子不自然，先改句子，再决定是否需要这个词。
- 结果如果可以用“你太棒了/你就是天才”替代，说明不够具体。
- 不允许 raw AI 文案直接上线；必须有人做 voice edit。
- 上线前至少一轮英文母语或同等水平的 line edit，并做一次朗读检查。

### 8.3 用户可见文案的红线

- 不写“为 SEO”“为流量”“为变现”“为增长”“为数据”。
- 不写“专家团队研究”。
- 不写“科学证明”。
- 不写“100% accurate”。
- 不写“我们的使命/愿景/价值观”。
- 不写“这个测试 helps users understand themselves”这种第三人称产品说明。
- 不写“未成年人禁止”（除非 Terms 的年龄限制）；不要以年龄作营销噱头。
- 不写用户邮箱/账号是必须的。
- 不用宗教恐吓：“你会下地狱”“你会被惩罚”。
- 不把 Lust 写成性羞辱；不把 Chastity 写成贞操规训。
- 不假设用户的性别、性取向、关系状态。

### 8.4 FAQ 题目清单

**首页（8 问）：**

1. What is the Seven Deadly Sins test?
2. How many questions are in the test?
3. What do I get at the end?
4. Is this test religious?
5. Is the result actually accurate?
6. Do I need to sign up or give my email?
7. Can I share my result?
8. What is the balancing virtue?

**七美德页（8 问）：**

1. What are the 7 heavenly virtues?
2. How is this different from the Seven Deadly Sins test?
3. How many questions does the test have?
4. What do I get at the end?
5. Is this test religious?
6. Is the result actually accurate?
7. Do I need to sign up or give my email?
8. What is the sin that tests a virtue?

答案要求：每答 25–60 词；直接、具体、自然；至少一条答案里出现跨链；不堆关键词。第 4 个问题（准确性）必须明确“娱乐、不是心理诊断/宗教裁决”。

### 8.5 文案层级

- H1 只有一个；H2 为页面大段；H3 为结果/卡片/FAQ 问题。
- CTA 用动词：`Start the test`、`Take the other test`、`Share this result`、`Copy link`。
- 每段尽量 ≤ 3 句；移动端可读。
- 标题用 Title Case；正文用 sentence case；品牌使用 `FunQuiz`。
- 英文缩写用 U.S. 风格（例如 `7` 作为标题里的数字，正文中 `seven` 自然使用）。
- 数字统一：题量用 `14`；七宗罪/七美德用 `7` in product names, `seven` in plain prose.

---

## 9. 视觉方向

### 9.1 参考与取舍

参考站：[adventwithfriend.com](https://adventwithfriend.com/)（2026-12-18 检查）。

**借用：**

- 奶油纸底色 + 细点阵/纸纹，暖、轻、像印刷小物。
- 2.5–3px 深色描边 + 4–7px 硬边投影，卡片和按钮像贴纸。
- 大号、紧凑的 display 字；标题有压迫感，但正文轻。
- 胶囊按钮、贴纸徽章、圆角卡片、手绘感的图标。
- 首屏“左边承诺 + 右边主视觉 + 明确表单/CTA”的清晰结构。
- FAQ 用纸卡/折叠条，长内容有呼吸感。
- 页面往下有“How it works / What's inside / FAQ / closing CTA”的节奏。

**不要借：**

- 圣诞树、日历、门、礼物盒等节日主题。
- 其 logo、插画、角色、文案、具体 CSS/组件实现。
- 其 Stripe/支付/账号/分享日历逻辑。
- 其“免费+升级”混合语气。
- 纯复刻配色和字体到毫无新意的程度。

### 9.2 本项目的视觉定义

**方向名：Cream-paper anime zine（奶油纸底 × 时尚动漫）。**

即：参考站的贴纸/印刷版式 + 原创动漫人物时装插画；年轻人、杂志感、暗色线条、强色块；不是通用 SaaS，不是甜美粉色泡泡，不是暗黑哥特。 

### 9.3 色彩

| Token | 建议值 | 用途 |
|---|---|---|
| `--paper` | `#FFF6EA` | 页面底色 |
| `--paper-2` | `#FDECD5` | 次级色块/纸纹 |
| `--ink` | `#1C1630` | 文字、描边、投影 |
| `--ink-2` | `#4D4766` | 次级文字 |
| `--berry` | `#C8283F` | 主 CTA / 品牌重点 |
| `--berry-dark` | `#A81D33` | hover/deep |
| `--gold` | `#FFC93C` | 贴纸/高亮 |
| `--mint` | `#1F9D6B` | 辅助强调（注意对比度） |
| `--white` | `#FFFFFF` | 卡片 |

结果卡 7 色（卡片上始终用深色文字、配标签，不只靠颜色区分）：

| 轴 | 底色 |
|---|---|
| Pride | `#B9A4FF` |
| Greed | `#FFD24A` |
| Lust | `#FFB7C9` |
| Envy | `#9CE0C2` |
| Gluttony | `#FFB067` |
| Wrath | `#FF6B6B` |
| Sloth | `#9CC9FF` |

规则：

- 主色不能只靠渐变；不使用通用蓝紫渐变、玻璃拟态。
- 文本/背景对比度达到 WCAG AA；按钮、边框、链接、焦点都要检查。
- 图表/结果/晋级不只用颜色传达；有文字标签。
- 纸纹/点阵用 CSS 或本地 SVG，不用远程图片。
- 深色模式不做首发；不因暗色模式拖慢上线。

### 9.4 字体

- Display：**Bricolage Grotesque**（OFL；自托管）。
- Body：**DM Sans**（OFL；自托管）。
- 手写注记：**Caveat**（OFL；自托管，限少量 annotation）。
- 不加载远程 Google Fonts；不加载大量字重；只 preload 首屏需要的 display 字体。
- 标题可紧、粗细高；正文可读、行高充足；不要全站使用 display 做长文。

### 9.5 版式与组件

- 最大内容宽度约 1100–1200px；文本列 68–78ch。
- Hero 两栏（文案/视觉）；390px 单栏，主 CTA 不落到首屏以下。
- 圆角 18–28px；硬边阴影 `4px 4px 0 var(--ink)`；按钮胶囊形状。
- 组件：Header、Footer、StickerBadge、ChunkyCard、QuizShell、OptionButton、ProgressBar、ResultPanel、ResultCard、ShareBar、FaqCard、TestCard、ArcadeTeaser、BrandBand。
- FAQ 用手风琴/`details`；在 390px 可读。
- 卡片布局避免“sanitized SaaS 三列卡片”感；用贴纸大小、倾斜、编号、色块制造编辑感。
- 不自动播放视频/音频；不弄全屏 cookie 墙；不做强制弹窗。

### 9.6 插画与动漫实现

**要做：**

- 两个 Hero 主视觉：七宗罪（一个带光环和小角的角色）与七美德（一个光环/暖色角色）；原创，非现有角色。
- 7 个罪 + 7 个美德的小图标/贴纸（可 SVG/本地绘制；不必每个都画全身人物）。
- 角色按“年轻成人”处理，完整着装，时装 editorial 姿态；不使用儿童化身体或性化姿势。
- 动作、表情、服装、配色要有“时尚”感：外套/层次/配饰/态度；不是普通学生头像。
- 厚描边、赛璐璐式阴影、有限色盘；背景可以有星星、纸片、贴纸、漫画速度线。
- 画风一致性；两个人物的线条粗细/阴影一致。

**不要：**

- 不描摹/仿冒具体动漫角色、艺人、品牌。
- 不用真实服装/品牌 logo。
- 不在图里生成要阅读的文字（由 HTML 负责）。
- 不用裸体、性化、暴力、血腥、毒品、酒精、吸烟。
- 不把 Lust 画成明显的性暗示；用“火花/火焰/心动”的符号即可。
- 不用未授权的“in the style of [living artist]”。
- 不用真实宗教符号做嘲弄；光环/角作为流行文化视觉语汇。

**AI 图像规则：**

- 允许 AI 辅助生成，但必须逐张检查：手指、脸、眼睛、文字伪影、线条连贯、服装结构。
- 不合格就重生成；不把半成品放上线。
- 图片内不生成文字/logo；所有标题在 HTML。
- 在 footer/privacy 注明 `Some illustrations are AI-assisted.`（或同义自然英文）。
- 记录每张图的 prompt、来源、日期；不生成与真实人物相似的脸。
- 如生成失败，做 CSS/SVG 贴纸式主视觉兜底；不能用 stock 摄影或通用 SaaS 插画蒙混。

### 9.7 动效与无障碍

- 只做轻量：按钮抬起、答案切换、结果卡翻入、少量纸屑/星星。
- `prefers-reduced-motion: reduce` 时移除位移/弹跳/自动滚动。
- 不使用闪烁、自动播放、滚动劫持。
- 键盘焦点清晰；skip link；焦点顺序合理；结果出现时焦点移到结果标题。
- 触控目标 ≥ 44px；正文/UI 对比度 ≥ 4.5:1 / 3:1；字号可 200% 缩放。
- 所有图有 alt；装饰图有 `alt=""`；表单有 label；菜单可 Esc 关闭。
- 不允许 hover-only 的关键操作。

---

## 10. 技术实现

### 10.1 栈与仓库

- Astro 静态站 + TypeScript；CSS 变量 + 组件样式；尽量零额外运行时。
- 部署：Vercel，Git 集成；输出 `dist`。
- 新仓库（不是 Mirrorplay）；项目路径 `D:\CH项目\funquiz`。
- Node v26（当前机器）。
- 本地模板库没有 anime 风格包；如果使用模板库，不要用不相关的风格包冒充，按 §9 的 token 与组件实现自定义风格层。
- 环境变量：
  - `PUBLIC_SITE_URL=https://www.funquiz.lol`
  - 分析：Vercel Analytics 或等价 cookieless 方案；若未启用，页面仍正常工作。
  - `CONTACT_EMAIL`（默认 `yeluqi720@gmail.com`）
  - `PUBLIC_FEEDBACK_FORM_ENDPOINT`（可选，默认 FormSubmit）
- 密钥只进 `.env.local` 与 Vercel 环境变量；进代码库的只有 `.env.example`。
- 不引入数据库/认证/支付 SDK/远程字体/重型动画库。

### 10.2 数据模型（建议）

```ts
type AxisId = string;

type QuizOption = {
  text: string;
  axis: AxisId;
};

type QuizQuestion = {
  prompt: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
};

type QuizResult = {
  axis: AxisId;
  label: string;      // sin / virtue name
  name: string;       // result title (e.g. The Matchstick)
  hook: string;
  summary: string;
  traits: [string, string, string];
  counterpartAxis: AxisId;
  color: string;
  shareLine: string;
};

type Quiz = {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  axisCount: number;
  questions: QuizQuestion[];
  results: QuizResult[];
  crossTestSlug: string;
  faqs: { question: string; answer: string }[];
};
```

校验规则：

- `axisCount === 7`（本轮两页；未来引擎可改为可变）。
- 每题 4 个不同轴。
- 56 个选项中每轴出现 8 次。
- 每个结果都能由某种答案组合达到。
- 每个结果都有对应的固定配对；配对必须双向。
- 无重复题、重复选项、缺失字段。
- 结果名称、share line 不与 Mirrorplay 相同。

### 10.3 计分引擎

- 输入：14 个选项的 axis。
- 输出：每轴分数、唯一最高轴、Tie-break 信息。
- 用 `node:test` 或等价轻量框架覆盖：
  - 单轴全选 → 对应唯一结果；
  - 均匀选择 → 可达分布；
  - 构造平局 → Tie-break；
  - 随机模拟（如 100,000 次）→ 7 个结果全部出现；
  - 每个轴的选项覆盖次数；
  - 跨测试不存在共享题。
- 不把结果写入服务端；不把答案发射到第三方。
- 不使用百分比/排名；不要用“92% you”这种伪精确。

### 10.4 路由与页面渲染

- 静态生成 `/`、`/quizzes/7-heavenly-virtues-test/`、`/about/`、`/contact/`、`/privacy/`、`/terms/`、404。
- 测试页的静态 HTML 必须包含 Hero、正文、FAQ、H2/H3、schema；JS 仅增强互动。
- 没有 JS 时：能读内容；显示 `Turn on JavaScript to take the test.` 的 `noscript` 提示。
- 结果状态：hash 驱动，客户端恢复；无独立 URL。
- 不创建 `/quizzes/seven-deadly-sins-test/`；首页自身是七宗罪页面，避免重复。
- 不创建 `/games/` 或 `/quizzes/` 空页。

### 10.5 分享卡

- 使用本地 Canvas 或 SVG → PNG，不依赖服务端。
- 1:1 与 9:16 两种比例；尺寸如 1080×1080、1080×1920；含安全区。
- 字体加载完成后再渲染；失败时给文本兜底。
- 文件名：`funquiz-<quiz>-<axis>-1x1.png`、`...-9x16.png`。
- 卡片上不出现真实姓名、邮箱、头像或任意用户输入。
- 不上传分享图；不记录下载图片。
- 卡片含 `www.funquiz.lol`；不含二维码（首发不需要）。
- 屏幕预览与下载同源，避免“预览和实际不一样”。

### 10.6 分析

- 仅用 cookieless/Vercel 类分析（如可用）；不装 GA4/Meta Pixel/广告像素。
- 事件：`quiz_start`、`quiz_complete`、`result_view`、`share_open`、`share_method`、`card_download`、`cross_test_click`、`retake`、`faq_open`、`local_data_clear`。
- 不记录答案内容、邮箱、自由文本、IP（由平台默认行为决定，不要额外上送）。
- `quiz_complete` 带 quiz slug、result axis（非 PII）即可；不记录每题明细。
- 数据非必要不阻塞测试；页面在无分析时仍完整可用。

### 10.7 Contact 表单与隐私

- Contact 页默认用 FormSubmit（或等价静态表单服务）提交到 `CONTACT_EMAIL`；带 `_subject`、`_template`、`_next`、`_honey` 等常见防垃圾字段。
- 字段：message 必填，email 可选；不要求姓名/账号。
- 发送带来源站点字段（site name/url/source page），收件人能看出从哪里来。
- FormSubmit 首次提交需激活；未激活前**不能**声称“表单已上线/能收信”；页面可以保留直接邮箱兜底。
- 提交成功后用 `?sent=1` 显示成功；不能伪造成功态。
- Privacy 页必须说明：本地存储、分析、联系表单第三方、AI 辅助美术、清除本地数据的方法。
- Privacy/Terms 需人工审阅；本 PRD 不构成法律意见。
- 如 owner 改收件邮箱，必须明确指示；默认保留 `yeluqi720@gmail.com`。

### 10.8 性能与浏览器

- LCP 目标 ≤ 2.5s（移动 4G/近似）；CLS ≤ 0.1；INP 尽量 < 200ms。
- 首屏 JS ≤ 150KB gzip；CSS ≤ 60KB；Hero 图 ≤ 350KB；首屏最多预加载当前 hero。
- 所有图片带 width/height/aspect-ratio；非首屏懒加载；优先 AVIF/WebP，保底 JPEG。
- 自托管字体；只加载需要的子集/字重。
- 不引入远程字体/图片/脚本；分析尽量延迟加载。
- 支持最新两代 Chrome/Safari/Firefox/Edge；iOS Safari 16+；移动端优先。
- 不用 IE；不做 PWA；不做 service worker。

### 10.9 测试

- 单元：quiz 数据校验、计分、Tie-break、结果可达、分享 URL、去重题目。
- 浏览器（Playwright 或等价）：
  - 390 × 844 与 1440 × 1000。
  - 完整走完首页与七美德页各一遍。
  - 刷新续答；返回上一题；结果 hash；重测；清数据。
  - 分享卡生成/下载；native share 不支持时的降级。
  - FAQ 展开；键盘操作；无横向溢出；无 console error。
  - 404；不存在的测试路径。
- SEO 检查：每页唯一 Title/Description/H1；canonical；sitemap；robots；schema 有效；OG 图；H1 唯一；无 noindex 核心页。
- 可访问性：键盘、焦点、对比度、alt、reduced motion、200% zoom。
- 内容：voice QA、无 placeholder、无 AI tells、无内部术语。
- 构建：`npm run typecheck`、`npm test`、`npm run build`（以项目实际脚本为准）全部通过。
- 上线后冒烟：首页/七美德/About/Contact/Privacy/Terms 200；404 404；canonical、robots、sitemap、OG、分享、结果全部验证。

### 10.10 部署与回滚

- 不跑通构建不部署；不把 `.env`/密钥/草稿内容带进仓库。
- 部署前 canonical 必须指向生产域名；sitemap/robots 可达。
- 默认 Vercel Git 集成；`PUBLIC_SITE_URL` 在 Production/Preview 配置。
- `www` 永久重定向到 apex。
- 部署后把域名、仓库、部署方式、DNS、回滚命令、GSC 资源名、最后验证日期写入项目 README。
- 回滚：Vercel 上一个 production deployment，或 revert 部署 commit 后重推。
- 不在没有任何验证的情况下宣布“已上线”。

---

## 11. 今天（D0）上线计划

### 11.1 范围

**今天只交付：** 首页七宗罪测试、七美德测试、About/Contact/Privacy/Terms、404、基础分享、搜索与 sitemap。  
**今天不交付：** 其余测试、Hub 页、任何小游戏、游戏总页、邮箱订阅、账号、广告、支付。

### 11.2 时间块（从开工起算）

| 时段 | 动作 | 产出 |
|---|---|---|
| T+0–1h | 确认工作品牌/域名；注册/配置域名；设置 Vercel 与 GSC；建立新仓库 | 可部署的空壳 + 生产域名 |
| T+1–3.5h | 写两套 14 题、14 个结果、页面正文、FAQ、法律页文案；做 voice edit | 两页可构建内容 |
| T+3.5–6h | 搭页面、组件、计分、本地状态、分享卡；落视觉 token | 本地完整可玩 |
| T+6–7h | 生成并审核 2 张 Hero + 14 个图标/贴纸；生成 OG | 视觉资产 |
| T+7–8.5h | 390/1440 走查、键盘/无障碍、SEO 与构建检查；修阻塞项 | QA 通过 |
| T+8.5–9.5h | 部署生产、冒烟、提交 sitemap、记录 README | Live 状态 |

> 时间块是目标，不是质量豁免。若域名/关键结果/内容未完成，不得把占位页或半成品说成上线。

### 11.3 今天必须由 owner 完成/确认

1. 确认使用 `FunQuiz` 和 `www.funquiz.lol`；域名必须配置到 Vercel。
2. 提供/确认 GSC 权限（没有也可先上线，24 小时内补验证与 sitemap）。
3. 确认 Contact 收件邮箱；如用 FormSubmit，完成首次激活。
4. 确认 2 张 Hero 的动漫方向可用（如使用 AI 生图，需确认生成权限/额度）。
5. 确认不把 Mirrorplay 的任何内容、品牌、页面直接搬过来。

### 11.4 今天上线后的 24 小时

- 检查生产首页与七美德页 200、canonical、sitemap、robots、OG、404。
- 手机真实走一遍：开始、答题、结果、下载卡、分享、重测。
- 提交 sitemap 到 GSC；检查页面是否被收录。
- 修复任何阻断问题；不新增功能。
- 记录第一天的发现，不提前下排名结论。

### 11.5 不允许的“上线”

- 用 `noindex` 上生产。
- 核心页出现 placeholder / lorem ipsum / 样例数据。
- 问卷只有空壳，或 7 个结果不能全部到达。
- 图片有版权风险或明显畸形。
- 文案是直接生成的 AI 文，未经编辑。
- 结果强行要求分享/注册才显示。
- 用假的“在线人数/已有 X 人测试/好评”。
- 把域名、canonical、sitemap 留成 `example.com` 或旧域名。
- 把未出现的测试/游戏写成可点击的链接。

---

## 12. 验收标准

### 12.1 P0（不过不能上线）

- [ ] 首页与七美德页能在生产域名正常打开，HTTP 200，canonical 指向自身。
- [ ] 标题、Description、H1 按 §5.1.1 / §5.2.1 落地，唯一且准确，长度在范围内。
- [ ] 首屏（390/1440）看到 H1 + 主 CTA；CTA 可滚动到 quiz。
- [ ] 首页 14 题、七美德页 14 题；两套题/结果独立；7 个结果全部可达。
- [ ] Tie-break 工作；无平局时不多弹题；无结果缺失。
- [ ] 两页结果都能分享；1:1 与 9:16 卡片可下载；分享链接可回到结果。
- [ ] 刷新续答/重测/清除本数据显示正确；localStorage 禁用时仍能完成测试。
- [ ] 首页 Hero 和结果/FAQ 有至少 3 处到七美德页的链接；七美德页有至少 3 处回首页；锚文本自然。
- [ ] 两页至少 900 词独有正文；FAQ 8 问；FAQ schema 与可见内容一致。
- [ ] 所有图片本地、有 alt/尺寸；没有官方 IP、明星、真实品牌 logo。
- [ ] 没有 `noindex` 在测试页；sitemap 包含 6 个可索引 URL；robots 指向 sitemap；404 正确。
- [ ] CSS/JS 无 console error；390/1440 无横向溢出；键盘可完成；焦点可见；reduced motion 生效。
- [ ] 没有支付/登录/邮箱门/广告/假数据/“我们的使命”文案。
- [ ] 没有 placeholder、无可点击的未来死链、没有空 games 页面。
- [ ] Privacy/Terms/Contact 可访问；Contact 失败时有直接邮箱兜底；AI 辅助美术已披露。
- [ ] 构建/类型检查/测试全部通过；没有密钥进入仓库。

### 12.2 P1（上线后 72 小时内）

- [ ] GSC 已提交 sitemap；检查索引状态。
- [ ] 用两个真实用户走通移动端；记录至少 1 个分享卡实际发出/下载。
- [ ] 检查两页在 390/768/1440 的截图；人工看过结果页与分享卡。
- [ ] 装 Vercel Analytics 并确认事件上报（若可用）。
- [ ] 上线 3–6 周的复盘：两个主词的 GSC 曝光/位置；产品完成率/分享；只记录，不扩大范围。

---

## 13. 上线后的路线图

1. **D0 稳定**：两页测试 + 信任页 + GSC。不要加新功能。
2. **Phase 2（建议第 2–4 周）**：`love language test`、`attachment style quiz` 内页。各写独立题库/结果，使用同一引擎但可变结果数（5/4）。注意：这两页需要更多内容与差异化，不期待一上线就进前十。
3. **Phase 3（第 4–8 周）**：US president quiz、which historical figure、green flag quiz、fourth wing dragon quiz。全部内页，不另建首页。
4. **Phase 4（第 8–12 周）**：group chat role、core aesthetic；先试水，再决定是否主推。
5. **小游戏**：等测试页稳定、有可复用分享组件后再做；先做一个单独落地页，不先做游戏门户。
6. **变现**：等真实流量与留存出现后再评估，不在当前 PRD 默认加入。

**每个新页面开工前**：写清它自己的主要意图、结果数量、计分/互动模型、最低内容长度、分享卡方案；不复制现有页面。

---

## 14. 风险、依赖与待确认

| 类型 | 内容 | 缓解 |
|---|---|---|
| 硬依赖 | 域名 `www.funquiz.lol` 尚未配置 DNS / Vercel | owner 今天完成 DNS 指向；未完成则不能上生产 |
| 硬依赖 | 域名所有权 / Vercel 接入待确认 | 配置 DNS 指向；改站名/SEO 模板/OG/邮件与路由配置后重新验证 |
| 品牌风险 | “FunQuiz” 未做商标检索 | 上线前做简单商标/域名/社媒重名检查；若冲突换名 |
| 竞争风险 | 与现有 Mirrorplay 使用同一批关键词，存在自我竞争 | 不在两站之间重复复制内容或交叉 canonical；30 天内决定哪一站是这几个词的主站；若要弃用 Mirrorplay 的重叠页，需单独授权 301 计划 |
| 内容风险 | 两套题与 14 个结果量大，赶时间容易写成 AI 套话 | 先写 spec + 示例，再逐条 voice edit；未过 QA 不发布 |
| 视觉风险 | 参考站与动漫风的混合变成“贴纸版 SaaS” | 用原创角色、裁切、海报级排版；检查 6 维差异；人工看截图 |
| 美术风险 | AI 图畸形/风格不一致/似曾相识 | 逐张检查；不通过重生成；无授权素材禁用；披露 AI |
| SEO 风险 | 新域名 3–6 周内曝光少，不能短期证明排名 | 先看索引/页面体验；不以短期数据否掉产品；不买链 |
| 文化风险 | 七宗罪/七美德可能被视为宗教评判或羞辱 | 文案明确娱乐、非宗教裁决；避免地狱/惩罚修辞；结果不骂人 |
| 依赖 | GSC 权限未提供 | 先上线，24 小时内补验证/提交；PRD 不把排名当上线前提 |
| 依赖 | FormSubmit 未激活 | 用直接邮箱兜底；不伪造提交成功；激活后再宣称可用 |
| 依赖 | 图片生成额度/工具不可用 | 优先用已有工具；不足时用 CSS/SVG 原创贴纸构图，但保持视觉方向；不拿 stock 替代 |
| 依赖 | Mirrorplay 仍在运行 | 不在本次上线中改动 Mirrorplay；如要停用/合并，另开任务 |

**必须由 owner 决定的最后几项：**

1. 最终品牌/域名（本 PRD 使用 `FunQuiz` / `www.funquiz.lol`）。
2. 是否保留/停用/迁移 Mirrorplay 的重叠关键词页面。
3. Contact 表单收件邮箱；是否同意使用 FormSubmit。
4. GSC 资源访问方式。
5. 是否接受 AI 辅助插画披露与版权记录。

---

## 15. 附：D0 内容制作清单

### 15.1 要写的文件/内容

- [ ] 首页 SEO 标题/描述/H1（已定）。
- [ ] 首页 Hero、品牌区、All tests、Games、How it works、7 个罪、FAQ 8 问。
- [ ] 七美德页 SEO 标题/描述/H1（已定）。
- [ ] 七美德 Hero、How it works、7 个美德、更多测试、FAQ 8 问。
- [ ] 首页 14 题 × 4 选项 + 7 结果 + 7 条 share line + 7 个 pair。
- [ ] 七美德 14 题 × 4 选项 + 7 结果 + 7 条 share line + 7 个 pair。
- [ ] About / Contact / Privacy / Terms。
- [ ] 2 个 Hero 插画 + 14 个图标/贴纸 + 2 张 OG。
- [ ] 2 个 quiz 的数据校验、计分与 Tie-break 测试。
- [ ] 分享卡模板（1:1 / 9:16）。

### 15.2 统一验收口径

- 用户可见文案必须英文；文档可中文。
- 所有页面 title/description 以最终字数为准。
- 没有“项目目的”句子；没有内部术语；没有 AI 套话。
- 两套题互不复制；两页互不复制正文。
- 发布前至少一次人工通读 + 移动端真机走查。
- 首次上线不做“最后再加一个小游戏/再加一个测试”。

---

*本 PRD 只定义独立新站 FunQuiz 的 D0 范围与后续框架；不授权修改 Mirrorplay，也不把任何未完成项算作已上线。*

---

## 16. 2026-12-18 expansion shipped

The original D0 shipped the home Seven Deadly Sins test and the 7 Heavenly Virtues page. The following expansion now supersedes the D0 constraints that said "no additional tests", "no `/quizzes/` list page", "six sitemap URLs", and "home Games teaser".

### 16.1 New routes

The eight Phase 2–4 quizzes are live in the repository:

- `/quizzes/love-language-test/` — 5 results
- `/quizzes/attachment-style-quiz/` — 4 results
- `/quizzes/green-flag-quiz/` — 7 results
- `/quizzes/group-chat-role/` — 7 results
- `/quizzes/core-aesthetic-personality-quiz/` — 7 results
- `/quizzes/fourth-wing-dragon-quiz/` — 7 results
- `/quizzes/which-historical-figure-are-you/` — 7 results
- `/quizzes/us-president-quiz/` — 7 results

The `/quizzes/` library page is the new directory. It groups the ten tests into The originals, Relationships, Identity & style, Fandom, and History.

### 16.2 Architecture and content

- `src/data/quiz-catalog.ts` is the single library source: routes, categories, poster covers, featured order, and cross-test links.
- Each quiz uses its own question bank, 14 questions × 4 options, four distinct axes per question, and a balanced axis split. Result counts are 4, 5, or 7.
- The result pairing model is unchanged: every result has a fixed partner on another quiz; the original two are reciprocal, the new ones use one-way pair links.
- The home now shows six featured quizzes plus a link to the library. The Games navigation and placeholder section were removed.
- The former bespoke virtues page was migrated to the shared `QuizPage` template. The generic template supplies the hero, quiz, how-it-works, result cards, related quizzes, FAQ, breadcrumbs, and page-specific meta.
- All ten quiz pages now use theme-specific AI-assisted editorial posters in the same Chrome Angel / Chrome Halo visual system. The eight new posters depict original fictional characters, one original dragon, and symbolic still lifes for the historical-figure and US-president quizzes. They contain no real-person likenesses, official characters, remote images, or text. Prompt and model manifests are stored under `docs/art-manifests/` and are not publicly served.
- The new content rules are in `docs/QUIZ_CONTENT_SPEC.md`.

### 16.3 SEO and structure

- The library, all ten quiz pages, About, Contact, Privacy, and Terms have visible breadcrumbs where appropriate.
- Schema: WebSite + FAQPage on the home; BreadcrumbList + FAQPage on quiz pages; BreadcrumbList + ItemList + FAQPage on `/quizzes/`.
- Each quiz has its own title, description, H1, canonical, and 1200×630 OG PNG.
- The sitemap now has 15 URLs (16 built pages, with the 404 excluded). `robots.txt` and `llms.txt` are generated from the built pages.
- Internal links now flow from the home to six featured quizzes, from each quiz to three related quizzes, and from the library to every quiz.

### 16.4 Hardening

- `vercel.json` sets `trailingSlash: true`, long-lived cache headers for images, fonts, and public assets, and security headers: nosniff, referrer policy, frame options, permissions policy, and a CSP.
- The CSP must be verified on a Vercel preview before production.
- The mobile menu now changes its label to "Close", uses a full-width solid drawer, and closes on Escape.
- The former Games section is gone. Empty category pages are still not allowed.

### 16.5 QA

- `npm test` validates all ten quizzes, including axis balance, reachability, pairing, tie-break, random coverage, word ranges, SEO limits, and page copy.
- The browser smoke covers all ten quizzes at 1440 and 390, plus tie-break, hash results, resume, Retake, Clear, share-card downloads, the library, and no-JS.
- The quality-gate commands and final results are recorded in the project README and the starter-library reports.
- FormSubmit activation was triggered by one real submission on 2026-12-18. The target inbox must click the activation email before the form is treated as live.

### 16.6 Astro upgrade

The Astro 5 dependency advisories and the Astro 7 upgrade plan are assessed in `docs/ASTRO_UPGRADE.md`. The upgrade is deliberately separated from this content launch.

*D0 constraints that conflict with this section are historical; this expansion is the current production scope.*

