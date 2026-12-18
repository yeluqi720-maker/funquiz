import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { quizCatalog } from "../src/data/quiz-catalog.ts";
import { scoreQuiz } from "../src/lib/quiz-engine.ts";

const BASE = process.env.QUIZ_SMOKE_URL || "http://localhost:4321";
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const failures = [];
const consoleErrors = [];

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

    if (wantTie && result.topAxes.length > 1) {
      return {
        picks,
        expectedName: quiz.results.find((candidate) => candidate.axis === result.topAxes[0]).name,
      };
    }
    if (!wantTie && result.uniqueTopAxis) {
      return {
        picks,
        expectedName: quiz.results.find((candidate) => candidate.axis === result.uniqueTopAxis).name,
      };
    }
  }

  throw new Error(`${quiz.slug}: could not find ${wantTie ? "a tie" : "a unique result"} pick sequence`);
}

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

async function checkResultChrome(page, entry) {
  const title = await page.locator("#result-title").innerText();
  assert.ok(title.trim().length > 0, "result title should be present");
  assert.ok((await page.evaluate(() => location.hash)).startsWith("#result-"));
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    new URL(entry.href, "https://www.funquiz.lol").href,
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
  const expectedMedia = encodeURIComponent(new URL(entry.quiz.ogImage, "https://www.funquiz.lol").href);
  assert.ok(pinterest?.includes(expectedMedia), "Pinterest media should use the quiz OG image");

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

async function runMainFlow(entry, viewport, picks, expectedName) {
  const { quiz } = entry;
  const { context, page } = await openPage(viewport);
  try {
    await page.goto(BASE + entry.href, { waitUntil: "networkidle" });
    assert.ok(await page.locator(".quiz-app").isVisible(), "quiz app should be visible");
    assert.equal(await page.locator("h1").count(), 1);

    const poster = page.locator(".poster-figure img");
    await poster.waitFor({ state: "visible" });
    const posterState = await poster.evaluate((image) => ({
      complete: image.complete,
      naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight,
      src: image.getAttribute("src"),
      alt: image.getAttribute("alt"),
    }));
    assert.equal(posterState.complete, true, `${entry.href}: poster did not load`);
    assert.equal(posterState.naturalWidth, 900, `${entry.href}: poster width`);
    assert.equal(posterState.naturalHeight, 1125, `${entry.href}: poster height`);
    assert.equal(posterState.src, entry.poster.image, `${entry.href}: poster source`);
    assert.ok((posterState.alt ?? "").length >= 80, `${entry.href}: poster alt`);

    await finishQuiz(page, picks, false);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    if (viewport.width >= 1000) await checkResultChrome(page, entry);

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
      await page.evaluate((key) => window.localStorage.getItem(key), `funquiz.quiz.v1.${quiz.slug}`),
      null,
    );
  } finally {
    await context.close();
  }
}

async function runTieFlow(entry, picks, expectedName) {
  const { context, page } = await openPage({ width: 1440, height: 1000 });
  try {
    await page.goto(BASE + entry.href, { waitUntil: "networkidle" });
    await finishQuiz(page, picks, true);
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
  } finally {
    await context.close();
  }
}

async function runHashResultFlow(entry, axisId, expectedName) {
  const { context, page } = await openPage({ width: 1440, height: 1000 });
  try {
    await page.goto(`${BASE}${entry.href}#result-${axisId}`, { waitUntil: "networkidle" });
    const result = page.locator("[data-result]:not([hidden])");
    await result.waitFor({ state: "visible" });
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
  } finally {
    await context.close();
  }
}

async function runLibraryFlow() {
  const { context, page } = await openPage({ width: 1440, height: 1000 });
  try {
    await page.goto(`${BASE}/quizzes/`, { waitUntil: "networkidle" });
    assert.equal(await page.locator("h1").innerText(), "All Quizzes");
    assert.equal(await page.locator("a.index-card").count(), quizCatalog.length);
    assert.equal(await page.locator(".library-category").count(), 5);
    assert.equal(await page.locator("h1").count(), 1);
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
  for (const entry of quizCatalog) {
    const { picks, expectedName } = findPicks(entry.quiz, false);
    await runMainFlow(entry, { width: 1440, height: 1000 }, picks, expectedName);
    await runMainFlow(entry, { width: 390, height: 844 }, picks, expectedName);
  }
  for (const entry of quizCatalog) {
    const { picks, expectedName } = findPicks(entry.quiz, true);
    await runTieFlow(entry, picks, expectedName);
  }
  for (const entry of quizCatalog) {
    await runHashResultFlow(entry, entry.quiz.axes[0].id, entry.quiz.results[0].name);
  }
  await runLibraryFlow();
  await runNoJsFlow();

  assert.deepEqual(consoleErrors, [], `console errors: ${consoleErrors.join(" | ")}`);
  console.log(
    `quiz smoke: passed (${quizCatalog.length} quizzes, desktop + mobile, tie-break, hash, resume, retake, clear, share cards, library, no-JS)`,
  );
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
