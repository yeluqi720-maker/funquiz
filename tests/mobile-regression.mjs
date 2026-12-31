import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium, webkit } from "@playwright/test";
import { quizCatalog } from "../src/data/quiz-catalog.ts";
import { scoreQuiz } from "../src/lib/quiz-engine.ts";

const BASE = process.env.QUIZ_SMOKE_URL || "http://localhost:4321";
const OUT = path.resolve("artifacts", "mobile-regression");
const VIEWPORT = { width: 390, height: 844 };

const sins = quizCatalog.find((entry) => entry.quiz.slug === "seven-deadly-sins").quiz;
const quizKey = "funquiz.quiz.v1.seven-deadly-sins";

const failures = [];
const consoleErrors = [];
const failedRequests = [];

function makeRng(seed) {
  let state = seed;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function findPicks(quiz, wantTie) {
  const axisIds = quiz.axes.map((axis) => axis.id);
  const seed = Array.from(quiz.slug).reduce((sum, char) => sum + char.charCodeAt(0), 20261218);
  const rng = makeRng(seed);

  for (let run = 0; run < 200000; run += 1) {
    const picks = quiz.questions.map(() => Math.floor(rng() * 4));
    const answers = picks.map((pick, index) => quiz.questions[index].options[pick].axis);
    const result = scoreQuiz(axisIds, answers);
    const hit = wantTie ? result.topAxes.length > 1 : Boolean(result.uniqueTopAxis);
    if (!hit) continue;
    const axis = wantTie ? result.topAxes[0] : result.uniqueTopAxis;
    return {
      picks,
      axis,
      expectedName: quiz.results.find((candidate) => candidate.axis === axis).name,
    };
  }
  throw new Error(`${quiz.slug}: could not find ${wantTie ? "a tie" : "a unique result"} picks`);
}

function storedResult(axis) {
  return {
    version: 1,
    answers: sins.questions.map((question) => question.options.find((option) => option.axis === axis)?.axis ?? question.options[0].axis),
    current: sins.questions.length - 1,
    phase: "result",
    tiebreakAxes: [],
    tiebreakPick: null,
    resultAxis: axis,
  };
}

function storedProgress(count, picks) {
  return {
    version: 1,
    answers: sins.questions.map((_, index) =>
      index < count ? sins.questions[index].options[picks[index]].axis : null,
    ),
    current: count,
    phase: "question",
    tiebreakAxes: [],
    tiebreakPick: null,
    resultAxis: null,
  };
}

async function launch(name) {
  if (name === "webkit") {
    return webkit.launch({ headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  }
  return chromium.launch({
    headless: true,
    channel: process.env.QUIZ_BROWSER_CHANNEL || undefined,
    args: ["--no-sandbox", "--disable-gpu"],
  });
}

async function openPage(browser, viewport = VIEWPORT, options = {}) {
  const context = await browser.newContext({ viewport, acceptDownloads: true, ...options });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(String(error)));
  page.on("requestfailed", (request) => {
    failedRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText ?? ""}`);
  });
  return { context, page };
}

async function assertNoOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  assert.ok(
    metrics.document <= metrics.viewport + 1 && metrics.body <= metrics.viewport + 1,
    `${label}: horizontal overflow (viewport ${metrics.viewport}, document ${metrics.document}, body ${metrics.body})`,
  );
}

async function shot(page, name) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
}

async function setStored(page, state) {
  await page.evaluate(
    ({ key, value }) => window.localStorage.setItem(key, JSON.stringify(value)),
    { key: quizKey, value: state },
  );
}

async function readStored(page) {
  return page.evaluate((key) => window.localStorage.getItem(key), quizKey);
}

async function waitForQuestion(page, number) {
  await page.waitForFunction(
    (expected) => document.querySelector("[data-progress-label]")?.textContent?.trim() === expected,
    `Question ${number} of 14`,
  );
  await page.locator("[data-quiz-question]:not([hidden])").waitFor({ state: "visible" });
}

async function waitForSharedResult(page) {
  const result = page.locator("[data-result]:not([hidden])");
  await result.waitFor({ state: "visible" });
  await page.waitForFunction(
    () => document.querySelector("[data-result]")?.getAttribute("data-result-mode") === "shared",
  );
  return result;
}

async function waitForOwnResult(page) {
  const result = page.locator("[data-result]:not([hidden])");
  await result.waitFor({ state: "visible" });
  await page.waitForFunction(
    () => document.querySelector("[data-result]")?.getAttribute("data-result-mode") === "own",
  );
  return result;
}

async function waitForPortrait(page, label) {
  await page.waitForFunction(() => {
    const image = document.querySelector(".result-portrait img");
    return image instanceof HTMLImageElement && image.complete && image.naturalWidth === 1024;
  });
  const portrait = await page.locator(".result-portrait img").evaluate((image) => ({
    src: image.getAttribute("src"),
    alt: image.getAttribute("alt"),
    width: image.naturalWidth,
    height: image.naturalHeight,
  }));
  assert.match(portrait.src ?? "", /^\/images\/gen\/results\/[a-z0-9-]+\.webp$/);
  assert.ok((portrait.alt ?? "").length >= 60, `${label}: result art alt`);
  assert.equal(portrait.height, 1024, `${label}: result art height`);
  return portrait;
}

// 1. Clean browser, shared landing, header CTA. Runs in Chromium and WebKit.
async function runSharedLanding(name) {
  const browser = await launch(name);
  try {
    const { context, page } = await openPage(browser);
    await page.goto(`${BASE}/#result-pride`, { waitUntil: "load" });
    const result = await waitForSharedResult(page);
    await waitForPortrait(page, `${name} shared result`);
    assert.equal(await page.locator("#result-title").innerText(), "The Headliner");
    assert.ok((await result.innerText()).toLowerCase().includes("a friend's result"));
    assert.ok((await result.innerText()).includes("A friend got:"));
    assert.ok((await result.innerText()).includes("Take the test to get yours."));
    assert.equal(await page.locator(".site-header .nav-cta").textContent(), "Take the test");
    await page.waitForTimeout(250);
    const head = await page.evaluate(() => {
      const header = document.querySelector(".site-header").getBoundingClientRect();
      const resultHead = document.querySelector(".result-head").getBoundingClientRect();
      return { headerBottom: header.bottom, headTop: resultHead.top };
    });
    assert.ok(
      head.headTop >= head.headerBottom - 1,
      `${name}: result head is hidden under the sticky header (${head.headTop} < ${head.headerBottom})`,
    );
    assert.equal(await page.evaluate(() => window.localStorage.length), 0, `${name}: shared landing wrote storage`);
    await assertNoOverflow(page, `${name} shared landing`);
    await shot(page, `shared-result-${name}-390`);

    // Home page must not claim a saved result.
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    assert.equal(await page.locator("[data-quiz-resume]").isVisible(), false);
    assert.equal(await page.locator(".quiz-resume").innerText().then((text) => text.includes("Your last result is saved")).catch(() => false), false);

    // Back to the shared result, then use the header CTA.
    await page.goto(`${BASE}/#result-pride`, { waitUntil: "load" });
    await waitForSharedResult(page);
    await page.locator(".site-header .nav-cta").click();
    await waitForQuestion(page, 1);
    assert.equal(await page.locator("[data-result]").isHidden(), true);
    const hash = await page.evaluate(() => window.location.hash);
    assert.ok(hash !== "#result-pride", `${name}: shared CTA left the result hash in place`);
    assert.equal(await page.evaluate(() => window.localStorage.length), 0);
    await shot(page, `shared-cta-start-${name}-390`);
    await context.close();

    // The in-result CTA must also start the test, not only change the hash.
    const second = await openPage(browser);
    await second.page.goto(`${BASE}/#result-pride`, { waitUntil: "load" });
    await waitForSharedResult(second.page);
    await second.page.locator("[data-start-quiz]").click();
    await waitForQuestion(second.page, 1);
    assert.equal(await second.page.locator("[data-result]").isHidden(), true);
    await second.context.close();
  } finally {
    await browser.close();
  }
  console.log(`pass: shared landing and top CTA (${name})`);
}

// 2. A shared result must not overwrite progress.
async function runSharedKeepsProgress() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser);
    const { picks } = findPicks(sins, false);
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await setStored(page, storedProgress(3, picks));
    await page.reload({ waitUntil: "load" });
    await page.locator("[data-quiz-resume-go]").click();
    await waitForQuestion(page, 4);
    const before = await readStored(page);

    await page.goto(`${BASE}/#result-greed`, { waitUntil: "load" });
    await waitForSharedResult(page);
    assert.equal(await readStored(page), before, "shared result changed stored progress");
    assert.equal(await page.locator(".site-header .nav-cta").textContent(), "Take the test");

    await page.locator(".site-header .nav-cta").click();
    await waitForQuestion(page, 4);
    assert.equal(await page.locator("[data-result]").isHidden(), true);
    assert.equal(await readStored(page), before, "leaving shared result changed stored progress");
    const saved = JSON.parse(await readStored(page));
    assert.equal(saved.answers.slice(0, 3).every(Boolean), true);
    assert.equal(saved.current, 3);
    await context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: shared result preserves progress");
}

