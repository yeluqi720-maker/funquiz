import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { quizCatalog } from "../src/data/quiz-catalog.ts";

const BASE = process.env.QUIZ_SMOKE_URL || "http://localhost:4321";
const OUT = path.resolve("artifacts", "phase-a");
const SHOTS = path.join(OUT, "screenshots");

const consoleErrors = [];
const trace = (message) => {
  if (process.env.VISUAL_QA_TRACE === "1") console.log(`[trace] ${message}`);
};
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 1000 },
];

const quizRoutes = Array.from(new Set(quizCatalog.map((entry) => entry.href)));
const allRoutes = Array.from(
  new Set([
    "/",
    "/quizzes/",
    ...quizRoutes,
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/404.html",
  ]),
);
const selectedWidth = process.env.VISUAL_QA_WIDTH ? Number(process.env.VISUAL_QA_WIDTH) : null;
const selectedRoute = process.env.VISUAL_QA_ROUTE || null;
const filteredRun = Boolean(selectedWidth || selectedRoute);
const activeViewports = selectedWidth
  ? viewports.filter((viewport) => viewport.width === selectedWidth)
  : viewports;
const activeRoutes = selectedRoute
  ? allRoutes.filter((route) => route === selectedRoute)
  : allRoutes;

function routeName(route) {
  if (route === "/") return "home";
  if (route === "/quizzes/") return "library";
  if (route === "/404.html") return "404";
  return route.replace(/^\/|\/$/g, "").replaceAll("/", "-").replaceAll(".", "-");
}

async function openPage(viewport) {
  const browser = await chromium.launch({
    headless: true,
    channel: process.env.QUIZ_BROWSER_CHANNEL || undefined,
    args: ["--no-sandbox", "--disable-gpu"],
  });
  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(String(error)));
  page.on("crash", () => console.error("visual QA: page crashed"));
  return {
    page,
    close: async () => {
      await context.close();
      await browser.close();
    },
  };
}

async function assertNoOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  assert.ok(
    metrics.document <= metrics.viewport + 1 && metrics.body <= metrics.viewport + 1,
    `${label}: horizontal overflow (${metrics.document}/${metrics.body} > ${metrics.viewport})`,
  );
}

async function assertHeading(page, viewport, label) {
  const metrics = await page.locator("h1").first().evaluate((element) => {
    const style = getComputedStyle(element);
    const lineHeight = Number.parseFloat(style.lineHeight);
    return {
      fontSize: Number.parseFloat(style.fontSize),
      letterSpacing: Number.parseFloat(style.letterSpacing),
      lineHeight,
      lines: lineHeight ? Math.round(element.getBoundingClientRect().height / lineHeight) : 99,
      marginBottom: Number.parseFloat(style.marginBottom),
      isQuizHero: Boolean(document.querySelector(".hero:not(.hero--library)")),
    };
  });

  const mobileHero = viewport.width <= 767 && metrics.isQuizHero;
  const expected = mobileHero
    ? Math.min(36, Math.max(28, viewport.width * 0.08))
    : Math.min(64, Math.max(38.4, viewport.width * 0.08));
  assert.ok(Math.abs(metrics.fontSize - expected) < 0.2, `${label}: H1 font ${metrics.fontSize}px`);
  assert.ok(
    Math.abs(metrics.letterSpacing + metrics.fontSize * 0.02) < 0.2,
    `${label}: H1 tracking ${metrics.letterSpacing}px`,
  );
  if (mobileHero) {
    assert.ok(
      Math.abs(metrics.lineHeight - metrics.fontSize * 1.1) < 0.2,
      `${label}: H1 line-height ${metrics.lineHeight}px`,
    );
  }
  if (viewport.width === 390) {
    assert.ok(metrics.lines <= 3, `${label}: H1 uses ${metrics.lines} lines`);
    if (metrics.marginBottom) {
      const expectedMargin = mobileHero ? 7 : 16;
      assert.ok(
        Math.abs(metrics.marginBottom - expectedMargin) < 0.2,
        `${label}: H1-to-lede spacing is ${metrics.marginBottom}px`,
      );
    }
  }
}

