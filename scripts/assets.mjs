#!/usr/bin/env node
/**
 * Site asset generator: Open Graph card + favicons, rendered locally from SVG.
 *
 * Why local rendering: OG images must be PNG/JPG (X, Facebook and LinkedIn do
 * not render SVG og:image), and AI-generated art is the wrong default for a
 * tool site — it drifts from the brand, costs money per image, and is not
 * reproducible. Everything here is deterministic, offline, and license-free.
 *
 * Outputs (into public/):
 *   og.png              1200x630  social card, referenced by og:image
 *   favicon.svg         32x32     vector tab icon
 *   favicon-32.png      32x32     raster fallback for the SVG icon
 *   apple-touch-icon.png 180x180  iOS home screen
 *   icon-192.png / icon-512.png   PWA / manifest sizes
 *
 * Usage:
 *   npm run assets                 regenerate from src/data/site.ts
 *   npm run assets -- --check      exit 1 when assets are missing or stale
 *   node scripts/assets.mjs --site ../some-site --out tmp/preview
 *
 * Inputs: src/data/site.ts { name, url, description, brand? }
 * The file is parsed as a plain object literal, so Node 18+ works.
 */
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

/** Bump when the drawing changes so --check flags stale files. */
const RENDERER_VERSION = 2;
const MANIFEST_NAME = ".assets-manifest.json";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_SITE_DIR = path.resolve(SCRIPT_DIR, "..");

const DEFAULT_BRAND = {
  ink: "#0f172a",
  muted: "#475569",
  accent: "#22c55e",
  paper: "#f8fafc",
  card: "#ffffff",
  line: "#cbd5e1",
  onAccent: "#ffffff",
};

const HEX = /^#[0-9a-f]{6}$/i;

function parseArgs(argv) {
  const options = { site: DEFAULT_SITE_DIR, out: null, check: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--check") options.check = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else if (arg === "--site") options.site = path.resolve(argv[++i] ?? "");
    else if (arg === "--out") options.out = path.resolve(argv[++i] ?? "");
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return options;
}

/** Reads `export const <name> = { ... }` without importing TypeScript. */
function extractObjectLiteral(source, exportName) {
  const marker = `export const ${exportName}`;
  const markerAt = source.indexOf(marker);
  if (markerAt === -1) throw new Error(`src/data/site.ts has no \`${marker}\` export`);

  const openAt = source.indexOf("{", source.indexOf("=", markerAt));
  if (openAt === -1) throw new Error(`\`${marker}\` is not an object literal`);

  let depth = 0;
  let quote = null;
  for (let i = openAt; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      if (char === "\\") i += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") quote = char;
    else if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(openAt, i + 1);
    }
  }
  throw new Error(`Unbalanced braces in \`${marker}\``);
}

async function loadSite(siteDir) {
  const configPath = path.join(siteDir, "src", "data", "site.ts");
  const source = await fs.readFile(configPath, "utf8");
  const literal = extractObjectLiteral(source, "site");
  // eslint-disable-next-line no-new-func
  const site = new Function(`return (${literal});`)();

  if (typeof site?.name !== "string" || !site.name.trim()) {
    throw new Error("site.name must be a non-empty string");
  }
  if (typeof site?.url !== "string") throw new Error("site.url must be a string");

  const brand = { ...DEFAULT_BRAND };
  for (const [key, value] of Object.entries(site.brand ?? {})) {
    if (!(key in DEFAULT_BRAND)) throw new Error(`Unknown site.brand key: ${key}`);
    if (!HEX.test(value)) throw new Error(`site.brand.${key} must be a #rrggbb color`);
    brand[key] = value;
  }

  return {
    name: site.name.trim(),
    url: site.url.trim(),
    description: typeof site.description === "string" ? site.description.trim() : "",
    brand,
  };
}

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const FONT_STACK = "Segoe UI, Helvetica Neue, Arial, sans-serif";

