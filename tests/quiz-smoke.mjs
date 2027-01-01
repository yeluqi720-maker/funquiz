import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { quizCatalog } from "../src/data/quiz-catalog.ts";
import { scoreQuiz } from "../src/lib/quiz-engine.ts";

const BASE = process.env.QUIZ_SMOKE_URL || "http://localhost:4321";
const browser = await chromium.launch({
  headless: true,
  channel: process.env.QUIZ_BROWSER_CHANNEL || undefined,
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

async function assertNoHorizontalOverflow(page, label) {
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

async function assertMobileH1(page, label) {
  const isLibrary = (await page.locator(".hero--library").count()) > 0;
  const metrics = await page.locator("h1").first().evaluate((element) => {
    const style = getComputedStyle(element);
    const lineHeight = Number.parseFloat(style.lineHeight);
    return {
      fontSize: Number.parseFloat(style.fontSize),
      letterSpacing: Number.parseFloat(style.letterSpacing),
      lineHeight,
      marginBottom: Number.parseFloat(style.marginBottom),
      lines: lineHeight ? Math.round(element.getBoundingClientRect().height / lineHeight) : 99,
      text: element.textContent?.trim(),
    };
  });

  const expectedFont = isLibrary ? 38.4 : 31.2;
  assert.ok(
    Math.abs(metrics.fontSize - expectedFont) < 0.2,
    `${label}: mobile H1 font size is ${metrics.fontSize}px`,
  );
  assert.ok(
    Math.abs(metrics.letterSpacing + metrics.fontSize * 0.02) < 0.2,
    `${label}: mobile H1 letter spacing is ${metrics.letterSpacing}px`,
  );
  assert.ok(metrics.lines <= 3, `${label}: H1 wraps to ${metrics.lines} lines (${metrics.text})`);
  if (!isLibrary) {
    assert.ok(
      Math.abs(metrics.lineHeight - metrics.fontSize * 1.1) < 0.2,
      `${label}: mobile H1 line-height is ${metrics.lineHeight}px`,
    );
    assert.ok(
      Math.abs(metrics.marginBottom - 7) < 0.2,
      `${label}: mobile H1 margin-bottom is ${metrics.marginBottom}px`,
    );
  }
}

async function assertMobileHeroTypography(page, label) {
  const styles = await page.evaluate(() => {
    const read = (selector) => {
      const element = document.querySelector(selector);
      if (!element) return null;
      const style = getComputedStyle(element);
      return {
        color: style.color,
        fontSize: style.fontSize,
        lineHeight: style.lineHeight,
      };
    };
    return { lede: read(".hero-lede"), note: read(".quiz-note") };
  });

  assert.ok(styles.lede, `${label}: missing .hero-lede`);
  for (const [name, style] of Object.entries(styles)) {
    if (!style) continue;
    assert.equal(style.color, "rgb(59, 53, 84)", `${label}: ${name} color`);
    assert.equal(style.fontSize, "14px", `${label}: ${name} size`);
    assert.equal(style.lineHeight, "21px", `${label}: ${name} line-height`);
  }
}

async function assertPosterVisibility(page, label) {
  const metrics = await page.locator(".poster-figure img").evaluate((image) => {
    const rect = image.getBoundingClientRect();
    const visible = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
    return {
      height: rect.height,
      visible,
      ratio: rect.height ? visible / rect.height : 0,
      bottom: rect.bottom,
      viewport: window.innerHeight,
    };
  });

  assert.ok(metrics.height > 0, `${label}: hero poster has no height`);
  assert.ok(
    metrics.bottom <= metrics.viewport + 1 || metrics.ratio >= 0.5,
    `${label}: only ${(metrics.ratio * 100).toFixed(0)}% of the hero poster is visible at 390x844`,
  );
}

async function assertQuizChrome(page, label) {
  const metrics = await page.evaluate(() => {
    const style = (selector) => {
      const element = document.querySelector(selector);
      return element ? getComputedStyle(element) : null;
    };
    const track = style(".quiz-progress-track");
    const fill = style(".quiz-progress-fill");
    const progress = style(".quiz-progress-label");
    const back = style(".quiz-back");
    const meta = style(".quiz-meta");
    const clear = document.querySelector("[data-quiz-clear]");
    const undo = document.querySelector("[data-quiz-undo]");
    const next = document.querySelector("[data-quiz-next]");
    const headerCta = document.querySelector(".site-header .nav-cta");

    return {
      trackHeight: track?.height,
      trackRadius: track?.borderRadius,
      fillRadius: fill?.borderRadius,
      progressSize: progress?.fontSize,
      backBackground: back?.backgroundColor,
      backBorder: back?.borderTopWidth,
      backMinHeight: back?.minHeight,
      backMinWidth: back?.minWidth,
      metaAlign: meta?.alignItems,
      clearHidden: clear?.hasAttribute("hidden"),
      clearText: clear?.textContent?.trim(),
      undoHidden: undo?.hasAttribute("hidden"),
      nextCount: document.querySelectorAll("[data-quiz-next]").length,
      nextHidden: next?.hasAttribute("hidden"),
      nextText: next?.textContent?.trim(),
      nextDisabled: next?.disabled,
      nextBackground: next ? getComputedStyle(next).backgroundColor : null,
      actionsCount: document.querySelectorAll(".quiz-actions").length,
      headerCtaText: headerCta?.textContent?.trim(),
      headerCtaHref: headerCta?.getAttribute("href"),
    };
  });

  assert.equal(metrics.trackHeight, "7px", `${label}: progress track height`);
  assert.equal(metrics.trackRadius, "999px", `${label}: progress track radius`);
  assert.equal(metrics.fillRadius, "999px", `${label}: progress fill radius`);
  assert.equal(metrics.progressSize, "12.48px", `${label}: progress label size`);
  assert.equal(metrics.backBackground, "rgba(0, 0, 0, 0)", `${label}: Back background`);
  assert.equal(metrics.backBorder, "0px", `${label}: Back border`);
  assert.equal(metrics.backMinHeight, "44px", `${label}: Back tap height`);
  assert.equal(metrics.backMinWidth, "44px", `${label}: Back tap width`);
  assert.equal(metrics.metaAlign, "center", `${label}: meta alignment`);
  assert.equal(metrics.clearHidden, true, `${label}: Start over should be hidden on a fresh quiz`);
  assert.equal(metrics.clearText, "Start over", `${label}: reset label`);
  assert.equal(metrics.undoHidden, true, `${label}: undo should start hidden`);
  assert.equal(metrics.nextCount, 1, `${label}: Continue should exist`);
  assert.equal(metrics.nextHidden, false, `${label}: Continue is always visible`);
  assert.equal(metrics.nextText, "Continue", `${label}: Continue label`);
  assert.equal(metrics.nextDisabled, true, `${label}: Continue is disabled before a choice`);
  assert.equal(metrics.nextBackground, "rgb(220, 215, 230)", `${label}: disabled Continue background`);
  assert.equal(metrics.actionsCount, 1, `${label}: action row should exist`);
  assert.equal(metrics.headerCtaText, "Take the test", `${label}: header CTA on a fresh quiz`);
  assert.equal(metrics.headerCtaHref, "#quiz", `${label}: header CTA fallback`);
}

async function assertSingleLineText(locator, label) {
  const tops = await locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return Array.from(range.getClientRects())
      .filter((rect) => rect.width > 0 && rect.height > 0)
      .map((rect) => Math.round(rect.top));
  });
  assert.equal(new Set(tops).size, 1, `${label}: text wraps to multiple lines`);
}

async function settleImage(image) {
  await image.evaluate((element) => {
    element.loading = "eager";
  });
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(async (element) => {
    if (!element.complete) {
      await new Promise((resolve) => {
        const timer = setTimeout(resolve, 5000);
        const done = () => {
          clearTimeout(timer);
          resolve();
        };
        element.addEventListener("load", done, { once: true });
        element.addEventListener("error", done, { once: true });
      });
    }
    if (element.decode) await element.decode().catch(() => undefined);
  });
}

async function assertCardCovers(page, expected, label) {
  const cards = page.locator(".quiz-card");
  assert.equal(await cards.count(), expected, `${label}: card count`);
  assert.equal(await page.locator(".quiz-card .quiz-chip").count(), 0, `${label}: typographic chip`);
  assert.equal(await page.locator(".quiz-card .card-number").count(), 0, `${label}: oversized number`);

  for (let index = 0; index < expected; index += 1) {
    const card = cards.nth(index);
    const image = card.locator(".quiz-card__media img");
    const initialLoading = await image.getAttribute("loading");
    await settleImage(image);
    const state = await image.evaluate((element) => ({
      complete: element.complete,
      naturalWidth: element.naturalWidth,
      naturalHeight: element.naturalHeight,
      src: element.getAttribute("src"),
      alt: element.getAttribute("alt"),
    }));
    assert.equal(initialLoading, "lazy", `${label}: cover ${index + 1} loading`);
    assert.equal(state.complete, true, `${label}: cover ${index + 1} did not load`);
    assert.equal(state.naturalWidth, 1200, `${label}: cover ${index + 1} width`);
    assert.equal(state.naturalHeight, 750, `${label}: cover ${index + 1} height`);
    assert.match(state.src ?? "", /^\/images\/gen\/covers\/[a-z0-9-]+\.webp$/);
    assert.ok((state.alt ?? "").length >= 80, `${label}: cover ${index + 1} alt`);

    const media = card.locator(".quiz-card__media");
    const box = await media.boundingBox();
    assert.ok(box, `${label}: cover ${index + 1} has no box`);
    assert.ok(
      Math.abs(box.width / box.height - 1.6) < 0.02,
      `${label}: cover ${index + 1} is ${(box.width / box.height).toFixed(2)}:1`,
    );

    const title = await card.locator("h3").evaluate((element) => {
      const style = getComputedStyle(element);
      const lineHeight = Number.parseFloat(style.lineHeight);
      return {
        height: element.clientHeight,
        lineHeight,
        lines: lineHeight ? Math.round(element.clientHeight / lineHeight) : 99,
      };
    });
    assert.ok(title.lines <= 2, `${label}: cover ${index + 1} title wraps to ${title.lines} lines`);
  }
}

async function assertCardTitleLinks(page, expected, label) {
  assert.equal(await page.locator(".quiz-card").count(), expected, `${label}: card count`);
  assert.equal(await page.locator(".quiz-card > a").count(), 0, `${label}: card root must not be the anchor`);

  const pairs = await page.locator(".quiz-card").evaluateAll((cards) =>
    cards.map((card) => ({
      title: card.querySelector("h3")?.textContent?.trim(),
      link: card.querySelector("a.quiz-card__link")?.textContent?.trim(),
    })),
  );
  assert.equal(pairs.length, expected, `${label}: title link pairs`);
  for (const pair of pairs) {
    assert.equal(pair.link, pair.title, `${label}: anchor text must be the quiz title`);
  }
}

async function assertGridColumns(page, expected, label) {
  const columns = await page
    .locator(".card-grid")
    .first()
    .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
  assert.equal(columns, expected, `${label}: card grid columns`);
}

async function finishQuiz(page, picks, expectTieBreak) {
  for (let index = 0; index < picks.length; index += 1) {
    const question = page.locator("[data-quiz-question]:not([hidden])");
    await question.waitFor({ state: "visible" });
    await question.locator(".quiz-option").nth(picks[index]).click();
    await page.locator("[data-quiz-next]").click();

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
    await page.locator("[data-quiz-next]").click();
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

  await page.waitForFunction(() => {
    const canvas = document.querySelector(".share-canvas");
    return canvas instanceof HTMLCanvasElement && canvas.toDataURL("image/png").length > 10000;
  });
  const preview = await page.locator(".share-canvas").evaluate((canvas) => ({
    width: canvas.width,
    height: canvas.height,
  }));
  assert.deepEqual(preview, { width: 1080, height: 1080 });

  await page.locator(".share-more summary").click();
  assert.equal(await page.locator('[data-share="copy-link"]').isVisible(), true, "More options should expand");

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
    await assertNoHorizontalOverflow(page, `${entry.href} at ${viewport.width}px`);
    await assertQuizChrome(page, `${entry.href} at ${viewport.width}px`);
    if (viewport.width === 390) {
      await assertMobileH1(page, entry.href);
      await assertMobileHeroTypography(page, entry.href);
      await assertPosterVisibility(page, entry.href);
    }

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
    await page.waitForFunction(() => {
      const image = document.querySelector(".result-portrait img");
      return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
    });
    const portrait = await page.locator(".result-portrait img").evaluate((image) => ({
      width: image.naturalWidth,
      height: image.naturalHeight,
      alt: image.getAttribute("alt"),
    }));
    assert.equal(portrait.width, 1024, `${entry.href}: result art width`);
    assert.equal(portrait.height, 1024, `${entry.href}: result art height`);
    assert.ok((portrait.alt ?? "").length >= 60, `${entry.href}: result art alt`);
    await assertNoHorizontalOverflow(page, `${entry.href} result at ${viewport.width}px`);
    if (viewport.width >= 1000) await checkResultChrome(page, entry);

    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator("#result-title").innerText(), expectedName);
    assert.equal(await page.locator("[data-result]").getAttribute("data-result-mode"), "own");
    await page.locator("[data-retake]").click();
    const retakeDialog = page.locator("[data-quiz-confirm]");
    await retakeDialog.waitFor({ state: "visible" });
    await retakeDialog.locator("[data-quiz-confirm-ok]").click();
    await page.locator("[data-quiz-question]:not([hidden])").waitFor({ state: "visible" });
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 1 of 14");
    assert.equal(await page.locator("[data-result]").isHidden(), true);

    await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").first().click();
    await page.locator("[data-quiz-next]").click();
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
    assert.equal(await page.locator("[data-quiz-back]").isEnabled(), true, "Back should be enabled at question 2");
    await page.locator("[data-quiz-back]").click();
    await page.waitForFunction(
      () => document.querySelector("[data-progress-label]")?.textContent?.trim() === "Question 1 of 14",
    );
    assert.equal(await page.locator("[data-quiz-back]").isDisabled(), true, "Back should be disabled at question 1");

    const startOver = page.locator("[data-quiz-clear]");
    assert.equal(await startOver.isVisible(), true, "Start over should appear once there is progress");
    await startOver.click();
    const startDialog = page.locator("[data-quiz-confirm]");
    await startDialog.waitFor({ state: "visible" });
    await startDialog.locator("[data-quiz-confirm-cancel]").click();
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 1 of 14");
    assert.equal(await startOver.isVisible(), true, "Cancel keeps the saved progress");
    await startOver.click();
    await startDialog.waitFor({ state: "visible" });
    await startDialog.locator("[data-quiz-confirm-ok]").click();
    assert.equal(await page.locator("[data-progress-label]").textContent(), "Question 1 of 14");
    assert.equal(
      await page.evaluate((key) => window.localStorage.getItem(key), `funquiz.quiz.v1.${quiz.slug}`),
      null,
    );
    assert.equal(await startOver.isVisible(), false, "Start over is hidden again after reset");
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
    assert.equal(await result.getAttribute("data-result-mode"), "shared");
    assert.ok(
      (await page.locator(".result-head").innerText()).toLowerCase().includes("a friend's result"),
    );
    await page.waitForFunction(() => {
      const image = document.querySelector(".result-portrait img");
      return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
    });
    assert.equal(await page.locator(".result-portrait img").count(), 1);
    assert.equal(
      await page.evaluate((key) => window.localStorage.getItem(key), `funquiz.quiz.v1.${entry.quiz.slug}`),
      null,
      "a shared result must not write localStorage",
    );
  } finally {
    await context.close();
  }
}

