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
  // Keep the regression independent of the two remote footer badges.
  await context.route(/^https:\/\/(backlinkdirs\.com|xinquji\.com)\//, (route) =>
    route.fulfill({
      status: 200,
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>',
    }),
  );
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
    { timeout: 60000 },
  );
  await page.locator("[data-quiz-question]:not([hidden])").waitFor({ state: "visible" });
}

async function waitForSharedResult(page) {
  const result = page.locator("[data-result]:not([hidden])");
  await result.waitFor({ state: "visible", timeout: 60000 });
  await page.waitForFunction(
    () => document.querySelector("[data-result]")?.getAttribute("data-result-mode") === "shared",
    undefined,
    { timeout: 60000 },
  );
  return result;
}

async function waitForOwnResult(page) {
  const result = page.locator("[data-result]:not([hidden])");
  await result.waitFor({ state: "visible", timeout: 60000 });
  await page.waitForFunction(
    () => document.querySelector("[data-result]")?.getAttribute("data-result-mode") === "own",
    undefined,
    { timeout: 60000 },
  );
  return result;
}

async function waitForPortrait(page, label) {
  await page.waitForFunction(() => {
    const image = document.querySelector(".result-portrait img");
    return image instanceof HTMLImageElement && image.complete && image.naturalWidth === 1024;
  }, undefined, { timeout: 60000 });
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
    await page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.equal(await page.locator("[data-quiz-resume]").isVisible(), false);
    assert.equal(await page.locator(".quiz-resume").innerText().then((text) => text.includes("Your last result is saved")).catch(() => false), false);

    // Back to the shared result, then use the header CTA.
    await page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
    await second.page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await setStored(page, storedProgress(3, picks));
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    await page.locator("[data-quiz-resume-go]").click();
    await waitForQuestion(page, 4);
    const before = await readStored(page);

    await page.goto(`${BASE}/#result-greed`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await setStored(page, seeded);
    await page.goto(`${BASE}/#result-sloth`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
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
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await setStored(page, storedResult("envy"));
    await page.goto(`${BASE}/#result-envy`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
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
      await page.goto(`${BASE}/quizzes/`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
    await desktop.page.goto(`${BASE}/quizzes/`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.equal(await page.locator("[data-quiz-clear]").isVisible(), false, "fresh quiz shows Start over");
    assert.equal(await page.locator("[data-quiz-next]").isVisible(), true, "fresh quiz shows Continue");
    assert.equal(await page.locator("[data-quiz-next]").isDisabled(), true, "Continue starts disabled");
    assert.equal(await page.locator(".site-header .nav-cta").textContent(), "Take the test");

    // Q1: select, Continue, Undo, then change the answer and undo again.
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[0]).click();
    assert.equal(await page.locator("[data-quiz-undo]").isVisible(), false, "Undo waits for Continue");
    assert.equal(await page.locator("[data-quiz-next]").isEnabled(), true, "Continue enables after a choice");
    await page.locator("[data-quiz-next]").click();
    await waitForQuestion(page, 2);
    assert.equal(await page.locator("[data-quiz-undo]").isVisible(), true, "Undo appears after Continue");
    await shot(page, "undo-visible-390");
    await page.locator("[data-quiz-undo-button]").click();
    await waitForQuestion(page, 1);
    const firstChecked = await page
      .locator("[data-quiz-question]:not([hidden]) input[type=radio]:checked")
      .getAttribute("value");
    assert.equal(firstChecked, sins.questions[0].options[picks[0]].axis);
    assert.equal(await page.locator("[data-quiz-next]").isEnabled(), true, "Continue is available after Undo");

    const alternate = (picks[0] + 1) % 4;
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(alternate).click();
    assert.equal(await page.locator("[data-quiz-next]").isEnabled(), true, "Continue enables after changing the answer");
    await page.locator("[data-quiz-next]").click();
    await waitForQuestion(page, 2);
    await page.locator("[data-quiz-undo-button]").click();
    await waitForQuestion(page, 1);
    assert.equal(
      await page.locator("[data-quiz-question]:not([hidden]) input[type=radio]:checked").getAttribute("value"),
      sins.questions[0].options[alternate].axis,
    );
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[0]).click();
    await page.locator("[data-quiz-next]").click();
    await waitForQuestion(page, 2);

    // Q2: select, then Back keeps the answer; Continue from Q1 returns to it.
    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[1]).click();
    await page.locator("[data-quiz-back]").click();
    await waitForQuestion(page, 1);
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
    await page.locator("[data-quiz-next]").click();
    await waitForQuestion(page, 4);
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    const resume = page.locator("[data-quiz-resume]:not([hidden])");
    await resume.waitFor({ state: "visible" });
    await resume.locator("[data-quiz-resume-go]").click();
    await waitForQuestion(page, 4);

    for (let index = 3; index < picks.length; index += 1) {
      await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[index]).click();
      await page.locator("[data-quiz-next]").click();
      if (index < picks.length - 1) {
        await waitForQuestion(page, index + 2);
      }
    }
    const result = await waitForOwnResult(page);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    assert.equal(await page.evaluate(() => window.location.hash), `#result-${axis}`);
    assert.equal(JSON.parse(await readStored(page)).resultAxis, axis);

    // Refresh on the own result link keeps it as an own result.
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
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
    await page.locator("[data-quiz-next]").click();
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
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    for (let index = 0; index < picks.length; index += 1) {
      await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").nth(picks[index]).click();
      await page.locator("[data-quiz-next]").click();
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
    await page.locator("[data-quiz-next]").click();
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
    await second.page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await setStored(second.page, {
      version: 1,
      answers: sins.questions.map((question) => question.options[0].axis),
      current: sins.questions.length - 1,
      phase: "tiebreak",
      tiebreakAxes: sins.axes.map((axisItem) => axisItem.id),
      tiebreakPick: null,
      resultAxis: null,
    });
    await second.page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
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

// 7b. Fixed mobile result share bar: fallback, result-hash links, feedback, and safe padding.
async function runResultShareBar() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser, { width: 390, height: 844 });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (text) => {
            window.__copiedText = text;
          },
        },
        configurable: true,
      });
    });
    let dialogs = 0;
    page.on("dialog", async (dialog) => {
      dialogs += 1;
      await dialog.dismiss();
    });
    await page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.locator("[data-result]:not([hidden])").waitFor({ state: "visible" });
    await page.waitForFunction(() => document.querySelector("[data-result-share]")?.hasAttribute("hidden") === false);

    const bar = page.locator("[data-result-share]");
    const nativeButton = page.locator('[data-mobile-share="native"]');
    assert.equal(await bar.isVisible(), true, "share bar should be visible on a result");
    assert.equal(await nativeButton.isVisible(), false, "native share should degrade when unavailable");
    const visibleActions = await bar.locator("[data-mobile-share]").evaluateAll((buttons) =>
      buttons
        .filter((button) => !button.hasAttribute("hidden") && getComputedStyle(button).display !== "none")
        .map((button) => {
          const rect = button.getBoundingClientRect();
          return { mode: button.dataset.mobileShare, height: rect.height, width: rect.width };
        }),
    );
    assert.deepEqual(
      visibleActions.map((action) => action.mode),
      ["copy-link", "download-1x1"],
      "share bar should show only Copy link and Download card without native share",
    );
    for (const action of visibleActions) {
      assert.ok(action.height >= 44, `share bar ${action.mode} height ${action.height}px`);
      assert.ok(action.width >= 44, `share bar ${action.mode} width ${action.width}px`);
    }
    const barMetrics = await page.evaluate(() => {
      const bar = document.querySelector("[data-result-share]");
      const barStyle = getComputedStyle(bar);
      const barRect = bar.getBoundingClientRect();
      const panel = document.querySelector(".result-panel");
      const panelStyle = getComputedStyle(panel);
      const bodyStyle = getComputedStyle(document.body);
      return {
        position: barStyle.position,
        bottom: barRect.bottom,
        height: barRect.height,
        bodyClass: document.body.classList.contains("has-result-share"),
        bodyPadding: Number.parseFloat(bodyStyle.paddingBottom),
        panelPadding: Number.parseFloat(panelStyle.paddingBottom),
        viewport: window.innerHeight,
      };
    });
    assert.equal(barMetrics.position, "fixed", "share bar should be fixed");
    assert.ok(Math.abs(barMetrics.bottom - barMetrics.viewport) <= 1, "share bar should sit at the viewport bottom");
    assert.equal(barMetrics.bodyClass, true, "result page should reserve bottom space");
    assert.ok(barMetrics.bodyPadding >= barMetrics.height, "body bottom padding should clear the share bar");
    assert.ok(barMetrics.panelPadding >= barMetrics.height, "result card bottom padding should clear the share bar");

    await bar.locator('[data-mobile-share="copy-link"]').click();
    await page.waitForFunction(() => typeof window.__copiedText === "string");
    await page.waitForFunction(
      () => document.querySelector("[data-mobile-share-status]")?.textContent?.trim() === "Link copied.",
    );
    const copied = await page.evaluate(() => window.__copiedText);
    assert.ok(copied.endsWith("#result-pride"), `copied link should carry the result hash: ${copied}`);
    const feedback = await page.locator("[data-mobile-share-status]").evaluate((element) => ({
      text: element.textContent?.trim(),
      visible: element.classList.contains("is-visible"),
    }));
    assert.equal(feedback.text, "Link copied.", "share bar copy feedback");
    assert.equal(feedback.visible, true, "share bar copy feedback should be visible");
    assert.equal(dialogs, 0, "share bar should not open a dialog");

    const recipient = await openPage(browser, { width: 390, height: 844 });
    await recipient.page.goto(copied, { waitUntil: "domcontentloaded", timeout: 60000 });
    await recipient.page.locator("[data-result]:not([hidden])").waitFor({ state: "visible" });
    assert.equal(await recipient.page.locator("#result-title").innerText(), "The Headliner");
    assert.equal(await recipient.page.locator("[data-result]").getAttribute("data-result-mode"), "shared");
    assert.equal(await recipient.page.locator("[data-result-share]").isVisible(), true);
    await recipient.context.close();

    const download = page.waitForEvent("download");
    await bar.locator('[data-mobile-share="download-1x1"]').click();
    assert.match((await download).suggestedFilename(), /-1x1\.png$/);

    await page.evaluate(() => {
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      document.querySelector(".result-panel")?.scrollIntoView({ block: "end" });
      root.style.scrollBehavior = previous;
    });
    await page.waitForTimeout(100);
    const cardClearance = await page.evaluate(() => {
      const panel = document.querySelector(".result-panel");
      const barEl = document.querySelector("[data-result-share]");
      const panelRect = panel.getBoundingClientRect();
      const barRect = barEl.getBoundingClientRect();
      return {
        contentBottom: panelRect.bottom - Number.parseFloat(getComputedStyle(panel).paddingBottom),
        barTop: barRect.top,
      };
    });
    assert.ok(cardClearance.contentBottom <= cardClearance.barTop + 1, "share bar must not cover the result card content");

    await page.evaluate(() => {
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, root.scrollHeight);
      root.style.scrollBehavior = previous;
    });
    await page.waitForTimeout(100);
    const footerClearance = await page.evaluate(() => {
      const footer = document.querySelector(".site-footer").getBoundingClientRect();
      const barEl = document.querySelector("[data-result-share]").getBoundingClientRect();
      return { footerBottom: footer.bottom, barTop: barEl.top };
    });
    assert.ok(footerClearance.footerBottom <= footerClearance.barTop + 1, "footer should clear the fixed share bar");
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      0,
      "share bar must not add horizontal overflow",
    );
    await context.close();

    const nativeContext = await openPage(browser, { width: 390, height: 844 });
    await nativeContext.context.addInitScript(() => {
      Object.defineProperty(navigator, "share", {
        value: async (payload) => {
          window.__sharePayload = payload;
        },
        configurable: true,
      });
    });
    await nativeContext.page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await nativeContext.page.locator("[data-result]:not([hidden])").waitFor({ state: "visible" });
    await nativeContext.page.waitForFunction(
      () => document.querySelector("[data-result-share]")?.hasAttribute("hidden") === false,
    );
    const nativeBar = nativeContext.page.locator("[data-result-share]");
    const nativeActions = await nativeBar.locator("[data-mobile-share]").evaluateAll((buttons) =>
      buttons
        .filter((button) => getComputedStyle(button).display !== "none")
        .map((button) => button.dataset.mobileShare),
    );
    assert.deepEqual(nativeActions, ["native", "copy-link", "download-1x1"], "native share should keep all three actions");
    await nativeContext.page.locator('[data-mobile-share="native"]').click();
    await nativeContext.page.waitForFunction(() => window.__sharePayload);
    await nativeContext.page.waitForFunction(
      () => document.querySelector("[data-mobile-share-status]")?.textContent?.trim() === "Shared.",
    );
    const shared = await nativeContext.page.evaluate(() => window.__sharePayload);
    assert.ok(shared.url.endsWith("#result-pride"), "navigator.share should receive the result URL");
    const nativeFeedback = await nativeContext.page.locator("[data-mobile-share-status]").textContent();
    assert.equal(nativeFeedback?.trim(), "Shared.", "native share feedback");
    await nativeContext.context.close();

    const failingContext = await openPage(browser, { width: 390, height: 844 });
    await failingContext.context.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (text) => {
            window.__copiedText = text;
          },
        },
        configurable: true,
      });
      Object.defineProperty(navigator, "share", {
        value: async () => {
          throw new DOMException("Not supported", "NotSupportedError");
        },
        configurable: true,
      });
    });
    let failingDialogs = 0;
    failingContext.page.on("dialog", async (dialog) => {
      failingDialogs += 1;
      await dialog.dismiss();
    });
    await failingContext.page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await failingContext.page.locator("[data-result]:not([hidden])").waitFor({ state: "visible" });
    await failingContext.page.waitForFunction(
      () => document.querySelector("[data-result-share]")?.hasAttribute("hidden") === false,
    );
    await failingContext.page.locator('[data-mobile-share="native"]').click();
    await failingContext.page.waitForFunction(
      () =>
        document.querySelector("[data-mobile-share-status]")?.textContent?.trim() ===
        "Sharing is not available here. The link was copied.",
    );
    const failedActions = await failingContext.page
      .locator("[data-result-share] [data-mobile-share]")
      .evaluateAll((buttons) =>
        buttons.filter((button) => !button.hasAttribute("hidden")).map((button) => button.dataset.mobileShare),
      );
    assert.deepEqual(failedActions, ["copy-link", "download-1x1"], "failed native share should hide the native action");
    assert.ok(
      (await failingContext.page.evaluate(() => window.__copiedText))?.endsWith("#result-pride"),
      "failed native share should copy the result link",
    );
    assert.equal(failingDialogs, 0, "share fallback should not open a dialog");
    await failingContext.context.close();

    const wide = await openPage(browser, { width: 768, height: 1024 });
    await wide.page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await wide.page.locator("[data-result]:not([hidden])").waitFor({ state: "visible" });
    assert.equal(await wide.page.locator("[data-result-share]").isVisible(), false, "share bar should be hidden on wide screens");
    await wide.context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: mobile result share bar (fallback, link, feedback, clearance)");
}