// 3. A shared result must not overwrite an own result.
async function runSharedKeepsOwnResult() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser);
    const seeded = storedResult("envy");
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await setStored(page, seeded);
    await page.goto(`${BASE}/#result-sloth`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await waitForSharedResult(page);
    const after = JSON.parse(await readStored(page));
    assert.equal(after.resultAxis, "envy", "shared result overwrote the own result");
    assert.equal(after.phase, "result");

    await page.locator(".site-header .nav-cta").click();
    const dialog = page.locator("[data-quiz-confirm]");
    await dialog.waitFor({ state: "visible" });
    await dialog.locator("[data-quiz-confirm-cancel]").click();
    assert.equal(await dialog.isVisible(), false);
    assert.equal(await page.locator("[data-result]").isVisible(), true);
    assert.equal(
      JSON.parse(await readStored(page)).resultAxis,
      "envy",
      "cancelling the reset changed the stored result",
    );
    await context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: shared result preserves an own result");
}

// 4. Own result page: share first, Retake confirmation, every share channel.
async function runOwnResult() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser);
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await setStored(page, storedResult("envy"));
    await page.goto(`${BASE}/#result-envy`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    const result = await waitForOwnResult(page);
    await waitForPortrait(page, "own result");
    assert.equal(await page.locator("#result-title").innerText(), "The Side-Eye");
    assert.equal(await page.locator(".site-header .nav-cta").textContent(), "Retake");
    assert.equal(await page.locator("[data-result-clear]").count(), 0, "result still has Clear local data");
    await page.waitForTimeout(250);
    const head = await page.evaluate(() => {
      const header = document.querySelector(".site-header").getBoundingClientRect();
      const resultHead = document.querySelector(".result-head").getBoundingClientRect();
      return { headerBottom: header.bottom, headTop: resultHead.top };
    });
    assert.ok(
      head.headTop >= head.headerBottom - 1,
      `own result head is hidden under the sticky header (${head.headTop} < ${head.headerBottom})`,
    );

    const order = await page.evaluate(() => {
      const share = document.querySelector(".share-section");
      const body = document.querySelector(".result-body");
      return Boolean(share && body && (share.compareDocumentPosition(body) & Node.DOCUMENT_POSITION_FOLLOWING));
    });
    assert.equal(order, true, "share section must come before the long result body");

    const primary = page.locator('[data-share="native"]');
    assert.equal(await primary.isVisible(), true);
    const primaryBox = await primary.boundingBox();
    assert.ok(primaryBox, "Share result has no box");
    assert.ok(
      primaryBox.y < VIEWPORT.height && primaryBox.y + primaryBox.height > 0,
      `Share result is below the fold at y=${primaryBox.y}`,
    );
    assert.ok(primaryBox.height >= 44, "Share result target is too small");
    assert.ok(await page.locator('[data-share="download-9x16"]').isVisible());
    await page.waitForFunction(() => {
      const canvas = document.querySelector(".share-canvas");
      return canvas instanceof HTMLCanvasElement && canvas.toDataURL("image/png").length > 10000;
    });
    await shot(page, "own-result-390");

    await page.locator(".share-more summary").click();
    for (const selector of [
      '[data-share="copy-link"]',
      '[data-share="copy-caption"]',
      '[data-share="download-1x1"]',
      '[data-share="x"]',
      '[data-share="pinterest"]',
    ]) {
      assert.equal(await page.locator(selector).isVisible(), true, `${selector} should be visible`);
    }
    assert.ok((await page.locator('[data-share="x"]').getAttribute("href")).startsWith("https://x.com/intent/tweet?"));
    assert.ok(
      (await page.locator('[data-share="pinterest"]').getAttribute("href")).startsWith(
        "https://www.pinterest.com/pin/create/button/?",
      ),
    );

    // Native share unavailable: the primary action must copy the link as a fallback.
    await page.evaluate(() => {
      Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    });
    await page.locator('[data-share="native"]').click();
    await page.waitForFunction(
      () => document.querySelector(".share-status")?.textContent?.includes("The link was copied."),
      undefined,
      { timeout: 5000 },
    );

    const tallDownload = page.waitForEvent("download");
    await page.locator('[data-share="download-9x16"]').click();
    assert.match((await tallDownload).suggestedFilename(), /-9x16\.png$/);
    const squareDownload = page.waitForEvent("download");
    await page.locator('[data-share="download-1x1"]').click();
    assert.match((await squareDownload).suggestedFilename(), /-1x1\.png$/);
    await page.locator('[data-share="copy-link"]').click();
    await page.waitForFunction(() => document.querySelector(".share-status")?.textContent === "Link copied.");
    await page.locator('[data-share="copy-caption"]').click();
    await page.waitForFunction(() => document.querySelector(".share-status")?.textContent === "Caption copied.");

    // Retake must ask first, and cancelling must keep everything.
    const before = await readStored(page);
    await page.locator("[data-retake]").click();
    const dialog = page.locator("[data-quiz-confirm]");
    await dialog.waitFor({ state: "visible" });
    await shot(page, "retake-confirm-390");
    await dialog.locator("[data-quiz-confirm-cancel]").click();
    assert.equal(await result.isVisible(), true);
    assert.equal(await readStored(page), before);
    await page.locator("[data-retake]").click();
    await dialog.waitFor({ state: "visible" });
    await dialog.locator("[data-quiz-confirm-ok]").click();
    await waitForQuestion(page, 1);
    assert.equal(await page.locator("[data-result]").isHidden(), true);
    assert.equal(await readStored(page), null);
    await context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: own result share-first and Retake confirmation");
}

