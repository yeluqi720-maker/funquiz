import type { QuizAxis, QuizQuestion, QuizResult } from "@/data/quiz-types";
import { scoreQuiz } from "@/lib/quiz-engine";

interface QuizData {
  slug: string;
  kind: string;
  title: string;
  questions: QuizQuestion[];
  results: QuizResult[];
  axes: QuizAxis[];
  crossTest: { label: string; href: string; cta: string };
  resultKindLabel: string;
  resultRelationLabel: string;
  ogImage: string;
  siteName: string;
  siteUrl: string;
}

type Phase = "question" | "tiebreak" | "result";
type CardFormat = "1x1" | "9x16";

interface QuizState {
  answers: Array<string | null>;
  current: number;
  phase: Phase;
  tiebreakAxes: string[];
  tiebreakPick: string | null;
  resultAxis: string | null;
}

const STORAGE_VERSION = 1;

function freshState(data: QuizData): QuizState {
  return {
    answers: Array.from({ length: data.questions.length }, () => null),
    current: 0,
    phase: "question",
    tiebreakAxes: [],
    tiebreakPick: null,
    resultAxis: null,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isAxis(value: unknown, data: QuizData): value is string {
  return typeof value === "string" && data.axes.some((axis) => axis.id === value);
}

export function initQuiz(): void {
  const jsonEl = document.getElementById("quiz-data");
  if (!jsonEl) return;

  let parsed: Partial<QuizData>;
  try {
    parsed = JSON.parse(jsonEl.textContent || "{}") as Partial<QuizData>;
  } catch {
    return;
  }

  if (
    !parsed.slug ||
    !Array.isArray(parsed.questions) ||
    !Array.isArray(parsed.results) ||
    !Array.isArray(parsed.axes) ||
    !parsed.crossTest ||
    !parsed.siteUrl ||
    !parsed.siteName ||
    !parsed.ogImage ||
    !parsed.title
  ) {
    return;
  }

  const data = parsed as QuizData;
  if (data.questions.length === 0 || data.results.length === 0) return;

  const app = document.querySelector<HTMLElement>("[data-quiz-app]");
  if (!app || app.dataset.quizReady === "true") return;
  app.dataset.quizReady = "true";

  const shell = app.querySelector<HTMLElement>("[data-quiz-shell]")!;
  const resumePanel = app.querySelector<HTMLElement>("[data-quiz-resume]")!;
  const resumeCopy = app.querySelector<HTMLElement>("[data-quiz-resume-copy]")!;
  const resumeGo = app.querySelector<HTMLButtonElement>("[data-quiz-resume-go]")!;
  const resumeRestart = app.querySelector<HTMLButtonElement>("[data-quiz-resume-restart]")!;
  const stage = app.querySelector<HTMLElement>("[data-quiz-stage]")!;
  const actions = app.querySelector<HTMLElement>("[data-quiz-actions]")!;
  const back = app.querySelector<HTMLButtonElement>("[data-quiz-back]")!;
  const next = app.querySelector<HTMLButtonElement>("[data-quiz-next]")!;
  const clearButton = app.querySelector<HTMLButtonElement>("[data-quiz-clear]")!;
  const progressFill = app.querySelector<HTMLElement>("[data-progress-fill]")!;
  const progressLabel = app.querySelector<HTMLElement>("[data-progress-label]")!;
  const statusEl = app.querySelector<HTMLElement>("[data-quiz-status]")!;
  const resultEl = app.querySelector<HTMLElement>("[data-result]")!;
  const tiebreakEl = app.querySelector<HTMLElement>("[data-quiz-tiebreak]")!;
  const tiebreakOptions = app.querySelector<HTMLElement>("[data-quiz-tiebreak-options]")!;
  const questionEls = Array.from(app.querySelectorAll<HTMLElement>("[data-quiz-question]"));

  if (
    !shell ||
    !resumePanel ||
    !resumeCopy ||
    !resumeGo ||
    !resumeRestart ||
    !stage ||
    !actions ||
    !back ||
    !next ||
    !clearButton ||
    !progressFill ||
    !progressLabel ||
    !statusEl ||
    !resultEl ||
    !tiebreakEl ||
    !tiebreakOptions ||
    questionEls.length !== data.questions.length
  ) {
    return;
  }

  const axisById = new Map<string, QuizAxis>(data.axes.map((axis) => [axis.id, axis]));
  const resultByAxis = new Map<string, QuizResult>(data.results.map((result) => [result.axis, result]));
  const storageKey = `funquiz.quiz.v1.${data.slug}`;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let state = freshState(data);
  let pendingResume: QuizState | null = null;
  let advanceTimer: number | null = null;
  let started = false;
  let currentResult: QuizResult | null = null;

  function clearTimer(): void {
    if (advanceTimer !== null) {
      window.clearTimeout(advanceTimer);
      advanceTimer = null;
    }
  }

  function loadStored(): QuizState | null {
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(storageKey);
    } catch {
      return null;
    }
    if (!raw) return null;

    let stored: Record<string, unknown>;
    try {
      stored = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return null;
    }

    if (stored.version !== STORAGE_VERSION) return null;
    if (!Array.isArray(stored.answers) || stored.answers.length !== data.questions.length) return null;

    const answers = stored.answers.map((answer) => (isAxis(answer, data) ? answer : null));
    const current =
      typeof stored.current === "number" && Number.isInteger(stored.current)
        ? Math.max(0, Math.min(data.questions.length - 1, stored.current))
        : 0;
    const phase: Phase =
      stored.phase === "tiebreak" || stored.phase === "result" ? stored.phase : "question";
    const tiebreakAxes = Array.isArray(stored.tiebreakAxes)
      ? stored.tiebreakAxes.filter((axis): axis is string => isAxis(axis, data))
      : [];
    const tiebreakPick = isAxis(stored.tiebreakPick, data) ? stored.tiebreakPick : null;
    const resultAxis = isAxis(stored.resultAxis, data) ? stored.resultAxis : null;

    if (phase === "result" && !resultAxis) return null;
    if (phase === "tiebreak" && tiebreakAxes.length < 2) {
      return {
        answers,
        current,
        phase: "question",
        tiebreakAxes: [],
        tiebreakPick: null,
        resultAxis: null,
      };
    }

    return { answers, current, phase, tiebreakAxes, tiebreakPick, resultAxis };
  }

  function saveState(): void {
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({
          version: STORAGE_VERSION,
          answers: state.answers,
          current: state.current,
          phase: state.phase,
          tiebreakAxes: state.tiebreakAxes,
          tiebreakPick: state.tiebreakPick,
          resultAxis: state.resultAxis,
        }),
      );
    } catch {
      // The quiz still works without localStorage.
    }
  }

  function clearStored(): void {
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors.
    }
  }

  function setHash(axis: string | null): void {
    const base = window.location.pathname + window.location.search;
    if (axis) {
      window.history.replaceState(null, "", `${base}#result-${axis}`);
    } else {
      window.history.replaceState(null, "", base);
    }
  }

  function answerInputs(index: number): HTMLInputElement[] {
    return Array.from(questionEls[index]?.querySelectorAll<HTMLInputElement>("input[type=radio]") ?? []);
  }

  function syncInputs(): void {
    questionEls.forEach((_, index) => {
      answerInputs(index).forEach((input) => {
        input.checked = input.value === state.answers[index];
      });
    });
    tiebreakOptions.querySelectorAll<HTMLInputElement>("input[type=radio]").forEach((input) => {
      input.checked = input.value === state.tiebreakPick;
    });
  }

  function updateActions(): void {
    if (state.phase === "tiebreak") {
      back.disabled = false;
      next.disabled = !state.tiebreakPick;
      next.textContent = "See result";
      return;
    }

    const answered = Boolean(state.answers[state.current]);
    back.disabled = state.current === 0;
    next.disabled = !answered;
    next.textContent = state.current === data.questions.length - 1 ? "See result" : "Next";
  }

  function focusCurrent(): void {
    if (state.phase === "tiebreak") {
      tiebreakEl.querySelector<HTMLElement>("legend")?.focus();
      return;
    }
    questionEls[state.current]?.querySelector<HTMLElement>("legend")?.focus();
  }

  function focusQuizStart(): void {
    if (!resultEl.hidden) {
      resultEl.querySelector<HTMLElement>("#result-title")?.focus();
      return;
    }
    if (!resumePanel.hidden) {
      resumeGo.focus();
      return;
    }
    if (state.phase === "question" || state.phase === "tiebreak") focusCurrent();
  }

  function renderTiebreak(): void {
    tiebreakOptions.innerHTML = "";
    state.tiebreakAxes.forEach((axisId) => {
      const axis = axisById.get(axisId);
      if (!axis) return;

      const label = document.createElement("label");
      label.className = "quiz-option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "tiebreak";
      input.value = axis.id;
      input.checked = state.tiebreakPick === axis.id;
      input.dataset.quizTiebreakInput = "";

      const text = document.createElement("span");
      const strong = document.createElement("strong");
      strong.textContent = axis.label;
      const em = document.createElement("em");
      em.textContent = axis.blurb;
      text.append(strong, em);

      label.append(input, text);
      tiebreakOptions.append(label);
    });
  }

  function renderCurrent(focus: boolean): void {
    if (state.phase === "result") return;

    shell.hidden = false;
    resumePanel.hidden = true;
    resultEl.hidden = true;
    stage.hidden = false;
    actions.hidden = false;

    if (state.phase === "tiebreak") {
      questionEls.forEach((element) => {
        element.hidden = true;
      });
      tiebreakEl.hidden = false;
      renderTiebreak();
      syncInputs();
      progressFill.style.width = "100%";
      progressLabel.textContent = "Tie-break";
      updateActions();
      if (focus) focusCurrent();
      return;
    }

    tiebreakEl.hidden = true;
    questionEls.forEach((element, index) => {
      element.hidden = index !== state.current;
    });
    syncInputs();
    progressFill.style.width = `${((state.current + 1) / data.questions.length) * 100}%`;
    progressLabel.textContent = `Question ${state.current + 1} of ${data.questions.length}`;
    updateActions();
    if (focus) focusCurrent();
  }

  function showResume(saved: QuizState): void {
    pendingResume = saved;
    clearTimer();
    shell.hidden = false;
    resultEl.hidden = true;
    resumePanel.hidden = false;
    stage.hidden = true;
    actions.hidden = true;
    resultEl.innerHTML = "";
    currentResult = null;

    if (saved.phase === "result") {
      resumeCopy.textContent = "Your last result is saved in this browser.";
      resumeGo.textContent = "View result";
      progressFill.style.width = "100%";
      progressLabel.textContent = "Saved result";
      return;
    }

    if (saved.phase === "tiebreak") {
      resumeCopy.textContent = "Your tie-break is saved in this browser.";
      resumeGo.textContent = "Continue";
      progressFill.style.width = "100%";
      progressLabel.textContent = "Tie-break saved";
      return;
    }

    resumeCopy.textContent = "You have a test in progress. Pick up where you left off.";
    resumeGo.textContent = "Continue";
    progressFill.style.width = `${((saved.current + 1) / data.questions.length) * 100}%`;
    progressLabel.textContent = `Question ${saved.current + 1} of ${data.questions.length}`;
  }

  function startFresh(focus: boolean): void {
    clearTimer();
    clearStored();
    state = freshState(data);
    pendingResume = null;
    currentResult = null;
    resultEl.innerHTML = "";
    resultEl.hidden = true;
    shell.hidden = false;
    resumePanel.hidden = true;
    stage.hidden = false;
    actions.hidden = false;
    setHash(null);
    renderCurrent(focus);
  }

  function scheduleAdvance(): void {
    clearTimer();
    advanceTimer = window.setTimeout(
      () => {
        advanceTimer = null;
        advance();
      },
      reducedMotion ? 0 : 220,
    );
  }

  function finishQuestions(): void {
    const missing = state.answers.findIndex((answer) => !answer);
    if (missing !== -1) {
      state.phase = "question";
      state.current = missing;
      saveState();
      renderCurrent(true);
      return;
    }

    const { topAxes } = scoreQuiz(
      data.axes.map((axis) => axis.id),
      state.answers,
    );

    if (topAxes.length > 1) {
      state.phase = "tiebreak";
      state.tiebreakAxes = topAxes;
      state.tiebreakPick = null;
      state.resultAxis = null;
      saveState();
      renderCurrent(true);
      return;
    }

    showResult(topAxes[0], { focus: true, fromHash: false });
  }

  function advance(): void {
    if (state.phase === "tiebreak") {
      if (state.tiebreakPick) showResult(state.tiebreakPick, { focus: true, fromHash: false });
      return;
    }
    if (state.phase !== "question") return;

    const answer = state.answers[state.current];
    if (!answer) return;

    if (state.current < data.questions.length - 1) {
      state.current += 1;
      saveState();
      renderCurrent(true);
      return;
    }

    finishQuestions();
  }

  function setShareStatus(message: string): void {
    const target = resultEl.querySelector<HTMLElement>(".share-status");
    if (target) target.textContent = message;
  }

  async function copyText(value: string): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        return;
      }
    } catch {
      // Fall through to the older copy path.
    }

    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-1000px";
    document.body.append(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } finally {
      textarea.remove();
    }
  }

  function roundedRect(
    context: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
  ): void {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  function wrapLines(
    context: CanvasRenderingContext2D,
    text: string,
    maxWidth: number,
  ): string[] {
    const words = text.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let line = "";
    words.forEach((word) => {
      const candidate = line ? `${line} ${word}` : word;
      if (!line || context.measureText(candidate).width <= maxWidth) {
        line = candidate;
      } else {
        lines.push(line);
        line = word;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawResultCard(result: QuizResult, format: CardFormat): HTMLCanvasElement {
    const axis = axisById.get(result.axis);
    const width = 1080;
    const height = format === "1x1" ? 1080 : 1920;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return canvas;
    if (!axis) return canvas;

    context.fillStyle = "#FFF6EA";
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#FFFFFF";
    roundedRect(context, 28, 28, width - 56, height - 56, 36);
    context.fill();
    context.strokeStyle = "#1C1630";
    context.lineWidth = 18;
    roundedRect(context, 28, 28, width - 56, height - 56, 36);
    context.stroke();

    const colourHeight = format === "1x1" ? 610 : 1360;
    context.fillStyle = result.color;
    roundedRect(context, 64, 64, width - 128, colourHeight, 28);
    context.fill();
    context.lineWidth = 12;
    roundedRect(context, 64, 64, width - 128, colourHeight, 28);
    context.stroke();

    context.fillStyle = "#1C1630";
    context.textBaseline = "top";
    context.textAlign = "left";
    context.font = '700 30px "DM Sans", Arial, sans-serif';
    context.fillText(`${data.resultKindLabel}: ${result.label}`.toUpperCase(), 104, 108);

    const nameSize = format === "1x1" ? 88 : 108;
    context.font = `800 ${nameSize}px "Bricolage Grotesque", Arial, sans-serif`;
    const nameLines = wrapLines(context, result.name, width - 220);
    let cursorY = 174;
    nameLines.forEach((line) => {
      context.fillText(line, 104, cursorY);
      cursorY += nameSize * 0.95;
    });

    context.font = '500 32px "DM Sans", Arial, sans-serif';
    const hookLines = wrapLines(context, result.hook, width - 220);
    cursorY += 18;
    hookLines.slice(0, 3).forEach((line) => {
      context.fillText(line, 104, cursorY);
      cursorY += 42;
    });

    const traitTop = format === "1x1" ? 500 : 800;
    context.font = '700 24px "DM Sans", Arial, sans-serif';
    context.fillText("TRAITS", 104, traitTop);
    context.font = '500 30px "DM Sans", Arial, sans-serif';
    const traitLines = wrapLines(context, result.traits.join("  /  "), width - 220);
    traitLines.slice(0, 2).forEach((line, index) => {
      context.fillText(line, 104, traitTop + 38 + index * 40);
    });

    if (format === "9x16") {
      context.font = '500 28px "DM Sans", Arial, sans-serif';
      const summaryLines = wrapLines(context, result.summary, width - 220);
      summaryLines.slice(0, 12).forEach((line, index) => {
        context.fillText(line, 104, 910 + index * 36);
      });
    }

    const pairTop = 64 + colourHeight + 38;
    context.font = '700 26px "DM Sans", Arial, sans-serif';
    context.fillText(data.resultRelationLabel.toUpperCase(), 104, pairTop);
    context.font = '800 76px "Bricolage Grotesque", Arial, sans-serif';
    context.fillText(axis.pairLabel, 104, pairTop + 38);

    const host = new URL(data.siteUrl).host;
    context.font = '600 26px "DM Sans", Arial, sans-serif';
    context.fillText(host, 104, height - 112);
    context.textAlign = "right";
    context.fillText(data.siteName.toUpperCase(), width - 104, height - 112);
    context.textAlign = "left";

    const sparkX = width - 150;
    const sparkY = format === "1x1" ? 118 : 118;
    context.fillStyle = "#FFC93C";
    context.beginPath();
    context.moveTo(sparkX, sparkY - 32);
    context.lineTo(sparkX + 10, sparkY - 10);
    context.lineTo(sparkX + 32, sparkY);
    context.lineTo(sparkX + 10, sparkY + 10);
    context.lineTo(sparkX, sparkY + 32);
    context.lineTo(sparkX - 10, sparkY + 10);
    context.lineTo(sparkX - 32, sparkY);
    context.lineTo(sparkX - 10, sparkY - 10);
    context.closePath();
    context.fill();

    return canvas;
  }

  function drawPreview(result: QuizResult): void {
    const preview = resultEl.querySelector<HTMLCanvasElement>(".share-canvas");
    if (!preview) return;
    const card = drawResultCard(result, "1x1");
    const context = preview.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, preview.width, preview.height);
    context.drawImage(card, 0, 0, preview.width, preview.height);
  }

  async function downloadCard(result: QuizResult, format: CardFormat): Promise<void> {
    const canvas = drawResultCard(result, format);
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/png");
    });
    if (!blob) throw new Error("Could not create the card.");
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `funquiz-${data.slug}-${result.axis}-${format}.png`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function resultMarkup(result: QuizResult): string {
    const axis = axisById.get(result.axis);
    if (!axis) return "";
    const crossHref = `${data.crossTest.href}#result-${axis.pair}`;
    const resultUrl = `${window.location.origin}${window.location.pathname}#result-${result.axis}`;
    const shareText = result.shareLine;
    const xHref = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(resultUrl)}`;
    const pinterestHref = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(resultUrl)}&description=${encodeURIComponent(shareText)}&media=${encodeURIComponent(data.ogImage)}`;
    const traits = result.traits
      .map((trait) => `<li>${escapeHtml(trait)}</li>`)
      .join("");

    return `<div class="result-head">
  <p class="eyebrow">${escapeHtml(data.resultKindLabel)}: ${escapeHtml(result.label)}</p>
  <h2 class="result-name" id="result-title" tabindex="-1">${escapeHtml(result.name)}</h2>
  <p class="result-hook">${escapeHtml(result.hook)}</p>
</div>
<div class="result-body">
  <p class="result-summary">${escapeHtml(result.summary)}</p>
  <ul class="traits" aria-label="Result traits">${traits}</ul>
  <div class="result-pair">
    <p class="eyebrow">${escapeHtml(data.resultRelationLabel)}</p>
    <a class="pair-link" href="${escapeHtml(crossHref)}" data-cross-link>${escapeHtml(axis.pairLabel)}</a>
  </div>
  <div class="result-actions">
    <a class="button button--primary" href="${escapeHtml(data.crossTest.href)}" data-cross-test>${escapeHtml(data.crossTest.cta)}</a>
    <button class="button button--secondary" type="button" data-retake>Retake</button>
    <button class="button button--secondary" type="button" data-result-clear>Clear local data</button>
  </div>
  <section class="share-section" aria-labelledby="share-title">
    <div class="share-preview">
      <canvas class="share-canvas" width="1080" height="1080" role="img" aria-label="Preview of the downloadable result card"></canvas>
    </div>
    <div class="share-controls">
      <h3 id="share-title">Share this result</h3>
      <p class="share-caption">${escapeHtml(shareText)}</p>
      <div class="share-actions">
        <button class="share-button" type="button" data-share="native">Share</button>
        <button class="share-button" type="button" data-share="copy-link">Copy link</button>
        <button class="share-button" type="button" data-share="copy-caption">Copy caption</button>
        <button class="share-button" type="button" data-share="download-1x1">Download 1:1</button>
        <button class="share-button" type="button" data-share="download-9x16">Download 9:16</button>
        <a class="share-button" data-share="x" href="${escapeHtml(xHref)}" target="_blank" rel="noopener noreferrer">X</a>
        <a class="share-button" data-share="pinterest" href="${escapeHtml(pinterestHref)}" target="_blank" rel="noopener noreferrer">Pinterest</a>
      </div>
      <p class="share-status" role="status" aria-live="polite"></p>
      <p class="share-note">Cards are generated in your browser. Nothing is uploaded.</p>
    </div>
  </section>
  <p class="result-note">For fun, not a diagnosis. <a href="/privacy/">Privacy</a></p>
</div>`;
  }

  function renderResult(result: QuizResult, options: { focus: boolean; fromHash: boolean }): void {
    const html = resultMarkup(result);
    if (!html) return;

    currentResult = result;
    resultEl.innerHTML = html;
    resultEl.id = `result-${result.axis}`;
    resultEl.style.setProperty("--result-color", result.color);
    resultEl.hidden = false;
    resultEl.setAttribute("aria-labelledby", "result-title");
    shell.hidden = true;
    resumePanel.hidden = true;

    document.fonts.ready.then(() => drawPreview(result));
    setHash(result.axis);

    if (options.focus) {
      resultEl.querySelector<HTMLElement>("#result-title")?.focus();
    }

    if (!options.fromHash) {
      track("quiz_complete", { quiz: data.slug, result: result.axis });
    }
    track("result_view", { quiz: data.slug, result: result.axis });
  }

  function showResult(axis: string, options: { focus: boolean; fromHash: boolean }): void {
    const result = resultByAxis.get(axis);
    if (!result) return;
    clearTimer();
    state.phase = "result";
    state.resultAxis = axis;
    state.tiebreakAxes = [];
    state.tiebreakPick = null;
    saveState();
    renderResult(result, options);
  }

  function track(name: string, properties: Record<string, string | number | undefined> = {}): void {
    try {
      window.dispatchEvent(new CustomEvent("funquiz:track", { detail: { name, ...properties } }));
      const analyticsWindow = window as unknown as {
        va?: (...args: unknown[]) => void;
        vaq?: unknown[][];
        gtag?: (...args: unknown[]) => void;
        clarity?: (...args: unknown[]) => void;
      };
      if (typeof analyticsWindow.va === "function") {
        analyticsWindow.va("event", { name, data: properties });
      } else if (Array.isArray(analyticsWindow.vaq)) {
        analyticsWindow.vaq.push(["event", { name, data: properties }]);
      }
      if (typeof analyticsWindow.gtag === "function") {
        analyticsWindow.gtag("event", name, properties);
      }
      if (typeof analyticsWindow.clarity === "function") {
        analyticsWindow.clarity("event", name);
      }
    } catch {
      // Analytics must never block the quiz.
    }
  }

  async function handleShare(mode: string): Promise<void> {
    if (!currentResult) return;
    const result = currentResult;
    const resultUrl = `${window.location.origin}${window.location.pathname}#result-${result.axis}`;
    const shareText = result.shareLine;

    if (mode === "native") {
      track("share_open", { quiz: data.slug, result: result.axis });
      if (typeof navigator.share === "function") {
        try {
          await navigator.share({
            title: `${data.resultKindLabel}: ${result.label} — ${result.name}`,
            text: shareText,
            url: resultUrl,
          });
          setShareStatus("Shared.");
          track("share_method", { quiz: data.slug, result: result.axis, method: "native" });
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") return;
          await copyText(resultUrl);
          setShareStatus("Sharing is not available here. The link was copied.");
          track("share_method", { quiz: data.slug, result: result.axis, method: "copy-link" });
        }
      } else {
        await copyText(resultUrl);
        setShareStatus("Sharing is not available here. The link was copied.");
        track("share_method", { quiz: data.slug, result: result.axis, method: "copy-link" });
      }
      return;
    }

    if (mode === "copy-link") {
      await copyText(resultUrl);
      setShareStatus("Link copied.");
      track("share_method", { quiz: data.slug, result: result.axis, method: "copy-link" });
      return;
    }

    if (mode === "copy-caption") {
      await copyText(shareText);
      setShareStatus("Caption copied.");
      track("share_method", { quiz: data.slug, result: result.axis, method: "copy-caption" });
      return;
    }

    if (mode === "download-1x1") {
      try {
        await downloadCard(result, "1x1");
        setShareStatus("Square card downloaded.");
        track("card_download", { quiz: data.slug, result: result.axis, format: "1x1" });
      } catch {
        setShareStatus("The square card could not be created.");
      }
      return;
    }

    if (mode === "download-9x16") {
      try {
        await downloadCard(result, "9x16");
        setShareStatus("Tall card downloaded.");
        track("card_download", { quiz: data.slug, result: result.axis, format: "9x16" });
      } catch {
        setShareStatus("The tall card could not be created.");
      }
      return;
    }

    if (mode === "x" || mode === "pinterest") {
      track("share_method", { quiz: data.slug, result: result.axis, method: mode });
    }
  }

  app.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.type !== "radio") return;

    if (target.name.startsWith("q-")) {
      const question = target.closest("[data-quiz-question]") as HTMLElement | null;
      const index = Number(question?.dataset.questionIndex);
      if (!Number.isInteger(index) || index < 0 || index >= data.questions.length) return;
      state.answers[index] = target.value;
      if (!started) {
        started = true;
        track("quiz_start", { quiz: data.slug });
      }
      saveState();
      updateActions();
      scheduleAdvance();
      return;
    }

    if (target.name === "tiebreak") {
      state.tiebreakPick = target.value;
      saveState();
      updateActions();
      scheduleAdvance();
    }
  });

  back.addEventListener("click", () => {
    clearTimer();
    if (state.phase === "tiebreak") {
      state.phase = "question";
      state.current = data.questions.length - 1;
      state.tiebreakAxes = [];
      state.tiebreakPick = null;
      saveState();
      renderCurrent(true);
      return;
    }
    if (state.phase === "question" && state.current > 0) {
      state.current -= 1;
      saveState();
      renderCurrent(true);
    }
  });

  next.addEventListener("click", () => {
    clearTimer();
    advance();
  });

  clearButton.addEventListener("click", () => {
    startFresh(true);
    track("local_data_clear", { quiz: data.slug, source: "quiz" });
  });

  resumeGo.addEventListener("click", () => {
    if (!pendingResume) return;
    const saved = pendingResume;
    pendingResume = null;
    state = saved;
    resumePanel.hidden = true;
    resultEl.hidden = true;
    if (saved.phase === "result" && saved.resultAxis) {
      showResult(saved.resultAxis, { focus: true, fromHash: false });
      return;
    }
    renderCurrent(true);
  });

  resumeRestart.addEventListener("click", () => {
    startFresh(true);
  });

  app.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const shareButton = target.closest<HTMLElement>("[data-share]");
    if (shareButton) {
      const mode = shareButton.dataset.share;
      if (mode) void handleShare(mode);
      return;
    }

    if (target.closest("[data-retake]")) {
      startFresh(true);
      track("retake", { quiz: data.slug });
      return;
    }

    if (target.closest("[data-result-clear]")) {
      startFresh(true);
      track("local_data_clear", { quiz: data.slug, source: "result" });
      return;
    }

    if (target.closest("[data-cross-test]") || target.closest("[data-cross-link]")) {
      track("cross_test_click", { quiz: data.slug, target: data.crossTest.label });
    }
  });

  document.querySelectorAll<HTMLAnchorElement>('a[href="#quiz"]').forEach((link) => {
    link.addEventListener("click", () => {
      window.setTimeout(() => focusQuizStart(), 80);
    });
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash;
    if (hash.startsWith("#result-")) {
      const axis = hash.slice("#result-".length);
      if (resultByAxis.has(axis)) showResult(axis, { focus: true, fromHash: true });
      return;
    }
    if (hash === "#quiz") focusQuizStart();
  });

  document.querySelectorAll<HTMLDetailsElement>("details.faq-item").forEach((details) => {
    details.addEventListener("toggle", () => {
      if (!details.open) return;
      const summary = details.querySelector("summary")?.textContent?.trim() ?? "";
      track("faq_open", { quiz: data.slug, question: summary });
    });
  });

  const initialHash = window.location.hash;
  if (initialHash.startsWith("#result-")) {
    const axis = initialHash.slice("#result-".length);
    if (resultByAxis.has(axis)) {
      showResult(axis, { focus: true, fromHash: true });
      return;
    }
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  if (initialHash === "#quiz") {
    window.requestAnimationFrame(() => focusQuizStart());
  }

  const saved = loadStored();
  if (saved) {
    showResume(saved);
    return;
  }

  renderCurrent(false);
}