async function assertMobileType(page, label) {
  const styles = await page.evaluate(() => {
    const read = (selector) => {
      const element = document.querySelector(selector);
      if (!element) return null;
      const style = getComputedStyle(element);
      return { color: style.color, fontSize: style.fontSize, lineHeight: style.lineHeight };
    };
    return { lede: read(".hero-lede"), note: read(".quiz-note") };
  });
  if (styles.lede) {
    assert.equal(styles.lede.color, "rgb(59, 53, 84)", `${label}: lede color`);
    assert.equal(styles.lede.fontSize, "14px", `${label}: lede size`);
    assert.equal(styles.lede.lineHeight, "21px", `${label}: lede line-height`);
  }
  if (styles.note) {
    assert.equal(styles.note.color, "rgb(59, 53, 84)", `${label}: note color`);
    assert.equal(styles.note.fontSize, "14px", `${label}: note size`);
    assert.equal(styles.note.lineHeight, "21px", `${label}: note line-height`);
  }
}

async function assertPoster(page, viewport, label) {
  const poster = page.locator(".hero .poster-figure img").first();
  if ((await poster.count()) === 0) return;
  if (!(await poster.isVisible())) return;
  const metrics = await poster.evaluate((image) => {
    const rect = image.getBoundingClientRect();
    const visible = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
    const style = getComputedStyle(image);
    return {
      complete: image.complete,
      naturalWidth: image.naturalWidth,
      height: rect.height,
      ratio: rect.height ? visible / rect.height : 0,
      bottom: rect.bottom,
      viewport: window.innerHeight,
      maxHeight: Number.parseFloat(style.maxHeight),
      objectFit: style.objectFit,
    };
  });

  assert.equal(metrics.complete, true, `${label}: poster not loaded`);
  assert.ok(metrics.naturalWidth > 0, `${label}: poster missing`);
  if (viewport.width === 390) {
    assert.ok(metrics.bottom <= metrics.viewport + 1 || metrics.ratio >= 0.5, `${label}: poster visible ${Math.round(metrics.ratio * 100)}%`);
    assert.ok(
      Math.abs(metrics.maxHeight - viewport.height * 0.45) < 1,
      `${label}: poster max-height is ${metrics.maxHeight}px`,
    );
    assert.equal(metrics.objectFit, "cover", `${label}: poster object-fit`);
  }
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

async function assertCards(page, viewport, label) {
  const cards = page.locator(".quiz-card");
  const count = await cards.count();
  if (count === 0) return;

  for (let index = 0; index < count; index += 1) {
    const card = cards.nth(index);
    const image = card.locator(".quiz-card__media img");
    const initialLoading = await image.getAttribute("loading");
    await settleImage(image);
    const state = await image.evaluate((element) => ({
      complete: element.complete,
      naturalWidth: element.naturalWidth,
      naturalHeight: element.naturalHeight,
      alt: element.getAttribute("alt"),
      src: element.getAttribute("src"),
    }));
    assert.equal(initialLoading, "lazy", `${label}: card ${index + 1} loading`);
    assert.equal(state.complete, true, `${label}: card ${index + 1} cover not loaded`);
    assert.equal(state.naturalWidth, 1200, `${label}: card ${index + 1} cover width`);
    assert.equal(state.naturalHeight, 750, `${label}: card ${index + 1} cover height`);
    assert.ok((state.alt ?? "").length >= 80, `${label}: card ${index + 1} alt`);
    assert.match(state.src ?? "", /^\/images\/gen\/covers\/[a-z0-9-]+\.webp$/);

    const box = await card.locator(".quiz-card__media").boundingBox();
    assert.ok(box, `${label}: card ${index + 1} has no cover box`);
    assert.ok(Math.abs(box.width / box.height - 1.6) < 0.02, `${label}: card ${index + 1} is not 16:10`);

    const title = await card.locator("h3").evaluate((element) => {
      const style = getComputedStyle(element);
      const lineHeight = Number.parseFloat(style.lineHeight);
      return {
        height: element.clientHeight,
        lineHeight,
        lines: lineHeight ? Math.round(element.clientHeight / lineHeight) : 99,
      };
    });
    assert.ok(title.lines <= 2, `${label}: card ${index + 1} title uses ${title.lines} lines`);
  }

  const grids = await page.evaluate(() => {
    return Array.from(document.querySelectorAll(".card-grid")).map((grid) => {
      const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
      const items = Array.from(grid.querySelectorAll(".quiz-card"));
      const rows = [];
      for (let index = 0; index < items.length; index += columns) {
        rows.push(
          items.slice(index, index + columns).map((item) => ({
            height: item.offsetHeight,
            top: item.offsetTop,
          })),
        );
      }
      return { columns, rows };
    });
  });

  for (const grid of grids) {
    for (const row of grid.rows) {
      const heights = row.map((item) => item.height);
      assert.ok(
        Math.max(...heights) - Math.min(...heights) <= 2,
        `${label}: cards in one row have uneven heights (${heights.join(", ")})`,
      );
    }
  }

  if (viewport.width === 390) assert.equal(grids.length > 0, true, `${label}: no card grid`);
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
    assert.equal(metrics.secondary.text, "Seven Heavenly Virtues Test");
    assert.equal(metrics.secondary.background, "rgba(0, 0, 0, 0)", `${label}: secondary background`);
    assert.equal(metrics.secondary.borderTopWidth, "0px", `${label}: secondary border`);
    assert.equal(metrics.secondary.boxShadow, "none", `${label}: secondary shadow`);
    assert.equal(metrics.secondary.minHeight, "44px", `${label}: secondary min-height`);
    assert.ok(metrics.secondary.height >= 44, `${label}: secondary height ${metrics.secondary.height}px`);
    assert.equal(metrics.secondary.textDecoration, "underline", `${label}: secondary underline`);
    assert.equal(metrics.secondary.whiteSpace, "nowrap", `${label}: secondary white-space`);
    for (const item of [metrics.primary, metrics.secondary]) {
      assert.ok(
        ["flex", "inline-flex"].includes(item.display),
        `${label}: ${item.text} display is ${item.display}`,
      );
      assert.equal(item.alignItems, "center", `${label}: ${item.text} align`);
      assert.ok(
        item.left >= -0.5 && item.right <= item.viewport + 0.5,
        `${label}: ${item.text} overflow`,
      );
    }
    return;
  }

  const metrics = await page.evaluate(() => {
    const actions = document.querySelector(".hero .hero-actions");
    const buttons = Array.from(document.querySelectorAll(".hero .hero-actions .button"));
    const style = actions ? getComputedStyle(actions) : null;
    return {
      gap: style?.columnGap,
      rowGap: style?.rowGap,
      count: buttons.length,
      buttons: buttons.map((button) => {
        const buttonStyle = getComputedStyle(button);
        const rect = button.getBoundingClientRect();
        return {
          text: button.textContent?.trim(),
          display: buttonStyle.display,
          alignItems: buttonStyle.alignItems,
          minHeight: buttonStyle.minHeight,
          left: rect.left,
          right: rect.right,
          viewport: window.innerWidth,
        };
      }),
    };
  });
  assert.equal(metrics.count, 2, `${label}: hero buttons`);
  assert.equal(metrics.gap, "12px", `${label}: hero column gap`);
  assert.equal(metrics.rowGap, "12px", `${label}: hero row gap`);
  assert.equal(metrics.buttons[0].text, "Start the test");
  assert.equal(metrics.buttons[1].text, "Seven Heavenly Virtues Test");
  for (const button of metrics.buttons) {
    assert.ok(
      ["flex", "inline-flex"].includes(button.display),
      `${label}: ${button.text} display is ${button.display}`,
    );
    assert.equal(button.alignItems, "center", `${label}: ${button.text} align`);
    assert.equal(button.minHeight, "44px", `${label}: ${button.text} height`);
    assert.ok(button.left >= -0.5 && button.right <= button.viewport + 0.5, `${label}: ${button.text} overflow`);
  }
}

