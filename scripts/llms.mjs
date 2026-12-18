#!/usr/bin/env node
/**
 * llms.mjs — writes dist/llms.txt after the build.
 *
 * Derived from the built HTML, not from a hand-maintained list, so it cannot go
 * stale: every indexable page that ships is a candidate entry, and its title and
 * description are the ones already on the page.
 *
 * Runs as `postbuild`, so `npm run build` (and therefore Vercel) always produces
 * it. Wired into `check-crawl-files.mjs` for verification.
 *
 * Usage:
 *   node scripts/llms.mjs                 # writes dist/llms.txt
 *   node scripts/llms.mjs --max 25        # cap the number of entries
 *   node scripts/llms.mjs --dry-run       # print instead of write
 */
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

/** Route segment -> reader-facing group. Several segments can share a group. */
const GROUP_OF = {
  "": "Start here",
  tools: "Tools",
  docs: "Docs",
  items: "Entries",
  categories: "Categories",
  tags: "Tags",
  blog: "Articles",
  features: "Product",
  "use-cases": "Product",
  pricing: "Product",
  waitlist: "Product",
  about: "Site",
  contact: "Site",
  privacy: "Legal",
  terms: "Legal",
};

const SECTION_PRIORITY = [
  "",
  "tools",
  "docs",
  "items",
  "categories",
  "blog",
  "tags",
  "features",
  "use-cases",
  "pricing",
  "waitlist",
  "about",
  "contact",
  "privacy",
  "terms",
];

function parseArgs(argv) {
  const options = { dist: path.resolve("dist"), max: 40, dryRun: false, json: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dist") options.dist = path.resolve(argv[++i] ?? "dist");
    else if (arg === "--max") options.max = Number(argv[++i]);
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--json") options.json = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }
  return options;
}

const ENTITIES = { amp: "&", quot: '"', "#39": "'", lt: "<", gt: ">", nbsp: " ", "#8217": "'", "#8211": "-" };

function decode(value) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&([a-z]+|#\d+);/gi, (match, name) => ENTITIES[name] ?? ENTITIES[name.toLowerCase()] ?? match);
}

const clean = (value) => (value ? decode(value).replace(/\s+/g, " ").trim() : "");

function metaTags(html) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => {
    const attrs = {};
    for (const attr of match[0].matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)) attrs[attr[1].toLowerCase()] = attr[2];
    return attrs;
  });
  return tags;
}

function extractPage(html) {
  const title = clean(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const h1 = clean(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, " ") ?? "");
  const metas = metaTags(html);
  const meta = (key, field) => clean(metas.find((tag) => tag[field] === key)?.content ?? "");

  const description = meta("description", "name") || meta("og:description", "property");
  const siteName = meta("og:site_name", "property");
  const robots = `${meta("robots", "name")} ${meta("googlebot", "name")}`.toLowerCase();
  const noindex = robots.includes("noindex") || /<meta[^>]+name="robots"[^>]+noindex/i.test(html);

  return { title, h1, description, siteName, noindex, canonical: links(html) };
}

function links(html) {
  return clean(html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i)?.[1] ?? "");
}

async function collect(distDir) {
  const pages = [];
  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "_astro" || entry.name.startsWith(".")) continue;
        await walk(full);
        continue;
      }
      if (entry.name !== "index.html") continue;
      const relative = path.relative(distDir, full).split(path.sep).join("/");
      const route = relative === "index.html" ? "/" : `/${relative.replace(/\/index\.html$/, "")}`;
      pages.push({ route: route === "/" ? "/" : `${route}/`, html: await fs.readFile(full, "utf8") });
    }
  }
  await walk(distDir);
  return pages;
}

function sectionOf(route) {
  const segment = route.split("/").filter(Boolean)[0] ?? "";
  return segment;
}

function titleCase(value) {
  return value.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function renderLlms({ siteName, description, sections }) {
  const lines = [`# ${siteName}`, "", `> ${description}`, ""];
  for (const [label, entries] of sections) {
    lines.push(`## ${label}`, "");
    for (const entry of entries) {
      const suffix = entry.description ? `: ${entry.description}` : "";
      lines.push(`- [${entry.title}](${entry.url})${suffix}`);
    }
    lines.push("");
  }
  return `${lines.join("\n").trimEnd()}\n`;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log("Usage: node scripts/llms.mjs [--dist dist] [--max 40] [--dry-run] [--json]");
    return 0;
  }
  if (!existsSync(options.dist)) {
    console.error(`dist not found: ${options.dist} — run the build first`);
    return 1;
  }

  const raw = await collect(options.dist);
  const home = raw.find((page) => page.route === "/");
  if (!home) {
    console.error("dist/index.html not found — cannot derive the site name");
    return 1;
  }

  const homeData = extractPage(home.html);
  const host = homeData.canonical ? new URL(homeData.canonical).origin : "";

  const pages = raw
    .map((page) => ({ route: page.route, ...extractPage(page.html) }))
    .filter((page) => !page.noindex)
    .map((page) => ({
      route: page.route,
      title: page.title || page.h1 || page.route,
      description: page.description || page.h1,
      url: host ? new URL(page.route, `${host}/`).toString() : page.route,
    }))
    .filter((page) => page.title && page.description);

  const siteName = homeData.siteName || homeData.title || "Site";
  const description = homeData.description || "Documentation for this site.";

  // Group by reader-facing label, then fill by section priority so a large blog
  // cannot crowd out the tools.
  const grouped = new Map();
  for (const page of pages) {
    const segment = sectionOf(page.route);
    const label = GROUP_OF[segment] ?? titleCase(segment);
    if (!grouped.has(label)) grouped.set(label, []);
    grouped.get(label).push(page);
  }
  for (const entries of grouped.values()) entries.sort((a, b) => a.route.localeCompare(b.route));

  const labelOrder = [];
  for (const key of SECTION_PRIORITY) {
    const label = GROUP_OF[key] ?? titleCase(key);
    if (grouped.has(label) && !labelOrder.includes(label)) labelOrder.push(label);
  }
  for (const label of grouped.keys()) if (!labelOrder.includes(label)) labelOrder.push(label);

  const sections = [];
  let budget = Math.max(1, options.max);
  for (const label of labelOrder) {
    if (budget <= 0) break;
    const entries = grouped.get(label).slice(0, budget);
    if (entries.length === 0) continue;
    sections.push([label, entries]);
    budget -= entries.length;
  }

  const used = sections.reduce((sum, [, entries]) => sum + entries.length, 0);
  const skipped = pages.length - used;
  const text = renderLlms({ siteName, description, sections });

  if (options.dryRun) {
    process.stdout.write(text);
    return 0;
  }

  await fs.writeFile(path.join(options.dist, "llms.txt"), text, "utf8");

  const summary = {
    status: "written",
    file: path.join(options.dist, "llms.txt"),
    host,
    entries: used,
    sections: sections.length,
    skipped,
    pagesFound: pages.length,
  };
  if (options.json) console.log(JSON.stringify(summary));
  else {
    console.log(`llms.txt: ${used} entries in ${sections.length} sections${skipped > 0 ? `, ${skipped} over the cap` : ""}`);
  }
  return 0;
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(`llms.mjs failed: ${error.message}`);
  process.exitCode = 1;
}