/** Rough advance width per character — good enough for wrapping decisions. */
function measureWidth(text, size, weight) {
  let units = 0;
  for (const char of text) {
    if (char === " ") units += 0.28;
    else if (".,:;'!|".includes(char)) units += 0.28;
    else if ("iljtfrI".includes(char)) units += 0.34;
    else if ("mwMW".includes(char)) units += 0.88;
    else if (char >= "A" && char <= "Z") units += 0.68;
    else if (char >= "0" && char <= "9") units += 0.56;
    else units += 0.53;
  }
  return units * size * (weight >= 700 ? 1.03 : 1);
}

function ellipsize(text, maxWidth, size, weight) {
  if (measureWidth(text, size, weight) <= maxWidth) return text;
  let cut = text;
  while (cut.length > 1 && measureWidth(`${cut}…`, size, weight) > maxWidth) {
    cut = cut.slice(0, -1);
  }
  return `${cut.replace(/[\s,;:.!?-]+$/, "")}…`;
}

/** Greedy word wrap; the last allowed line is ellipsized instead of dropped. */
function wrap(text, maxWidth, size, weight, maxLines) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (let i = 0; i < words.length; i += 1) {
    const candidate = current ? `${current} ${words[i]}` : words[i];
    if (measureWidth(candidate, size, weight) <= maxWidth) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    current = words[i];
    if (lines.length === maxLines - 1) {
      const rest = [current, ...words.slice(i + 1)].join(" ");
      lines.push(ellipsize(rest, maxWidth, size, weight));
      return lines;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function hostname(url) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  }
}

function geometry(px) {
  return Number.parseFloat(px).toFixed(1).replace(/\.0$/, "");
}

function renderOgCard(site) {
  const { brand } = site;
  const CARD = { x: 72, y: 72, w: 1056, h: 486 };
  const padX = 56;
  const left = CARD.x + padX;

  // Title: largest size that fits in two lines without truncation.
  const titleSizes = [88, 76, 64, 52];
  let titleSize = titleSizes[titleSizes.length - 1];
  let titleLines = wrap(site.name, 760, titleSize, 700, 2);
  for (const size of titleSizes) {
    const lines = wrap(site.name, 760, size, 700, 2);
    const fits = lines.join(" ") === site.name.replace(/\s+/g, " ").trim();
    if (fits) {
      titleSize = size;
      titleLines = lines;
      break;
    }
  }

  const titleLineHeight = titleSize * 1.14;
  const descSize = 30;
  const descLineHeight = descSize * 1.45;
  const descLines = site.description ? wrap(site.description, 640, descSize, 400, 2) : [];

  // Relative rhythm, then centred inside the card so short titles do not leave
  // a large empty band at the bottom.
  const KICKER_LIFT = 26; // cap height above the kicker baseline
  const titleOffset = KICKER_LIFT + titleSize * 0.8 + 26;
  const ruleOffset = titleOffset + (titleLines.length - 1) * titleLineHeight + titleSize * 0.3;
  const descOffset = ruleOffset + 54;
  const blockHeight = descLines.length
    ? descOffset + (descLines.length - 1) * descLineHeight
    : ruleOffset + 10;
  const shiftY = CARD.y + (CARD.h - (blockHeight + KICKER_LIFT)) / 2;

  const kickerY = shiftY + KICKER_LIFT;
  const titleTop = shiftY + titleOffset;
  const ruleY = shiftY + ruleOffset;
  const descTop = shiftY + descOffset;

  const titleTspans = titleLines
    .map(
      (line, index) =>
        `<tspan x="${left}" y="${geometry(titleTop + index * titleLineHeight)}">${escapeXml(line)}</tspan>`,
    )
    .join("");

  const descTspans = descLines
    .map(
      (line, index) =>
        `<tspan x="${left}" y="${geometry(descTop + index * descLineHeight)}">${escapeXml(line)}</tspan>`,
    )
    .join("");

  const badge = { cx: 1004, cy: CARD.y + CARD.h / 2, r: 82 };
  const initial = (site.name.match(/[A-Za-z0-9]/) ?? ["?"])[0].toUpperCase();
  const siteLabel = escapeXml(hostname(site.url));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${brand.paper}"/>
  <rect x="0" y="0" width="1200" height="10" fill="${brand.accent}"/>
  <rect x="${CARD.x}" y="${CARD.y}" width="${CARD.w}" height="${CARD.h}" rx="24" fill="${brand.card}" stroke="${brand.line}" stroke-width="2"/>
  <text x="${left}" y="${kickerY}" font-family="${FONT_STACK}" font-size="24" font-weight="700" letter-spacing="3" fill="${brand.muted}">${siteLabel}</text>
  <text font-family="${FONT_STACK}" font-size="${titleSize}" font-weight="700" fill="${brand.ink}" letter-spacing="-1">${titleTspans}</text>
  <rect x="${left}" y="${geometry(ruleY)}" width="72" height="8" rx="4" fill="${brand.accent}"/>
  ${
    descTspans
      ? `<text font-family="${FONT_STACK}" font-size="${descSize}" font-weight="400" fill="${brand.muted}">${descTspans}</text>`
      : ""
  }
  <circle cx="${badge.cx}" cy="${badge.cy}" r="${badge.r}" fill="${brand.accent}"/>
  <text x="${badge.cx}" y="${geometry(badge.cy + 34)}" text-anchor="middle" font-family="${FONT_STACK}" font-size="96" font-weight="700" fill="${brand.onAccent}">${escapeXml(initial)}</text>
</svg>`;
}

function renderIcon(site, size) {
  const { brand } = site;
  const initial = (site.name.match(/[A-Za-z0-9]/) ?? ["?"])[0].toUpperCase();
  const radius = size * 0.22;
  const fontSize = size * 0.56;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${brand.accent}"/>
  <text x="${size / 2}" y="${geometry(size / 2 + fontSize * 0.36)}" text-anchor="middle" font-family="${FONT_STACK}" font-size="${geometry(fontSize)}" font-weight="700" fill="${brand.onAccent}">${escapeXml(initial)}</text>
</svg>`;
}