async function assertSingleLine(locator, label) {
  const tops = await locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return Array.from(range.getClientRects())
      .filter((rect) => rect.width > 0 && rect.height > 0)
      .map((rect) => Math.round(rect.top));
  });
  assert.equal(new Set(tops).size, 1, `${label}: wraps`);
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
    return {
      trackHeight: track?.height,
      trackRadius: track?.borderRadius,
      fillRadius: fill?.borderRadius,
      progressSize: progress?.fontSize,
      backBackground: back?.backgroundColor,
      backBorder: back?.borderTopWidth,
      backHeight: back?.minHeight,
      backWidth: back?.minWidth,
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
    };
  });

  assert.equal(metrics.trackHeight, "7px", `${label}: track height`);
  assert.equal(metrics.trackRadius, "999px", `${label}: track radius`);
  assert.equal(metrics.fillRadius, "999px", `${label}: fill radius`);
  assert.equal(metrics.progressSize, "12.48px", `${label}: progress label size`);
  assert.equal(metrics.backBackground, "rgba(0, 0, 0, 0)", `${label}: Back background`);
  assert.equal(metrics.backBorder, "0px", `${label}: Back border`);
  assert.equal(metrics.backHeight, "44px", `${label}: Back height`);
  assert.equal(metrics.backWidth, "44px", `${label}: Back width`);
  assert.equal(metrics.metaAlign, "center", `${label}: meta alignment`);
  assert.equal(metrics.clearHidden, true, `${label}: Start over hidden on fresh quiz`);
  assert.equal(metrics.clearText, "Start over", `${label}: reset label`);
  assert.equal(metrics.undoHidden, true, `${label}: undo hidden on fresh quiz`);
  assert.equal(metrics.nextCount, 1, `${label}: Continue exists`);
  assert.equal(metrics.nextHidden, false, `${label}: Continue visible on fresh quiz`);
  assert.equal(metrics.nextText, "Continue", `${label}: Continue label`);
  assert.equal(metrics.nextDisabled, true, `${label}: Continue disabled on fresh quiz`);
  assert.equal(metrics.nextBackground, "rgb(220, 215, 230)", `${label}: Continue disabled color`);
  assert.equal(metrics.actionsCount, 1, `${label}: action row exists`);
}