async function assertHeroButtons(page, label, width) {
  if (width <= 767) {
    const metrics = await page.evaluate(() => {
      const read = (selector) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return {
          text: element.textContent?.trim(),
          display: style.display,
          alignItems: style.alignItems,
          minHeight: style.minHeight,
          height: rect.height,
          background: style.backgroundColor,
          borderTopWidth: style.borderTopWidth,
          boxShadow: style.boxShadow,
          textDecoration: style.textDecorationLine,
          whiteSpace: style.whiteSpace,
          fontSize: style.fontSize,
          left: rect.left,
          right: rect.right,
          viewport: window.innerWidth,
        };
      };
      return {
        primary: read(".hero .hero-actions > .button--primary"),
        secondary: read(".hero .hero-actions > .button--secondary"),
        actionsDisplay: getComputedStyle(document.querySelector(".hero .hero-actions")).display,
      };
    });

    assert.ok(metrics.primary, `${label}: missing primary hero button`);
    assert.ok(metrics.secondary, `${label}: missing secondary hero link`);
    assert.equal(metrics.actionsDisplay, "contents", `${label}: hero actions should be flattened`);
    assert.equal(metrics.primary.text, "Start the test");
    assert.equal(metrics.primary.background, "rgb(200, 40, 63)", `${label}: primary color`);
    assert.equal(metrics.primary.minHeight, "44px", `${label}: primary height`);
    assert.ok(["flex", "inline-flex"].includes(metrics.primary.display));
    assert.equal(metrics.secondary.text, "Seven Heavenly Virtues Test");
    assert.equal(metrics.secondary.background, "rgba(0, 0, 0, 0)", `${label}: secondary background`);
    assert.equal(metrics.secondary.borderTopWidth, "0px", `${label}: secondary border`);
    assert.equal(metrics.secondary.boxShadow, "none", `${label}: secondary shadow`);
    assert.equal(metrics.secondary.minHeight, "44px", `${label}: secondary min-height`);
    assert.ok(metrics.secondary.height >= 44, `${label}: secondary touch height ${metrics.secondary.height}px`);
    assert.equal(metrics.secondary.textDecoration, "underline", `${label}: secondary underline`);
    assert.equal(metrics.secondary.whiteSpace, "nowrap", `${label}: secondary white-space`);
    assert.ok(
      Number.parseFloat(metrics.secondary.fontSize) < Number.parseFloat(metrics.primary.fontSize),
      `${label}: secondary should be smaller than primary`,
    );
    for (const item of [metrics.primary, metrics.secondary]) {
      assert.ok(
        item.left >= -0.5 && item.right <= item.viewport + 0.5,
        `${label}: ${item.text} overflows the viewport`,
      );
    }
    return;
  }

  const metrics = await page.evaluate(() => {
    const actions = document.querySelector(".hero .hero-actions");
    const buttons = Array.from(document.querySelectorAll(".hero .hero-actions .button"));
    const actionStyle = actions ? getComputedStyle(actions) : null;
    return {
      count: buttons.length,
      rowGap: actionStyle?.rowGap,
      columnGap: actionStyle?.columnGap,
      buttons: buttons.map((button) => {
        const style = getComputedStyle(button);
        const rect = button.getBoundingClientRect();
        return {
          text: button.textContent?.trim(),
          display: style.display,
          alignItems: style.alignItems,
          minHeight: style.minHeight,
          left: rect.left,
          right: rect.right,
          width: rect.width,
          viewport: window.innerWidth,
        };
      }),
    };
  });

  assert.equal(metrics.count, 2, `${label}: hero button count`);
  assert.equal(metrics.rowGap, "12px", `${label}: hero button row gap`);
  assert.equal(metrics.columnGap, "12px", `${label}: hero button column gap`);

  for (const button of metrics.buttons) {
    assert.ok(
      ["flex", "inline-flex"].includes(button.display),
      `${label}: ${button.text} display is ${button.display}`,
    );
    assert.equal(button.alignItems, "center", `${label}: ${button.text} alignment`);
    assert.equal(button.minHeight, "44px", `${label}: ${button.text} height`);
    assert.ok(
      button.left >= -0.5 && button.right <= button.viewport + 0.5,
      `${label}: ${button.text} overflows the viewport`,
    );
  }
}