// 5. Library first screen at 390/360/320, browse anchor, desktop sanity.
async function runLibrary() {
  const browser = await launch("chromium");
  try {
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 360, height: 800 },
      { width: 320, height: 568 },
    ]) {
      const { context, page } = await openPage(browser, viewport);
      await page.goto(`${BASE}/quizzes/`, { waitUntil: "load" });
      assert.equal(await page.locator(".quiz-card").count(), 10);
      assert.equal(await page.locator(".library-category").count(), 5);
      await assertNoOverflow(page, `library at ${viewport.width}px`);
      const first = await page.locator(".quiz-card .quiz-card__link").first().evaluate((element) => {
        const card = element.closest(".quiz-card");
        return {
          cardTop: card.getBoundingClientRect().top,
          titleTop: element.getBoundingClientRect().top,
          title: element.textContent.trim(),
        };
      });
      if (viewport.width >= 360) {
        assert.ok(
          first.titleTop > 0 && first.titleTop < viewport.height,
          `library at ${viewport.width}px: first title is at y=${first.titleTop}`,
        );
        assert.equal(first.title, "Seven Deadly Sins Test");
      }
      if (viewport.width === 390) await shot(page, "library-first-screen-390");

      await page.locator('.hero--library a[href="#library"]').click();
      await page.waitForFunction(() => window.location.hash === "#library");
      await page.waitForTimeout(700);
      const afterBrowse = await page
        .locator(".quiz-card .quiz-card__link")
        .first()
        .evaluate((element) => element.getBoundingClientRect().top);
      assert.ok(
        afterBrowse >= 0 && afterBrowse < 300,
        `library at ${viewport.width}px: Browse lands first card at y=${afterBrowse}`,
      );
      await assertNoOverflow(page, `library after browse at ${viewport.width}px`);
      await context.close();
    }

    const desktop = await openPage(browser, { width: 1440, height: 1000 });
    await desktop.page.goto(`${BASE}/quizzes/`, { waitUntil: "load" });
    await assertNoOverflow(desktop.page, "library at 1440px");
    const desktopColumns = await desktop.page
      .locator(".card-grid")
      .first()
      .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
    assert.equal(desktopColumns, 3, "desktop library grid should stay 3 columns");
    const firstCardWidth = await desktop.page
      .locator(".quiz-card")
      .first()
      .evaluate((element) => element.getBoundingClientRect().width);
    assert.ok(firstCardWidth > 280, `desktop card width is ${firstCardWidth}`);
    await desktop.context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: library first screen and browse anchor");
}