async function assertHomeIdea(page, viewport, label) {
  const idea = await page.evaluate(() => {
    const grid = document.querySelector(".brand-band-grid");
    const copy = document.querySelector(".brand-band-copy");
    const stamp = document.querySelector(".brand-band-copy .stamp");
    if (!grid || !copy) return null;
    const gridStyle = getComputedStyle(grid);
    const copyStyle = getComputedStyle(copy);
    return {
      columns: gridStyle.gridTemplateColumns.split(" ").map((value) => Number.parseFloat(value)),
      alignItems: gridStyle.alignItems,
      textAlign: copyStyle.textAlign,
      justifyItems: copyStyle.justifyItems,
      stampJustify: stamp ? getComputedStyle(stamp).justifySelf : null,
    };
  });
  assert.ok(idea, `${label}: missing brand band`);
  assert.equal(idea.alignItems, "start", `${label}: brand band align`);
  assert.equal(idea.textAlign, "left", `${label}: brand copy alignment`);
  assert.equal(idea.justifyItems, "start", `${label}: brand copy justify`);
  assert.equal(idea.stampJustify, "start", `${label}: stamp alignment`);
  if (viewport.width > 1040) {
    assert.ok(idea.columns.length === 2, `${label}: brand band columns`);
    assert.ok(Math.abs(idea.columns[0] / idea.columns[1] - 1.4) < 0.06, `${label}: brand band column ratio`);
  } else {
    assert.equal(idea.columns.length, 1, `${label}: brand band single column`);
  }
}

async function assertSectionRhythm(page, label, viewport) {
  const metrics = await page.evaluate(() => {
    const read = (selector) => {
      const element = document.querySelector(selector);
      if (!element) return null;
      const style = getComputedStyle(element);
      return {
        borderBottomWidth: style.borderBottomWidth,
        borderBottomColor: style.borderBottomColor,
        paddingTop: style.paddingTop,
        paddingBottom: style.paddingBottom,
      };
    };
    return {
      hero: read(".hero"),
      section: read(".section"),
      brand: read(".brand-band"),
      librarySection: Boolean(document.querySelector(".library-section")),
    };
  });
  if (metrics.hero) {
    assert.equal(metrics.hero.borderBottomWidth, "1px", `${label}: hero divider width`);
    assert.equal(metrics.hero.borderBottomColor, "rgba(27, 23, 54, 0.12)", `${label}: hero divider color`);
  }
  const compactLibrary = metrics.librarySection && viewport && viewport.width <= 680;
  if (metrics.section && !compactLibrary) {
    for (const [key, value] of [
      ["top", metrics.section.paddingTop],
      ["bottom", metrics.section.paddingBottom],
    ]) {
      const pixels = Number.parseFloat(value);
      assert.ok(pixels >= 63.5 && pixels <= 80.5, `${label}: section ${key} padding ${value}`);
    }
  }
  if (metrics.brand) {
    assert.equal(metrics.brand.borderBottomWidth, "1px", `${label}: brand divider width`);
    for (const [key, value] of [
      ["top", metrics.brand.paddingTop],
      ["bottom", metrics.brand.paddingBottom],
    ]) {
      const pixels = Number.parseFloat(value);
      assert.ok(pixels >= 63.5 && pixels <= 80.5, `${label}: brand ${key} padding ${value}`);
    }
  }
}