const PAGE_CARDS = [
  {
    file: "og/seven-deadly-sins-test.png",
    name: "Seven Deadly Sins Test",
    description:
      "14 quick questions. One of the seven sins. A shareable result and the virtue that balances it.",
  },
  {
    file: "og/7-heavenly-virtues-test.png",
    name: "Seven Heavenly Virtues Test",
    description:
      "14 quick questions. One of the seven virtues. A shareable result and the sin that tests it.",
  },
  {
    file: "og/love-language-test.png",
    name: "Love Language Test",
    description:
      "Words, time, gifts, acts, or touch. 14 quick questions and a result worth sending.",
  },
  {
    file: "og/attachment-style-quiz.png",
    name: "Attachment Style Quiz",
    description:
      "Secure, anxious, avoidant, or fearful. A playful read on how you close the distance.",
  },
  {
    file: "og/green-flag-quiz.png",
    name: "Green Flag Quiz",
    description:
      "Which healthy trait do you bring? 14 quick questions and a result worth sending.",
  },
  {
    file: "og/group-chat-role.png",
    name: "What Role Are You in the Group Chat?",
    description:
      "The organizer, the meme dealer, the ghost, the therapist. 14 quick questions.",
  },
  {
    file: "og/core-aesthetic-personality-quiz.png",
    name: "Core Aesthetic Personality Quiz",
    description:
      "Clean, dark academia, cottagecore, Y2K, streetwear, or another entire vibe.",
  },
  {
    file: "og/fourth-wing-dragon-quiz.png",
    name: "Fourth Wing Dragon Quiz",
    description:
      "An unofficial fan test: which original dragon archetype would choose you?",
  },
  {
    file: "og/which-historical-figure-are-you.png",
    name: "Which Historical Figure Are You?",
    description:
      "Cleopatra, Leonardo, Ada, Joan, Marie, Marco, or Napoleon. A playful match, not a history exam.",
  },
  {
    file: "og/us-president-quiz.png",
    name: "US President Quiz",
    description:
      "Washington, Lincoln, the Roosevelts, Kennedy, Reagan, or Obama. Which presidential pattern sounds like you?",
  },
];