// 8. The five inner quiz pages with zero GSC impressions in the 2026-11-29..2026-12-27 report:
// attachment-style, group-chat-role, historical-figure, love-language, us-president.
async function runSeoSummaries() {
  const pages = [
    { slug: "attachment-style", route: "/quizzes/attachment-style-quiz/", h1: "Attachment Style Quiz", phrase: "attachment style quiz" },
    { slug: "group-chat-role", route: "/quizzes/group-chat-role/", h1: "Group Chat Role Quiz", phrase: "group chat role quiz" },
    { slug: "historical-figure", route: "/quizzes/which-historical-figure-are-you/", h1: "Which Historical Figure Are You?", phrase: "historical figure quiz" },
    { slug: "love-language", route: "/quizzes/love-language-test/", h1: "Love Language Test", phrase: "love language quiz" },
    { slug: "us-president", route: "/quizzes/us-president-quiz/", h1: "US President Quiz", phrase: "us president quiz" },
  ];
  const browser = await launch("chromium");
  try {
    for (const spec of pages) {
      const entry = quizCatalog.find((candidate) => candidate.quiz.slug === spec.slug);
      assert.ok(entry, `${spec.slug}: missing quiz catalog entry`);
      const summary = entry.quiz.heroSummary;
      assert.ok(summary, `${spec.slug}: missing heroSummary data`);
      const { context, page } = await openPage(browser, { width: 390, height: 844 });
      await page.goto(`${BASE}${spec.route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const h1 = document.querySelector("h1");
        const h1Style = h1 ? getComputedStyle(h1) : null;
        const lineHeight = h1Style ? Number.parseFloat(h1Style.lineHeight) : 0;
        const summaryEl = document.querySelector(".hero-summary");
        const summaryRect = summaryEl?.getBoundingClientRect();
        const primary = document.querySelector(".hero .button--primary");
        const poster = document.querySelector(".poster-figure img");
        const posterRect = poster?.getBoundingClientRect();
        const lede = document.querySelector(".hero .hero-lede");
        return {
          h1: h1?.textContent?.trim(),
          h1Lines: h1 && lineHeight ? Math.round(h1.getBoundingClientRect().height / lineHeight) : 99,
          lede: lede?.textContent?.trim(),
          summary: summaryEl?.textContent?.trim(),
          summaryWords: summaryEl ? summaryEl.textContent.trim().split(/\s+/).length : 0,
          summaryTop: summaryRect?.top,
          summaryBottom: summaryRect?.bottom,
          summaryDisplay: summaryEl ? getComputedStyle(summaryEl).display : null,
          primaryTop: primary?.getBoundingClientRect().top,
          posterTop: posterRect?.top,
          posterVisible: posterRect
            ? Math.max(0, Math.min(posterRect.bottom, innerHeight) - Math.max(posterRect.top, 0))
            : 0,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      });

      assert.equal(metrics.h1, spec.h1, `${spec.route}: H1`);
      assert.ok(metrics.h1Lines <= 3, `${spec.route}: H1 lines ${metrics.h1Lines}`);
      assert.ok(metrics.lede?.toLowerCase().includes(spec.phrase), `${spec.route}: first paragraph phrase`);
      assert.equal(metrics.summary, summary, `${spec.route}: summary DOM`);
      assert.ok(metrics.summaryWords >= 40 && metrics.summaryWords <= 60, `${spec.route}: summary words`);
      assert.ok(metrics.summaryTop > 0, `${spec.route}: summary top`);
      assert.ok(metrics.summaryBottom < metrics.primaryTop, `${spec.route}: summary before Start`);
      assert.ok(metrics.summaryBottom < 844, `${spec.route}: summary fold`);
      assert.equal(metrics.summaryDisplay, "block", `${spec.route}: summary display`);
      assert.ok(metrics.primaryTop < 844, `${spec.route}: Start fold`);
      assert.ok(metrics.posterTop < 844, `${spec.route}: cover fold`);
      assert.ok(metrics.posterVisible > 100, `${spec.route}: cover visible ${metrics.posterVisible}px`);
      assert.ok(metrics.overflow <= 1, `${spec.route}: horizontal overflow ${metrics.overflow}px`);

      const response = await page.request.get(`${BASE}${spec.route}`);
      const html = await response.text();
      assert.equal(response.status(), 200, `${spec.route}: raw HTML status`);
      assert.ok(html.includes('class="hero-summary"'), `${spec.route}: summary in raw HTML`);
      assert.ok(html.includes(summary), `${spec.route}: summary text in raw HTML`);

      const faq = await page.evaluate(() => {
        for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
          try {
            const parsed = JSON.parse(script.textContent || "");
            const items = Array.isArray(parsed) ? parsed : [parsed];
            const faqPage = items.find((item) => item && item["@type"] === "FAQPage");
            if (faqPage) {
              return { count: faqPage.mainEntity?.length ?? 0, text: JSON.stringify(faqPage) };
            }
          } catch {
            // Ignore scripts outside the quiz structured-data array.
          }
        }
        return null;
      });
      assert.ok(faq, `${spec.route}: FAQ structured data missing`);
      assert.equal(faq.count, entry.quiz.faqs.length, `${spec.route}: FAQ schema count`);
      assert.equal(faq.text.includes(summary), false, `${spec.route}: summary must not be added to FAQ schema`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
  console.log("pass: five GSC-zero quiz summaries (SSR + word count)");
}

// 9. Quiz card: full-row options, disabled Continue, selected state, and bottom bar.
async function runQuizCard() {
  const browser = await launch("chromium");
  try {
    const { context, page } = await openPage(browser);
    await page.goto(`${BASE}/quizzes/love-language-test/`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    const question = page.locator("[data-quiz-question]:not([hidden])");
    await question.waitFor({ state: "visible" });
    const firstOption = question.locator(".quiz-option").first();
    const next = page.locator("[data-quiz-next]");

    const initial = await page.evaluate(() => {
      const nextButton = document.querySelector("[data-quiz-next]");
      const option = document.querySelector(".quiz-option");
      const shell = document.querySelector(".quiz-shell");
      const options = document.querySelector(".quiz-options");
      const optStyle = option ? getComputedStyle(option) : null;
      const shellStyle = shell ? getComputedStyle(shell) : null;
      const nextStyle = nextButton ? getComputedStyle(nextButton) : null;
      const optionRect = option?.getBoundingClientRect();
      return {
        next: nextButton
          ? {
              visible: !nextButton.hasAttribute("hidden"),
              disabled: nextButton.disabled,
              text: nextButton.textContent?.trim(),
              minHeight: nextStyle.minHeight,
              background: nextStyle.backgroundColor,
              width: nextButton.getBoundingClientRect().width,
            }
          : null,
        optionCount: document.querySelectorAll("[data-quiz-question]:not([hidden]) .quiz-option").length,
        option: option
          ? {
              height: optionRect.height,
              minHeight: optStyle.minHeight,
              paddingLeft: optStyle.paddingLeft,
              paddingRight: optStyle.paddingRight,
              border: optStyle.borderTopWidth,
              cursor: optStyle.cursor,
              width: optionRect.width,
            }
          : null,
        optionsGap: options ? getComputedStyle(options).rowGap : null,
        shell: shell
          ? {
              border: shellStyle.borderTopWidth,
              paddingBottom: parseFloat(shellStyle.paddingBottom),
            }
          : null,
      };
    });

    assert.ok(initial.next, "quiz card: missing Continue");
    assert.equal(initial.next.visible, true, "quiz card: Continue visible");
    assert.equal(initial.next.disabled, true, "quiz card: Continue disabled before a choice");
    assert.equal(initial.next.text, "Continue", "quiz card: Continue label");
    assert.equal(initial.next.minHeight, "48px", "quiz card: Continue height");
    assert.equal(initial.next.background, "rgb(220, 215, 230)", "quiz card: disabled Continue color");
    assert.equal(initial.optionCount, 4, "quiz card: four options");
    assert.ok(initial.option.height >= 44, `quiz card: option height ${initial.option.height}px`);
    assert.ok(parseFloat(initial.option.minHeight) >= 44, "quiz card: option min-height");
    assert.equal(initial.option.paddingLeft, "16px", "quiz card: option left padding");
    assert.equal(initial.option.paddingRight, "16px", "quiz card: option right padding");
    assert.ok(parseFloat(initial.option.border) <= 2, `quiz card: option border ${initial.option.border}`);
    assert.equal(initial.option.cursor, "pointer", "quiz card: option cursor");
    assert.equal(initial.optionsGap, "9px", "quiz card: option gap");
    assert.equal(initial.shell.border, "2px", "quiz card: outer border");
    assert.ok(initial.shell.paddingBottom >= 24, `quiz card: bottom padding ${initial.shell.paddingBottom}px`);
    assert.ok(
      Math.abs(initial.next.width - initial.option.width) < 2,
      "quiz card: Continue should span the card content width",
    );

    await firstOption.scrollIntoViewIfNeeded();
    await firstOption.hover();
    await page.waitForTimeout(250);
    const hoverBackground = await firstOption.evaluate((element) => getComputedStyle(element).backgroundColor);
    assert.equal(hoverBackground, "rgb(253, 236, 213)", "quiz card: option hover background");

    const box = await firstOption.boundingBox();
    assert.ok(box, "quiz card: option has no box");
    await page.mouse.click(box.x + box.width - 6, box.y + box.height / 2);
    await page.waitForTimeout(280);
    const selected = await page.evaluate(() => {
      const option = document.querySelector(".quiz-option");
      const input = option?.querySelector("input[type=radio]");
      const nextButton = document.querySelector("[data-quiz-next]");
      const optionStyle = option ? getComputedStyle(option) : null;
      const inputStyle = input ? getComputedStyle(input) : null;
      const nextStyle = nextButton ? getComputedStyle(nextButton) : null;
      return {
        checked: input?.checked,
        rowBackground: optionStyle?.backgroundColor,
        rowBorder: optionStyle?.borderColor,
        radioBackground: inputStyle?.backgroundColor,
        radioBorder: inputStyle?.borderColor,
        nextDisabled: nextButton?.disabled,
        nextBackground: nextStyle?.backgroundColor,
      };
    });
    assert.equal(selected.checked, true, "quiz card: clicking the row selects the option");
    assert.equal(selected.rowBackground, "rgb(255, 240, 242)", "quiz card: selected row background");
    assert.equal(selected.rowBorder, "rgb(239, 163, 174)", "quiz card: selected row border");
    assert.equal(selected.radioBackground, "rgb(200, 40, 63)", "quiz card: selected radio fill");
    assert.equal(selected.radioBorder, "rgb(200, 40, 63)", "quiz card: selected radio border");
    assert.equal(selected.nextDisabled, false, "quiz card: Continue enabled after a choice");
    assert.equal(selected.nextBackground, "rgb(200, 40, 63)", "quiz card: enabled Continue color");
    await shot(page, "quiz-card-selected-390");

    await next.click();
    await waitForQuestion(page, 2);
    await page.waitForTimeout(250);
    const after = await page.evaluate(() => {
      const nextButton = document.querySelector("[data-quiz-next]");
      const meta = document.querySelector(".quiz-meta");
      const note = document.querySelector(".quiz-note");
      const back = document.querySelector(".quiz-back");
      const shell = document.querySelector(".quiz-shell");
      const noteRect = note?.getBoundingClientRect();
      const backRect = back?.getBoundingClientRect();
      const shellRect = shell?.getBoundingClientRect();
      const noteStyle = note ? getComputedStyle(note) : null;
      const metaStyle = meta ? getComputedStyle(meta) : null;
      return {
        nextDisabled: nextButton?.disabled,
        nextText: nextButton?.textContent?.trim(),
        undoVisible: !document.querySelector("[data-quiz-undo]")?.hasAttribute("hidden"),
        undoText: document.querySelector("[data-quiz-undo-text]")?.textContent?.trim(),
        clearVisible: !document.querySelector("[data-quiz-clear]")?.hasAttribute("hidden"),
        backEnabled: back ? !back.disabled : null,
        metaChildren: meta?.children.length,
        metaJustify: metaStyle?.justifyContent,
        metaWrap: metaStyle?.flexWrap,
        noteFontSize: noteStyle?.fontSize,
        noteTextAlign: noteStyle?.textAlign,
        noteLeft: noteRect?.left,
        noteRight: noteRect?.right,
        backLeft: backRect?.left,
        backRight: backRect?.right,
        shellRight: shellRect?.right,
      };
    });
    assert.equal(after.nextDisabled, true, "quiz card: next Continue starts disabled");
    assert.equal(after.nextText, "Continue", "quiz card: next Continue label");
    assert.equal(after.undoVisible, true, "quiz card: Undo after Continue");
    assert.equal(after.undoText, "Back to question 1", "quiz card: Undo target");
    assert.equal(after.clearVisible, true, "quiz card: Start over after progress");
    assert.equal(after.backEnabled, true, "quiz card: Back enabled at question 2");
    assert.equal(after.metaChildren, 2, "quiz card: bottom bar has Back and note");
    assert.equal(after.metaJustify, "space-between", "quiz card: bottom bar alignment");
    assert.equal(after.metaWrap, "nowrap", "quiz card: bottom bar stays on one row");
    assert.ok(parseFloat(after.noteFontSize) >= 12, `quiz card: note size ${after.noteFontSize}`);
    assert.equal(after.noteTextAlign, "right", "quiz card: note alignment");
    assert.ok(after.backLeft < after.noteLeft, "quiz card: Back left / note right");
    assert.ok(after.noteRight <= after.shellRight, "quiz card: note stays inside the card");
    await shot(page, "quiz-card-q2-390");
    await context.close();
  } finally {
    await browser.close();
  }
  console.log("pass: quiz card options, Continue, and bottom bar");
}

// 9. Mobile first screen on the home page and three quiz detail pages.
async function runMobileFirstScreen() {
  const browser = await launch("chromium");
  try {
    for (const route of [
      "/",
      "/quizzes/7-heavenly-virtues-test/",
      "/quizzes/love-language-test/",
      "/quizzes/us-president-quiz/",
    ]) {
      const { context, page } = await openPage(browser, { width: 390, height: 844 });
      await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const h1 = document.querySelector("h1");
        const h1Style = h1 ? getComputedStyle(h1) : null;
        const h1Rect = h1?.getBoundingClientRect();
        const lineHeight = h1Style ? Number.parseFloat(h1Style.lineHeight) : 0;
        const header = document.querySelector(".site-header");
        const cta = document.querySelector(".site-header .nav-cta");
        const toggle = document.querySelector(".site-header .nav-toggle");
        const toggleRect = toggle?.getBoundingClientRect();
        const visibleHeaderRedCount = Array.from(
          document.querySelectorAll(".site-header .nav-cta, .site-header .button--primary"),
        ).filter((element) => {
          if (!(element instanceof HTMLElement) || element.offsetParent === null) return false;
          return getComputedStyle(element).backgroundColor === "rgb(200, 40, 63)";
        }).length;
        return {
          h1: h1
            ? {
                text: h1.textContent?.trim(),
                fontSize: Number.parseFloat(h1Style.fontSize),
                lineHeight,
                lines: lineHeight ? Math.round(h1Rect.height / lineHeight) : 99,
                marginBottom: Number.parseFloat(h1Style.marginBottom),
                rect: {
                  left: h1Rect.left,
                  right: h1Rect.right,
                  top: h1Rect.top,
                  bottom: h1Rect.bottom,
                },
              }
            : null,
          eyebrow: (() => {
            const element = document.querySelector(".hero .eyebrow");
            if (!element) return null;
            const s = getComputedStyle(element);
            const r = element.getBoundingClientRect();
            return {
              top: r.top,
              bottom: r.bottom,
              fontSize: s.fontSize,
              color: s.color,
              background: s.backgroundColor,
              border: s.borderTopWidth,
              boxShadow: s.boxShadow,
              textTransform: s.textTransform,
            };
          })(),
          summary: (() => {
            const element = document.querySelector(".hero-summary");
            if (!element) return null;
            const r = element.getBoundingClientRect();
            return {
              text: element.textContent?.trim(),
              words: element.textContent?.trim().split(/\s+/).length ?? 0,
              top: r.top,
              bottom: r.bottom,
              fontSize: getComputedStyle(element).fontSize,
              display: getComputedStyle(element).display,
            };
          })(),
          primary: (() => {
            const element = document.querySelector(".hero .button--primary");
            if (!element) return null;
            const s = getComputedStyle(element);
            const r = element.getBoundingClientRect();
            return {
              count: document.querySelectorAll(".hero .button--primary").length,
              text: element.textContent?.trim(),
              top: r.top,
              bottom: r.bottom,
              background: s.backgroundColor,
              minHeight: s.minHeight,
            };
          })(),
          poster: (() => {
            const element = document.querySelector(".poster-figure img");
            if (!element) return null;
            const r = element.getBoundingClientRect();
            return {
              top: r.top,
              bottom: r.bottom,
              visible: Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)),
            };
          })(),
          secondary: (() => {
            const element = document.querySelector(".hero .button--secondary");
            if (!element) return null;
            const s = getComputedStyle(element);
            const r = element.getBoundingClientRect();
            return {
              count: document.querySelectorAll(".hero .button--secondary").length,
              text: element.textContent?.trim(),
              top: r.top,
              bottom: r.bottom,
              height: r.height,
              background: s.backgroundColor,
              border: s.borderTopWidth,
              boxShadow: s.boxShadow,
              minHeight: s.minHeight,
              display: s.display,
              decoration: s.textDecorationLine,
              whiteSpace: s.whiteSpace,
              arrow: getComputedStyle(element, "::after").content,
            };
          })(),
          trust: (() => {
            const element = document.querySelector(".hero-trust");
            if (!element) return null;
            const s = getComputedStyle(element);
            const r = element.getBoundingClientRect();
            return {
              top: r.top,
              bottom: r.bottom,
              fontSize: s.fontSize,
              color: s.color,
              letterSpacing: s.letterSpacing,
            };
          })(),
          lede: (() => {
            const element = document.querySelector(".hero .hero-lede");
            if (!element) return null;
            const r = element.getBoundingClientRect();
            return { top: r.top, bottom: r.bottom };
          })(),
          header: {
            detail: header?.getAttribute("data-quiz-detail"),
            ctaDisplay: cta ? getComputedStyle(cta).display : null,
            ctaText: cta?.textContent?.trim(),
            toggle: toggle
              ? {
                  width: toggleRect.width,
                  height: toggleRect.height,
                  background: getComputedStyle(toggle).backgroundColor,
                  border: getComputedStyle(toggle).borderTopWidth,
                  boxShadow: getComputedStyle(toggle).boxShadow,
                  fontSize: getComputedStyle(toggle).fontSize,
                  before: getComputedStyle(toggle, "::before").content,
                  after: getComputedStyle(toggle, "::after").content,
                  ariaLabel: toggle.getAttribute("aria-label"),
                }
              : null,
            redCount: visibleHeaderRedCount,
          },
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      });

      assert.ok(metrics.h1, `${route}: missing H1`);
      assert.equal(metrics.h1.fontSize, 31.2, `${route}: H1 font`);
      assert.equal(metrics.h1.lineHeight, 34.32, `${route}: H1 line-height`);
      assert.ok(metrics.h1.lines <= 3, `${route}: H1 uses ${metrics.h1.lines} lines`);
      assert.equal(metrics.h1.marginBottom, 7, `${route}: H1 margin-bottom`);
      assert.ok(metrics.h1.rect.top >= 0 && metrics.h1.rect.bottom < 844, `${route}: H1 fold`);
      assert.ok(metrics.h1.rect.left >= 16 && metrics.h1.rect.left <= 20, `${route}: H1 left pad`);
      assert.ok(390 - metrics.h1.rect.right >= 16 && 390 - metrics.h1.rect.right <= 20, `${route}: H1 right pad`);
      assert.ok(metrics.eyebrow, `${route}: missing eyebrow`);
      assert.equal(metrics.eyebrow.fontSize, "12px", `${route}: eyebrow size`);
      assert.equal(metrics.eyebrow.color, "rgb(74, 74, 85)", `${route}: eyebrow color`);
      assert.equal(metrics.eyebrow.background, "rgba(0, 0, 0, 0)", `${route}: eyebrow background`);
      assert.equal(metrics.eyebrow.border, "0px", `${route}: eyebrow border`);
      assert.equal(metrics.eyebrow.boxShadow, "none", `${route}: eyebrow shadow`);
      assert.equal(metrics.eyebrow.textTransform, "none", `${route}: eyebrow text-transform`);
      assert.ok(
        metrics.eyebrow.top - metrics.h1.rect.bottom >= 6 &&
          metrics.eyebrow.top - metrics.h1.rect.bottom <= 8,
        `${route}: H1-to-eyebrow gap ${metrics.eyebrow.top - metrics.h1.rect.bottom}px`,
      );
      const hasSummary = Boolean(metrics.summary);
      if (hasSummary) {
        assert.ok(metrics.summary.words >= 40 && metrics.summary.words <= 60, `${route}: summary words`);
        assert.ok(metrics.summary.text.startsWith("Take the "), `${route}: summary lead`);
        assert.ok(
          metrics.summary.text.includes("14 questions, 2 minutes, no sign-up."),
          `${route}: summary structure`,
        );
        assert.equal(metrics.summary.display, "block", `${route}: summary display`);
        assert.ok(metrics.summary.top > metrics.eyebrow.bottom, `${route}: summary after eyebrow`);
        assert.ok(metrics.summary.bottom < metrics.primary.top, `${route}: summary before primary`);
        assert.ok(metrics.summary.bottom < 844, `${route}: summary fold`);
      }
      assert.ok(metrics.primary, `${route}: missing primary`);
      assert.equal(metrics.primary.count, 1, `${route}: primary count`);
      assert.equal(metrics.primary.text, "Start the test", `${route}: primary text`);
      assert.equal(metrics.primary.background, "rgb(200, 40, 63)", `${route}: primary color`);
      assert.equal(metrics.primary.minHeight, "44px", `${route}: primary height`);
      assert.ok(metrics.primary.top > metrics.eyebrow.bottom, `${route}: primary after eyebrow`);
      if (hasSummary) {
        assert.ok(metrics.primary.top > metrics.summary.bottom, `${route}: primary after summary`);
      }
      assert.ok(metrics.primary.bottom < 844, `${route}: primary fold`);
      assert.ok(metrics.poster, `${route}: missing cover`);
      assert.ok(metrics.poster.top > metrics.primary.bottom, `${route}: cover after primary`);
      assert.ok(metrics.poster.top < 844, `${route}: cover fold`);
      assert.ok(metrics.poster.visible > 100, `${route}: cover visible ${metrics.poster.visible}px`);
      assert.ok(metrics.secondary, `${route}: missing secondary link`);
      assert.equal(metrics.secondary.count, 1, `${route}: secondary count`);
      assert.equal(metrics.secondary.background, "rgba(0, 0, 0, 0)", `${route}: secondary background`);
      assert.equal(metrics.secondary.border, "0px", `${route}: secondary border`);
      assert.equal(metrics.secondary.boxShadow, "none", `${route}: secondary shadow`);
      assert.equal(metrics.secondary.minHeight, "44px", `${route}: secondary min-height`);
      assert.ok(metrics.secondary.height >= 44, `${route}: secondary height ${metrics.secondary.height}px`);
      assert.ok(["flex", "inline-flex"].includes(metrics.secondary.display), `${route}: secondary display`);
      assert.equal(metrics.secondary.decoration, "underline", `${route}: secondary underline`);
      assert.equal(metrics.secondary.whiteSpace, "nowrap", `${route}: secondary nowrap`);
      assert.notEqual(metrics.secondary.arrow, "none", `${route}: secondary arrow`);
      assert.ok(metrics.secondary.top > metrics.poster.bottom, `${route}: secondary after cover`);
      if (!hasSummary) {
        assert.ok(metrics.secondary.top < 844, `${route}: secondary fold`);
      }
      assert.ok(metrics.trust, `${route}: missing trust line`);
      assert.equal(metrics.trust.fontSize, "12px", `${route}: trust font`);
      assert.equal(metrics.trust.color, "rgb(74, 74, 85)", `${route}: trust color`);
      assert.ok(
        ["normal", "0px"].includes(metrics.trust.letterSpacing),
        `${route}: trust letter-spacing ${metrics.trust.letterSpacing}`,
      );
      assert.ok(
        metrics.trust.top - metrics.secondary.bottom >= 10 &&
          metrics.trust.top - metrics.secondary.bottom <= 12,
        `${route}: secondary-to-trust gap ${metrics.trust.top - metrics.secondary.bottom}px`,
      );
      assert.ok(metrics.lede, `${route}: missing lede`);
      assert.ok(metrics.lede.top > metrics.trust.bottom, `${route}: lede after trust`);

      if (route === "/") {
        assert.equal(metrics.header.ctaDisplay !== "none", true, `${route}: home header CTA`);
        assert.equal(metrics.header.ctaText, "Take the test", `${route}: home CTA text`);
        assert.equal(metrics.header.redCount, 1, `${route}: home header red primary`);
      } else {
        assert.equal(metrics.header.detail, "true", `${route}: detail marker`);
        assert.equal(metrics.header.ctaDisplay, "none", `${route}: inner header CTA should be hidden`);
        assert.equal(metrics.header.redCount, 0, `${route}: inner header red primary`);
      }
      assert.equal(metrics.header.toggle.width, 44, `${route}: menu width`);
      assert.equal(metrics.header.toggle.height, 44, `${route}: menu height`);
      assert.equal(metrics.header.toggle.background, "rgba(0, 0, 0, 0)", `${route}: menu background`);
      assert.equal(metrics.header.toggle.border, "0px", `${route}: menu border`);
      assert.equal(metrics.header.toggle.boxShadow, "none", `${route}: menu shadow`);
      assert.equal(metrics.header.toggle.fontSize, "0px", `${route}: menu text hidden`);
      assert.notEqual(metrics.header.toggle.before, "none", `${route}: hamburger bar`);
      assert.notEqual(metrics.header.toggle.after, "none", `${route}: hamburger bar`);
      assert.equal(metrics.header.toggle.ariaLabel, "Open menu", `${route}: menu aria-label`);
      assert.ok(metrics.overflow <= 1, `${route}: horizontal overflow ${metrics.overflow}px`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
  console.log("pass: mobile first screen (home + 3 quiz pages)");
}

// 9. Narrow widths: no horizontal overflow, no console/request errors.
async function runWidths() {
  const browser = await launch("chromium");
  try {
    for (const width of [390, 360, 320]) {
      const { context, page } = await openPage(browser, { width, height: 800 });
      for (const route of ["/", "/quizzes/", "/quizzes/group-chat-role/"]) {
        await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
        await assertNoOverflow(page, `${route} at ${width}px`);
      }
      await page.goto(`${BASE}/#result-pride`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await setStored(page, storedResult("envy"));
    await page.goto(`${BASE}/privacy/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.ok((await page.locator("main").innerText()).includes("Delete saved data"));
    await page.locator("[data-delete-local-data]").click();
    await page.waitForFunction(
      () => document.querySelector("[data-delete-local-data-status]")?.textContent?.includes("deleted"),
    );
    assert.equal(await page.evaluate(() => window.localStorage.length), 0, "privacy delete left data behind");

    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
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
  await runResultShareBar();
  await runLibrary();
  await runSeoSummaries();
  await runQuizCard();
  await runMobileFirstScreen();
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