// 6. Full question flow with Undo, Back, refresh/resume, retake, and reset confirmation.
async function runFullFlow() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser);
    const { picks, axis, expectedName } = findPicks(sins, false);
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    assert.equal(await page.locator("[data-quiz-clear]").isVisible(), false, "fresh quiz shows Start over");
    assert.equal(await page.locator("[data-quiz-next]").isVisible(), false, "fresh quiz shows Next");
    assert.equal(await page.locator(".site-header .nav-cta").textContent(), "Take the test");

    // Q1: auto-advance, Undo, then change the answer and undo again.
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[0]).click();
    assert.equal(await page.locator("[data-quiz-undo]").isVisible(), true, "Undo should appear at once");
    await waitForQuestion(page, 2);
    assert.equal(await page.locator("[data-quiz-undo]").isVisible(), true, "Undo should stay after advancing");
    await shot(page, "undo-visible-390");
    await page.locator("[data-quiz-undo-button]").click();
    await waitForQuestion(page, 1);
    const firstChecked = await page
      .locator("[data-quiz-question]:not([hidden]) input[type=radio]:checked")
      .getAttribute("value");
    assert.equal(firstChecked, sins.questions[0].options[picks[0]].axis);
    assert.equal(await page.locator("[data-quiz-next]").isVisible(), true, "Next should be available after Undo");

    const alternate = (picks[0] + 1) % 4;
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(alternate).click();
    await waitForQuestion(page, 2);
    await page.locator("[data-quiz-undo-button]").click();
    await waitForQuestion(page, 1);
    assert.equal(
      await page.locator("[data-quiz-question]:not([hidden]) input[type=radio]:checked").getAttribute("value"),
      sins.questions[0].options[alternate].axis,
    );
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[0]).click();
    await waitForQuestion(page, 2);

    // Q2: select, then Back before the timer fires. The timer must be cleared.
    // Click both in one task so the 400ms window cannot be lost to test latency.
    await page.evaluate((pick) => {
      const question = document.querySelector("[data-quiz-question]:not([hidden])");
      const input = question?.querySelectorAll(".quiz-option input[type=radio]")[pick];
      if (input instanceof HTMLInputElement) input.click();
      document.querySelector("[data-quiz-back]")?.click();
    }, picks[1]);
    await page.waitForTimeout(650);
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 1 of 14");
    assert.equal(await page.locator("[data-quiz-question]:not([hidden])").isVisible(), true);
    await page.locator("[data-quiz-next]").click();
    await waitForQuestion(page, 2);
    assert.equal(
      await page.locator("[data-quiz-question]:not([hidden]) input[type=radio]:checked").getAttribute("value"),
      sins.questions[1].options[picks[1]].axis,
      "Back must keep the previous answer",
    );
    await page.locator("[data-quiz-next]").click();
    await waitForQuestion(page, 3);

    // Answer Q3, then reload at Q4 and resume.
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[2]).click();
    await waitForQuestion(page, 4);
    await page.reload({ waitUntil: "load" });
    const resume = page.locator("[data-quiz-resume]:not([hidden])");
    await resume.waitFor({ state: "visible" });
    await resume.locator("[data-quiz-resume-go]").click();
    await waitForQuestion(page, 4);

    for (let index = 3; index < picks.length; index += 1) {
      await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[index]).click();
      if (index < picks.length - 1) {
        await waitForQuestion(page, index + 2);
      }
    }
    const result = await waitForOwnResult(page);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    assert.equal(await page.evaluate(() => window.location.hash), `#result-${axis}`);
    assert.equal(JSON.parse(await readStored(page)).resultAxis, axis);

    // Refresh on the own result link keeps it as an own result.
    await page.reload({ waitUntil: "load" });
    await waitForOwnResult(page);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    assert.equal(await page.locator(".site-header .nav-cta").textContent(), "Retake");

    // Retake confirmation: cancel keeps the result, confirm clears it.
    const before = await readStored(page);
    await page.locator("[data-retake]").click();
    const dialog = page.locator("[data-quiz-confirm]");
    await dialog.waitFor({ state: "visible" });
    await dialog.locator("[data-quiz-confirm-cancel]").click();
    assert.equal(await result.isVisible(), true);
    assert.equal(await readStored(page), before);
    await page.locator("[data-retake]").click();
    await dialog.waitFor({ state: "visible" });
    await dialog.locator("[data-quiz-confirm-ok]").click();
    await waitForQuestion(page, 1);
    assert.equal(await readStored(page), null);

    // Start over while answering: confirm/cancel, single reset entry.
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").first().click();
    await waitForQuestion(page, 2);
    const startOver = page.locator("[data-quiz-clear]");
    assert.equal(await startOver.isVisible(), true);
    await startOver.click();
    await dialog.waitFor({ state: "visible" });
    await dialog.locator("[data-quiz-confirm-cancel]").click();
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 2 of 14");
    await startOver.click();
    await dialog.waitFor({ state: "visible" });
    await dialog.locator("[data-quiz-confirm-ok]").click();
    await waitForQuestion(page, 1);
    assert.equal(await readStored(page), null);
    assert.equal(await startOver.isVisible(), false);
    await context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: full 14-question flow, undo, back, resume, retake, reset");
}