async function assertMobileNav(page, pathname, label) {
  const cta = page.locator(".site-header .nav-cta");
  const toggle = page.locator(".site-header .nav-toggle");
  assert.equal(await cta.count(), 1, `${label}: CTA count`);
  assert.equal(await cta.isVisible(), true, `${label}: CTA visible`);
  assert.equal((await cta.textContent())?.trim(), "Take the test");
  assert.equal(await cta.getAttribute("href"), pathname === "/" ? "#quiz" : "/#quiz");
  await assertSingleLine(cta, `${label}: CTA`);
  const ctaStyle = await cta.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    height: getComputedStyle(element).minHeight,
  }));
  assert.equal(ctaStyle.background, "rgb(200, 40, 63)", `${label}: CTA color`);
  assert.equal(ctaStyle.height, "44px", `${label}: CTA height`);
  const toggleIcon = await toggle.evaluate((element) => {
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
      background: style.backgroundColor,
      border: style.borderTopWidth,
      boxShadow: style.boxShadow,
      fontSize: style.fontSize,
      before: getComputedStyle(element, "::before").content,
      after: getComputedStyle(element, "::after").content,
    };
  });
  assert.equal(toggleIcon.width, 44, `${label}: menu width`);
  assert.equal(toggleIcon.height, 44, `${label}: menu height`);
  assert.equal(toggleIcon.background, "rgba(0, 0, 0, 0)", `${label}: menu background`);
  assert.equal(toggleIcon.border, "0px", `${label}: menu border`);
  assert.equal(toggleIcon.boxShadow, "none", `${label}: menu shadow`);
  assert.equal(toggleIcon.fontSize, "0px", `${label}: menu text hidden`);
  assert.notEqual(toggleIcon.before, "none", `${label}: hamburger top bar`);
  assert.notEqual(toggleIcon.after, "none", `${label}: hamburger bottom bar`);
  assert.equal(await page.locator("#primary-nav .nav-cta").count(), 0, `${label}: duplicate drawer CTA`);

  await toggle.click();
  await page.locator("#primary-nav").waitFor({ state: "visible" });
  const open = await toggle.evaluate((element) => ({
    text: element.textContent?.trim(),
    ariaLabel: element.getAttribute("aria-label"),
    expanded: element.getAttribute("aria-expanded"),
  }));
  assert.deepEqual(open, { text: "Close", ariaLabel: "Close menu", expanded: "true" });
  assert.equal(await page.locator("#primary-nav .nav-cta").count(), 0, `${label}: drawer CTA`);
  await assertNoOverflow(page, `${label} with menu open`);
  await toggle.click();
  assert.equal((await toggle.textContent())?.trim(), "Menu");
  assert.equal(await toggle.getAttribute("aria-label"), "Open menu");
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
}

async function loadAllImages(page) {
  await page.evaluate(() => {
    window.__visualQaLoading = Array.from(document.images).map((image) => [
      image,
      image.getAttribute("loading"),
    ]);
    for (const image of document.querySelectorAll("img")) {
      image.loading = "eager";
    }
  });
  await page.waitForFunction(
    () =>
      Array.from(document.images).every(
        (image) => image.complete && image.naturalWidth > 0,
      ),
    undefined,
    { timeout: 30000 },
  );
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((image) => image.decode().catch(() => undefined)),
    );
    for (const [image, loading] of window.__visualQaLoading ?? []) {
      if (loading === null) image.removeAttribute("loading");
      else image.setAttribute("loading", loading);
    }
    delete window.__visualQaLoading;
  });
}