async function runHomeFlow() {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    const { context, page } = await openPage(viewport);
    try {
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      assert.equal(
        await page.locator("h1").innerText(),
        "Seven Deadly Sins Quiz (14 Questions): Which Sin Are You?",
      );
      assert.equal(await page.locator('meta[charset="utf-8"]').count(), 1, "home: UTF-8 charset meta");
      await assertNoHorizontalOverflow(page, `home at ${viewport.width}px`);
      await assertHeroButtons(page, `home at ${viewport.width}px`, viewport.width);
      const heroButtons = page.locator(".hero .hero-actions .button");
      assert.equal(await heroButtons.nth(0).innerText(), "Start the test");
      assert.equal(await heroButtons.nth(1).innerText(), "Seven Heavenly Virtues Test");
      for (let index = 0; index < 2; index += 1) {
        await assertSingleLineText(heroButtons.nth(index), `home hero button ${index + 1}`);
      }

      if (viewport.width === 390) {
        await assertMobileH1(page, "home");
        await assertMobileHeroTypography(page, "home");
        await assertPosterVisibility(page, "home");
      }

      const expectedColumns = viewport.width >= 1000 ? 3 : viewport.width >= 681 ? 2 : 1;
      await assertGridColumns(page, expectedColumns, `home at ${viewport.width}px`);
      await assertCardCovers(page, 9, `home at ${viewport.width}px`);
      await assertCardTitleLinks(page, 9, `home at ${viewport.width}px`);
      assert.equal(
        await page.locator(".quiz-card .card-foot span[aria-hidden]").first().innerText(),
        "→",
        "home: card arrow encoding",
      );
      await assertNoHorizontalOverflow(page, `home after scrolling at ${viewport.width}px`);

      const firstCard = page.locator("article.quiz-card").first();
      const firstCardLink = await firstCard.locator("a.quiz-card__link").getAttribute("href");
      await firstCard.scrollIntoViewIfNeeded();
      const coverBox = await firstCard.locator(".quiz-card__media").boundingBox();
      await Promise.all([
        page.waitForURL((url) => url.pathname === firstCardLink),
        page.mouse.click(coverBox.x + coverBox.width / 2, coverBox.y + coverBox.height / 2),
      ]);
    } finally {
      await context.close();
    }
  }
}

