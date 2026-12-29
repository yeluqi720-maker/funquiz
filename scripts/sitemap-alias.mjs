#!/usr/bin/env node
/**
 * sitemap-alias.mjs — exposes the generated sitemap under /sitemap/.
 *
 * @astrojs/sitemap writes sitemap-index.xml + sitemap-N.xml at the dist root.
 * Search Console gets one stable URL:
 *
 *   https://<domain>/sitemap/sitemap.xml
 *
 * For a single chunk that file is the urlset itself (all URLs, no index hop);
 * for a multi-chunk site it is the sitemap index. Only the default-path
 * /sitemap.xml is kept as a copy. The old index and chunk URLs
 * (/sitemap-index.xml, /sitemap-0.xml, /sitemap/sitemap-index.xml) are removed
 * from the build and 301-redirected in vercel.json to the canonical file, so
 * Google stops treating them as crawlable content URLs. The build output is
 * still the only source of truth: this script only copies and relocates, never
 * invents URLs.
 *
 * Usage: node scripts/sitemap-alias.mjs [--dist dist]
 * Exit codes: 0 ok, 1 missing or invalid build output.
 */
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const distArg = process.argv.indexOf("--dist");
const distDir = distArg === -1 ? path.resolve("dist") : path.resolve(process.argv[distArg + 1] ?? "dist");
const FALLBACK_SITE_URL = "https://www.funquiz.lol";

async function readSiteOrigin() {
  const home = path.join(distDir, "index.html");
  if (existsSync(home)) {
    const html = await fs.readFile(home, "utf8");
    const tag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
    const href = tag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
    if (href) {
      return new URL(href).origin;
    }
  }
  return (process.env.PUBLIC_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, "");
}

function locsOf(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((match) => match[1]);
}

function buildIndex(siteOrigin, childPaths) {
  const entries = childPaths.map((child) => `  <sitemap><loc>${siteOrigin}/sitemap/${child}</loc></sitemap>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</sitemapindex>",
    "",
  ].join("\n");
}

async function main() {
  if (!existsSync(distDir)) {
    console.error(`dist not found: ${distDir} — run the build first`);
    return 1;
  }

  const siteOrigin = await readSiteOrigin();
  const distNames = await fs.readdir(distDir);
  const chunkNames = distNames
    .filter((name) => /^sitemap-\d+\.xml$/.test(name))
    .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

  if (chunkNames.length === 0) {
    console.error(`no sitemap-N.xml in ${distDir}`);
    return 1;
  }

  const chunks = new Map();
  const seen = new Set();
  for (const name of chunkNames) {
    const xml = await fs.readFile(path.join(distDir, name), "utf8");
    if (!/<urlset\b/i.test(xml)) {
      console.error(`${name} is not a urlset`);
      return 1;
    }
    const locs = locsOf(xml);
    if (locs.length === 0) {
      console.error(`${name} has no <loc> entries`);
      return 1;
    }
    for (const loc of locs) {
      let origin;
      try {
        origin = new URL(loc).origin;
      } catch {
        console.error(`${name} has an invalid <loc>: ${loc}`);
        return 1;
      }
      if (origin !== siteOrigin) {
        console.error(`${name} points at ${origin}, expected ${siteOrigin}`);
        return 1;
      }
      if (seen.has(loc)) {
        console.error(`duplicate sitemap URL: ${loc}`);
        return 1;
      }
      seen.add(loc);
    }
    chunks.set(name, xml);
  }

  const outputDir = path.join(distDir, "sitemap");
  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });

  const singleChunk = chunkNames.length === 1;
  let canonicalXml;

  if (singleChunk) {
    canonicalXml = chunks.get(chunkNames[0]);
  } else {
    for (const name of chunkNames) {
      await fs.writeFile(path.join(outputDir, name), chunks.get(name), "utf8");
    }
    canonicalXml = buildIndex(siteOrigin, chunkNames);
  }

  await fs.writeFile(path.join(outputDir, "sitemap.xml"), canonicalXml, "utf8");

  // Keep only the default-path copy; the old index/chunk URLs are redirected.
  await fs.writeFile(path.join(distDir, "sitemap.xml"), canonicalXml, "utf8");
  for (const name of ["sitemap-index.xml", ...chunkNames]) {
    await fs.rm(path.join(distDir, name), { force: true });
  }

  console.log(
    `sitemap/sitemap.xml -> ${singleChunk ? `urlset (${seen.size} URLs)` : `sitemap index (${chunkNames.length} chunks, ${seen.size} URLs)`}`,
  );
  console.log(`robots/canonical origin: ${siteOrigin}`);
  console.log("default-path copy: /sitemap.xml");
  console.log("legacy sitemap-index.xml and sitemap-N.xml removed; vercel.json 301-redirects them");
  return 0;
}

process.exitCode = await main();
