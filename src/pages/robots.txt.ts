import type { APIRoute } from "astro";
import { resolveSiteUrl } from "@/lib/site-url";

/** Declared explicitly so the policy is a decision, not an accident. */
const AI_CRAWLERS = ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export const GET: APIRoute = ({ site }) => {
  const siteUrl = resolveSiteUrl(site);
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    "# AI crawlers: retrieval and citation allowed. Remove a block to opt out.",
    ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    `Sitemap: ${new URL("sitemap-index.xml", siteUrl).toString()}`,
    `Sitemap: ${new URL("sitemap.xml", siteUrl).toString()}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