async function runLibraryFlow() {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    const { context, page } = await openPage(viewport);
    try {
      await page.goto(`${BASE}/quizzes/`, { waitUntil: "networkidle" });
      assert.equal(await page.locator("h1").innerText(), "All Quizzes");
      await assertCardTitleLinks(page, quizCatalog.length, `library at ${viewport.width}px`);
      assert.equal(await page.locator(".library-category").count(), 5);
      assert.equal(await page.locator("h1").count(), 1);
      await assertNoHorizontalOverflow(page, `library at ${viewport.width}px`);

      const expectedColumns = viewport.width >= 1000 ? 3 : viewport.width >= 681 ? 2 : 1;
      await assertGridColumns(page, expectedColumns, `library at ${viewport.width}px`);
      if (viewport.width === 390) {
        await assertMobileH1(page, "library");
        await assertMobileHeroTypography(page, "library");
      }
      await assertCardCovers(page, 10, `library at ${viewport.width}px`);
      await assertNoHorizontalOverflow(page, `library after scrolling at ${viewport.width}px`);
    } finally {
      await context.close();
    }
  }
}

async function runMobileNavFlow() {
  for (const width of [360, 390]) {
    const viewport = { width, height: 844 };
    const { context, page } = await openPage(viewport);
    try {
      for (const [pathname, expectedHref] of [
        ["/", "#quiz"],
        ["/quizzes/", "/#quiz"],
      ]) {
        const label = `nav ${pathname} at ${width}px`;
        await page.goto(`${BASE}${pathname}`, { waitUntil: "networkidle" });
        await assertNoHorizontalOverflow(page, label);

        const cta = page.locator(".site-header .nav-cta");
        const toggle = page.locator(".site-header .nav-toggle");
        assert.equal(await cta.count(), 1, `${label}: header CTA count`);
        assert.equal(await cta.isVisible(), true, `${label}: header CTA should be visible`);
        assert.equal((await cta.textContent())?.trim(), "Take the test");
        assert.equal(await cta.getAttribute("href"), expectedHref, `${label}: CTA target`);
        await assertSingleLineText(cta, `${label}: CTA`);

        const ctaStyle = await cta.evaluate((element) => {
          const style = getComputedStyle(element);
          return { background: style.backgroundColor, minHeight: style.minHeight };
        });
        assert.equal(ctaStyle.background, "rgb(200, 40, 63)", `${label}: CTA color`);
        assert.equal(ctaStyle.minHeight, "44px", `${label}: CTA height`);

        const toggleStyle = await toggle.evaluate((element) => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return {
            background: style.backgroundColor,
            text: element.textContent?.trim(),
            ariaLabel: element.getAttribute("aria-label"),
            expanded: element.getAttribute("aria-expanded"),
            width: rect.width,
            height: rect.height,
            border: style.borderTopWidth,
            boxShadow: style.boxShadow,
            fontSize: style.fontSize,
            beforeContent: getComputedStyle(element, "::before").content,
            afterContent: getComputedStyle(element, "::after").content,
          };
        });
        assert.notEqual(toggleStyle.background, "rgb(200, 40, 63)", `${label}: menu trigger is red`);
        assert.equal(toggleStyle.background, "rgba(0, 0, 0, 0)", `${label}: menu background`);
        assert.equal(toggleStyle.border, "0px", `${label}: menu border`);
        assert.equal(toggleStyle.boxShadow, "none", `${label}: menu shadow`);
        assert.equal(toggleStyle.fontSize, "0px", `${label}: menu text hidden`);
        assert.notEqual(toggleStyle.beforeContent, "none", `${label}: hamburger top bar`);
        assert.notEqual(toggleStyle.afterContent, "none", `${label}: hamburger bottom bar`);
        assert.equal(toggleStyle.width, 44, `${label}: menu width`);
        assert.equal(toggleStyle.height, 44, `${label}: menu height`);
        assert.equal(toggleStyle.text, "Menu");
        assert.equal(toggleStyle.ariaLabel, "Open menu");
        assert.equal(toggleStyle.expanded, "false");
        assert.equal(await page.locator("#primary-nav .nav-cta").count(), 0, `${label}: duplicate drawer CTA`);

        await toggle.click();
        await page.locator("#primary-nav").waitFor({ state: "visible" });
        const openState = await toggle.evaluate((element) => ({
          text: element.textContent?.trim(),
          ariaLabel: element.getAttribute("aria-label"),
          expanded: element.getAttribute("aria-expanded"),
        }));
        assert.deepEqual(openState, {
          text: "Close",
          ariaLabel: "Close menu",
          expanded: "true",
        });
        assert.equal(await page.locator("#primary-nav .nav-cta").count(), 0, `${label}: drawer CTA must be gone`);

        const headerRedCount = await page.evaluate(() => {
          return Array.from(
            document.querySelectorAll(".site-header .nav-cta, .site-header .button--primary"),
          ).filter((element) => {
            if (!(element instanceof HTMLElement) || element.offsetParent === null) return false;
            return getComputedStyle(element).backgroundColor === "rgb(200, 40, 63)";
          }).length;
        });
        assert.equal(headerRedCount, 1, `${label}: expected exactly one red primary in the header`);
        await assertNoHorizontalOverflow(page, `${label} with drawer open`);

        await toggle.click();
        const closedState = await toggle.evaluate((element) => ({
          text: element.textContent?.trim(),
          ariaLabel: element.getAttribute("aria-label"),
          expanded: element.getAttribute("aria-expanded"),
        }));
        assert.deepEqual(closedState, {
          text: "Menu",
          ariaLabel: "Open menu",
          expanded: "false",
        });
      }
    } finally {
      await context.close();
    }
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
  console.log("smoke: main quiz flows");
  for (const entry of quizCatalog) {
    const { picks, expectedName } = findPicks(entry.quiz, false);
    await runMainFlow(entry, { width: 1440, height: 1000 }, picks, expectedName);
    await runMainFlow(entry, { width: 390, height: 844 }, picks, expectedName);
  }
  console.log("smoke: tie-break flows");
  for (const entry of quizCatalog) {
    const { picks, expectedName } = findPicks(entry.quiz, true);
    await runTieFlow(entry, picks, expectedName);
  }
  console.log("smoke: hash result flows");
  for (const entry of quizCatalog) {
    await runHashResultFlow(entry, entry.quiz.axes[0].id, entry.quiz.results[0].name);
  }
  console.log("smoke: home, library, mobile nav, no-JS");
  await runHomeFlow();
  await runLibraryFlow();
  await runMobileNavFlow();
  await runNoJsFlow();

  assert.deepEqual(consoleErrors, [], `console errors: ${consoleErrors.join(" | ")}`);
  console.log(
    `quiz smoke: passed (${quizCatalog.length} quizzes, desktop + mobile, tie-break, hash, resume, retake, back, clear, share cards, cover cards, mobile nav, library, no-JS)`,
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
