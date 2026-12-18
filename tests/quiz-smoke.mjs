import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const BASE = process.env.QUIZ_SMOKE_URL || "http://localhost:4321";
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const failures = [];
const consoleErrors = [];

const NON_TIE_PICKS = [2, 1, 3, 2, 0, 2, 1, 2, 3, 1, 0, 3, 2, 1];
const TIE_PICKS = [1, 3, 3, 0, 2, 2, 0, 3, 3, 1, 3, 0, 0, 3];

async function openPage(viewport, options = {}) {
  const context = await browser.newContext({
    viewport,
    acceptDownloads: true,
    ...options,
  });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(String(error)));
  return { context, page };
}

async function finishQuiz(page, picks, expectTieBreak) {
  for (let index = 0; index < picks.length; index += 1) {
    const question = page.locator("[data-quiz-question]:not([hidden])");
    await question.waitFor({ state: "visible" });
    await question.locator(".quiz-option").nth(picks[index]).click();

    if (index < picks.length - 1) {
      await page.waitForFunction(
        (expected) =>
          document.querySelector("[data-progress-label]")?.textContent?.trim() === expected,
        `Question ${index + 2} of ${picks.length}`,
      );
    } else {
      await page.waitForFunction(() => {
        const result = document.querySelector("[data-result]");
        const tiebreak = document.querySelector("[data-quiz-tiebreak]");
        return Boolean(
          (result && !result.hidden) || (tiebreak && !tiebreak.hidden),
        );
      });
    }
  }

  if (expectTieBreak) {
    const tiebreak = page.locator("[data-quiz-tiebreak]:not([hidden])");
    await tiebreak.waitFor({ state: "visible" });
    await tiebreak.locator(".quiz-option").first().click();
    await page.waitForFunction(() => {
      const result = document.querySelector("[data-result]");
      return Boolean(result && !result.hidden);
    });
  }

  const result = page.locator("[data-result]:not([hidden])");
  await result.waitFor({ state: "visible" });
  return result;
}

async function checkResultChrome(page) {
  const title = await page.locator("#result-title").innerText();
  assert.ok(title.trim().length > 0, "result title should be present");
  assert.ok((await page.evaluate(() => location.hash)).startsWith("#result-"));
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://www.funquiz.lol/" + (page.url().includes("/quizzes/") ? "quizzes/7-heavenly-virtues-test/" : ""),
    "canonical must remain clean while the hash changes",
  );

  const preview = await page.locator(".share-canvas").evaluate((canvas) => ({
    width: canvas.width,
    height: canvas.height,
  }));
  assert.deepEqual(preview, { width: 1080, height: 1080 });

  const x = await page.locator('[data-share="x"]').getAttribute("href");
  const pinterest = await page.locator('[data-share="pinterest"]').getAttribute("href");
  assert.ok(x?.startsWith("https://x.com/intent/tweet?"));
  assert.ok(pinterest?.startsWith("https://www.pinterest.com/pin/create/button/?"));
  assert.ok(pinterest?.includes("og%2Fseven-deadly-sins-test.png") || pinterest?.includes("og%2F7-heavenly-virtues-test.png"));

  const squareDownload = page.waitForEvent("download");
  await page.locator('[data-share="download-1x1"]').click();
  const square = await squareDownload;
  assert.match(square.suggestedFilename(), /-1x1\.png$/);

  const tallDownload = page.waitForEvent("download");
  await page.locator('[data-share="download-9x16"]').click();
  const tall = await tallDownload;
  assert.match(tall.suggestedFilename(), /-9x16\.png$/);

  await page.locator('[data-share="copy-link"]').click();
  await page.waitForFunction(
    () => document.querySelector(".share-status")?.textContent === "Link copied.",
    undefined,
    { timeout: 5000 },
  );
}