// 7. Tie-break selection, Undo, and a 7-way tie-break label.
async function runTieBreak() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser);
    const { picks, expectedName } = findPicks(sins, true);
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    for (let index = 0; index < picks.length; index += 1) {
      await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[index]).click();
      if (index < picks.length - 1) await waitForQuestion(page, index + 2);
    }
    const tiebreak = page.locator("[data-quiz-tiebreak]:not([hidden])");
    await tiebreak.waitFor({ state: "visible" });
    const legend = await tiebreak.locator("legend").innerText();
    assert.ok(
      legend.includes("One quick tie-breaker") || legend.includes("A few results are tied"),
      `unexpected tie-break legend: ${legend}`,
    );
    const optionCount = await tiebreak.locator(".quiz-option").count();
    if (optionCount > 2) {
      assert.ok(legend.includes("A few results are tied"), `7-way tie legend is misleading: ${legend}`);
    }

    await tiebreak.locator(".quiz-option").first().click();
    await page.locator("[data-result]:not([hidden])").waitFor({ state: "visible" });
    assert.equal(await page.locator("[data-quiz-undo]").isVisible(), true, "Undo after tie-break");
    await page.locator("[data-quiz-undo-button]").click();
    await tiebreak.waitFor({ state: "visible" });
    assert.equal(await tiebreak.locator("input[type=radio]:checked").count(), 1, "tie-break pick kept");
    await page.locator("[data-quiz-next]").click();
    await waitForOwnResult(page);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    await context.close();

    // Seed a 7-way tie-break to verify the label and the option count.
    const second = await openPage(browser);
    await second.page.goto(`${BASE}/`, { waitUntil: "load" });
    await setStored(second.page, {
      version: 1,
      answers: sins.questions.map((question) => question.options[0].axis),
      current: sins.questions.length - 1,
      phase: "tiebreak",
      tiebreakAxes: sins.axes.map((axisItem) => axisItem.id),
      tiebreakPick: null,
      resultAxis: null,
    });
    await second.page.reload({ waitUntil: "load" });
    await second.page.locator("[data-quiz-resume-go]").click();
    const seven = second.page.locator("[data-quiz-tiebreak]:not([hidden])");
    await seven.waitFor({ state: "visible" });
    assert.equal(await seven.locator(".quiz-option").count(), 7);
    assert.equal(
      await seven.locator("legend").innerText(),
      "A few results are tied. Which of these is more you?",
    );
    await second.context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: tie-break undo and 7-way wording");
}

