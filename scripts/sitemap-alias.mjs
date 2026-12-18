#!/usr/bin/env node
/**
 * sitemap-alias.mjs — puts a sitemap at /sitemap.xml, the path Search Console
 * and most SEO tools try by default.
 *
 * It copies the sitemap *index* rather than the page list: the index is a few
 * hundred bytes and stays valid at any size (single chunk or 45k+ URLs split
 * across chunks). Nothing is recomputed, so there is still exactly one source
 * of truth — what @astrojs/sitemap emits.
 *
 * Idempotent: if the build already produced sitemap.xml, it leaves it alone.
 *
 * Usage: node scripts/sitemap-alias.mjs [--dist dist]
 * Exit codes: 0 written or already present, 1 no sitemap to alias.
 */
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const distArg = process.argv.indexOf("--dist");
const distDir = distArg === -1 ? path.resolve("dist") : path.resolve(process.argv[distArg + 1] ?? "dist");
const target = path.join(distDir, "sitemap.xml");

async function main() {
  if (!existsSync(distDir)) {
    console.error(`dist not found: ${distDir} — run the build first`);
    return 1;
  }
  if (existsSync(target)) {
    console.log("sitemap.xml already present");
    return 0;
  }

  const candidates = ["sitemap-index.xml", "sitemap-0.xml"];
  const source = candidates.find((name) => existsSync(path.join(distDir, name)));
  if (!source) {
    console.error(`no ${candidates.join(" or ")} in ${distDir}`);
    return 1;
  }

  const xml = await fs.readFile(path.join(distDir, source), "utf8");
  if (!/<(sitemapindex|urlset)\b/i.test(xml)) {
    console.error(`${source} does not look like a sitemap`);
    return 1;
  }

  await fs.writeFile(target, xml, "utf8");
  const kind = /<sitemapindex\b/i.test(xml) ? "sitemap index" : "urlset";
  console.log(`sitemap.xml -> copy of ${source} (${kind})`);
  return 0;
}

process.exitCode = await main();