async function runMainFlow(path, viewport, picks, expectedName, expectTieBreak = false) {
  const { context, page } = await openPage(viewport);
  try {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    assert.ok(await page.locator(".quiz-app").isVisible(), "quiz app should be visible");
    assert.equal(await page.locator("h1").count(), 1);

    await finishQuiz(page, picks, expectTieBreak);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    if (viewport.width >= 1000) await checkResultChrome(page);

    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    await page.locator("[data-retake]").click();
    await page.locator("[data-quiz-question]:not([hidden])").waitFor({ state: "visible" });
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 1 of 14");

    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").first().click();
    await page.waitForFunction(
      () => document.querySelector("[data-progress-label]")?.textContent?.trim() === "Question 2 of 14",
    );
    await page.reload({ waitUntil: "networkidle" });
    const resume = page.locator("[data-quiz-resume]:not([hidden])");
    await resume.waitFor({ state: "visible" });
    assert.equal(await resume.locator("[data-quiz-resume-go]").innerText(), "Continue");
    await resume.locator("[data-quiz-resume-go]").click();
    await page.locator("[data-quiz-question]:not([hidden])").waitFor({ state: "visible" });
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 2 of 14");

    await page.locator("[data-quiz-clear]").click();
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 1 of 14");
    assert.equal(
      await page.evaluate(() => {
        const key = location.pathname.includes("/quizzes/")
          ? "funquiz.quiz.v1.7-heavenly-virtues"
          : "funquiz.quiz.v1.seven-deadly-sins";
        return window.localStorage.getItem(key);
      }),
      null,
    );
  } finally {
    await context.close();
  }
}

async function runTieFlow(path, expectedName) {
  const { context, page } = await openPage({ width: 1440, height: 1000 });
  try {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await finishQuiz(page, TIE_PICKS, true);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
  } finally {
    await context.close();
  }
}

async function runHashResultFlow(path, expectedName) {
  const { context, page } = await openPage({ width: 1440, height: 1000 });
  try {
    await page.goto(`${BASE}${path}#result-${expectedName === "The Matchstick" ? "wrath" : "kindness"}`, {
      waitUntil: "networkidle",
    });
    const result = page.locator("[data-result]:not([hidden])");
    await result.waitFor({ state: "visible" });
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
  } finally {
    await context.close();
  }
}

async function runNoJsFlow() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  try {
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await page.locator("p.noscript-note").waitFor({ state: "visible" });
    assert.ok(await page.locator("p.noscript-note").isVisible());
    assert.ok(await page.locator("h1").isVisible());
    assert.equal(await page.locator(".quiz-app").isVisible(), false);
  } finally {
    await context.close();
  }
}

try {
  await runMainFlow("/", { width: 1440, height: 1000 }, NON_TIE_PICKS, "The Headliner");
  await runMainFlow("/", { width: 390, height: 844 }, NON_TIE_PICKS, "The Headliner");
  await runMainFlow("/quizzes/7-heavenly-virtues-test/", { width: 1440, height: 1000 }, NON_TIE_PICKS, "The Quiet Flex");
  await runMainFlow("/quizzes/7-heavenly-virtues-test/", { width: 390, height: 844 }, NON_TIE_PICKS, "The Quiet Flex");
  await runTieFlow("/", "The Side-Eye");
  await runTieFlow("/quizzes/7-heavenly-virtues-test/", "The Soft Landing");
  await runHashResultFlow("/", "The Matchstick");
  await runHashResultFlow("/quizzes/7-heavenly-virtues-test/", "The Soft Landing");
  await runNoJsFlow();

  assert.deepEqual(consoleErrors, [], `console errors: ${consoleErrors.join(" | ")}`);
  console.log("quiz smoke: passed (desktop + mobile, both tests, tie-break, hash, resume, retake, clear, share cards, no-JS)");
} catch (error) {
  failures.push(error);
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser.close();
  if (failures.length === 0 && consoleErrors.length > 0) {
    process.exitCode = 1;
  }
}