await mkdir(SHOTS, { recursive: true });
const summary = {
  base: BASE,
  generatedAt: new Date().toISOString(),
  routes: activeRoutes.length,
  viewports: activeViewports.map((viewport) => viewport.width),
  screenshots: 0,
  checks: [
    "hero-lede and quiz-note contrast, size, line-height at 390",
    "H1 clamp, tracking, and 3-line mobile limit",
    "hero poster max-height, object-fit, and visible share",
    "quiz progress, Clear placement, Next/Back hierarchy",
    "16:10 lazy card covers, alt text, two-line titles, row heights",
    "hero button sizing and 12px gap, exact secondary label",
    "THE IDEA 1.4fr/1fr split and left alignment",
    "section divider contrast and 64-80px rhythm",
    "mobile header CTA and neutral Menu with empty drawer CTA slot",
  ],
};

let shotCount = 0;

try {
  for (const viewport of activeViewports) {
    for (const route of activeRoutes) {
      const { page, close } = await openPage(viewport);
      try {
        const name = routeName(route);
        const label = `${name} at ${viewport.width}px`;
        trace(`start ${label}`);
        await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);

        assert.equal(await page.locator("h1").count(), 1, `${label}: H1 count`);
        await assertNoOverflow(page, label);
        await assertHeading(page, viewport, label);
        if (viewport.width === 390) await assertMobileType(page, label);
        await assertPoster(page, viewport, label);
        await assertSectionRhythm(page, label, viewport);
        if (route === "/") {
          await assertHomeIdea(page, viewport, label);
          await assertHeroButtons(page, label, viewport.width);
        }
        trace(`checks ${label}`);

        if ((await page.locator(".quiz-app").count()) > 0) {
          await assertQuizChrome(page, label);
        }
        trace(`quiz chrome ${label}`);

        await page.screenshot({ path: path.join(SHOTS, `${name}-${viewport.width}.png`) });
        shotCount += 1;
        trace(`top screenshot ${label}`);

        if (route === "/" || route === "/quizzes/") {
          const firstGrid = page.locator(".card-grid").first();
          await firstGrid.scrollIntoViewIfNeeded();
          await loadAllImages(page);
          await page.screenshot({ path: path.join(SHOTS, `cards-${name}-${viewport.width}.png`) });
          shotCount += 1;
          trace(`cards screenshot ${label}`);

          if (route === "/") {
            await page.evaluate(() => window.scrollTo(0, 0));
            if (viewport.width === 390) {
              const toggle = page.locator(".site-header .nav-toggle");
              await toggle.click();
              await page.locator("#primary-nav").waitFor({ state: "visible" });
              await page.screenshot({ path: path.join(SHOTS, `nav-open-390.png`) });
              shotCount += 1;
              await toggle.click();
            }
          }
        }

        if ((await page.locator(".quiz-card").count()) > 0) {
          await assertCards(page, viewport, label);
        }
        trace(`done ${label}`);
        console.log(`checked ${label}`);
      } finally {
        await close();
      }
    }
  }

  if (!filteredRun) {
    for (const route of ["/", "/quizzes/"]) {
      const { page, close } = await openPage({ width: 390, height: 844 });
      try {
        await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
        await assertMobileNav(page, route, `mobile nav ${route}`);
      } finally {
        await close();
      }
    }

    const { page, close } = await openPage({ width: 390, height: 844 });
    try {
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await page.screenshot({ path: path.join(SHOTS, "nav-390.png") });
      shotCount += 1;

      for (const route of ["/", "/quizzes/group-chat-role/"]) {
        await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
        await page.locator("[data-quiz-question]:not([hidden]) .quiz-option").first().click();
        await page.locator("[data-quiz-next]").click();
        await page.waitForFunction(
          () => document.querySelector("[data-progress-label]")?.textContent?.trim() === "Question 2 of 14",
        );
        const shell = page.locator(".quiz-shell");
        await shell.screenshot({ path: path.join(SHOTS, `quiz-shell-${routeName(route)}-390.png`) });
        shotCount += 1;
      }
    } finally {
      await close();
    }
  }

  summary.screenshots = shotCount;
  await writeFile(path.join(OUT, "summary.json"), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
  assert.deepEqual(consoleErrors, [], `console errors: ${consoleErrors.join(" | ")}`);
  console.log(`Phase A visual QA: passed (${activeRoutes.length} routes x ${activeViewports.length} widths, ${shotCount} screenshots)`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