// 8. Narrow widths: no horizontal overflow, no console/request errors.
async function runWidths() {
  const browser = await launch("chromium");
  try {
    for (const width of [390, 360, 320]) {
      const { context, page } = await openPage(browser, { width, height: 800 });
      for (const route of ["/", "/quizzes/"]) {
        await page.goto(`${BASE}${route}`, { waitUntil: "load" });
        await assertNoOverflow(page, `${route} at ${width}px`);
      }
      await page.goto(`${BASE}/#result-pride`, { waitUntil: "load" });
      await waitForSharedResult(page);
      await assertNoOverflow(page, `shared result at ${width}px`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
  console.log("pass: 320/360/390 widths");
}

// 9. Privacy data deletion and the remaining touch targets.
async function runPrivacyAndTouch() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser);
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await setStored(page, storedResult("envy"));
    await page.goto(`${BASE}/privacy/`, { waitUntil: "load" });
    assert.ok((await page.locator("main").innerText()).includes("Delete saved data"));
    await page.locator("[data-delete-local-data]").click();
    await page.waitForFunction(
      () => document.querySelector("[data-delete-local-data-status]")?.textContent?.includes("deleted"),
    );
    assert.equal(await page.evaluate(() => window.localStorage.length), 0, "privacy delete left data behind");

    await page.goto(`${BASE}/`, { waitUntil: "load" });
    const metrics = await page.evaluate(() => {
      const header = getComputedStyle(document.querySelector(".site-header"));
      const brand = document.querySelector(".site-header .brand").getBoundingClientRect();
      const cta = document.querySelector(".site-header .nav-cta").getBoundingClientRect();
      const footerSummary = document.querySelector(".footer-more-tests summary").getBoundingClientRect();
      return {
        headerBackground: header.backgroundColor,
        brand: { width: brand.width, height: brand.height },
        cta: { width: cta.width, height: cta.height },
        footerSummary: { width: footerSummary.width, height: footerSummary.height },
      };
    });
    assert.equal(metrics.headerBackground, "rgb(255, 246, 234)", "sticky header should be opaque");
    for (const [name, rect] of [
      ["brand", metrics.brand],
      ["header CTA", metrics.cta],
      ["footer More tests", metrics.footerSummary],
    ]) {
      assert.ok(rect.height >= 44, `${name} touch target height is ${rect.height}`);
      assert.ok(rect.width >= 44, `${name} touch target width is ${rect.width}`);
    }
    await context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: privacy delete and touch targets");
}

await mkdir(OUT, { recursive: true });

try {
  await runSharedLanding("chromium");
  await runSharedLanding("webkit");
  await runSharedKeepsProgress();
  await runSharedKeepsOwnResult();
  await runOwnResult();
  await runLibrary();
  await runFullFlow();
  await runTieBreak();
  await runWidths();
  await runPrivacyAndTouch();

  assert.deepEqual(consoleErrors, [], `console errors: ${consoleErrors.join(" | ")}`);
  assert.deepEqual(failedRequests, [], `failed requests: ${failedRequests.join(" | ")}`);
  console.log("mobile regression: passed");
} catch (error) {
  failures.push(error);
  console.error(error);
  process.exitCode = 1;
}