const OUTPUTS = [
  { file: "favicon.svg", vector: true, draw: (site) => renderIcon(site, 32) },
  { file: "og.png", width: 1200, height: 630, draw: renderOgCard },
  { file: "favicon-32.png", width: 32, height: 32, draw: (site) => renderIcon(site, 32) },
  { file: "apple-touch-icon.png", width: 180, height: 180, draw: (site) => renderIcon(site, 180) },
  { file: "icon-192.png", width: 192, height: 192, draw: (site) => renderIcon(site, 192) },
  { file: "icon-512.png", width: 512, height: 512, draw: (site) => renderIcon(site, 512) },
  ...PAGE_CARDS.map((card) => ({
    file: card.file,
    width: 1200,
    height: 630,
    draw: (site) => renderOgCard({ ...site, name: card.name, description: card.description }),
  })),
];

function inputHash(site) {
  return crypto
    .createHash("sha256")
    .update(
      JSON.stringify({
        version: RENDERER_VERSION,
        ...site,
        pageCards: PAGE_CARDS.map((card) => ({ file: card.file, name: card.name })),
      }),
    )
    .digest("hex")
    .slice(0, 16);
}

async function check(outDir, hash) {
  const problems = [];
  const manifestPath = path.join(outDir, MANIFEST_NAME);

  let manifest = null;
  try {
    manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  } catch {
    problems.push(`missing ${path.relative(process.cwd(), manifestPath)}`);
  }

  if (manifest && manifest.inputHash !== hash) {
    problems.push("src/data/site.ts changed since the assets were generated");
  }

  for (const output of OUTPUTS) {
    const target = path.join(outDir, output.file);
    if (!existsSync(target)) {
      problems.push(`missing public/${output.file}`);
      continue;
    }
    const { size } = await fs.stat(target);
    if (size === 0) problems.push(`empty public/${output.file}`);
  }

  return problems;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log("Usage: node scripts/assets.mjs [--site <dir>] [--out <dir>] [--check]");
    return 0;
  }

  const site = await loadSite(options.site);
  const outDir = options.out ?? path.join(options.site, "public");
  const hash = inputHash(site);

  if (options.check) {
    const problems = await check(outDir, hash);
    if (problems.length > 0) {
      console.error("Asset check failed:");
      for (const problem of problems) console.error(`  - ${problem}`);
      console.error("Fix: run `npm run assets` and commit public/.");
      return 1;
    }
    console.log(`Assets up to date (${OUTPUTS.length} files, ${hash}).`);
    return 0;
  }

  await fs.mkdir(outDir, { recursive: true });

  for (const output of OUTPUTS) {
    const svg = output.draw(site);
    if (output.vector) {
      await fs.mkdir(path.dirname(path.join(outDir, output.file)), { recursive: true });
      await fs.writeFile(path.join(outDir, output.file), `${svg}\n`, "utf8");
      continue;
    }
    await fs.mkdir(path.dirname(path.join(outDir, output.file)), { recursive: true });
    await sharp(Buffer.from(svg), { density: 192 })
      .resize(output.width, output.height, { fit: "fill" })
      .png({ compressionLevel: 9 })
      .toFile(path.join(outDir, output.file));
  }

  await fs.writeFile(
    path.join(outDir, MANIFEST_NAME),
    `${JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        inputHash: hash,
        inputs: { name: site.name, url: site.url, description: site.description, brand: site.brand },
        outputs: OUTPUTS.map((output) => output.file),
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  const longTitle = wrap(site.name, 760, 52, 700, 2).join(" ") !== site.name.replace(/\s+/g, " ").trim();

  console.log(`Generated ${OUTPUTS.length} assets in ${path.relative(process.cwd(), outDir) || "."}:`);
  for (const output of OUTPUTS) {
    console.log(`  ${output.file}${output.vector ? " (vector)" : ` (${output.width}x${output.height})`}`);
  }
  if (longTitle) {
    console.warn("warn: site.name is too long for the OG card and was truncated — shorten it to ~34 characters.");
  }
  console.warn("warn: the OG card uses local fonts; regenerate on a machine with Segoe UI or Arial.");
  return 0;
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(`assets.mjs failed: ${error.message}`);
  process.exitCode = 1;
}
