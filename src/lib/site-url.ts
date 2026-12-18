import { site as siteConfig } from "@/data/site";

/**
 * One source of truth for the production origin.
 *
 * Build-time env (`PUBLIC_SITE_URL` -> `Astro.site`) wins; `site.url` stays the
 * local-dev fallback. Always returns a trailing slash so `new URL(path, base)`
 * behaves.
 */
export function resolveSiteUrl(astroSite?: URL | string | null): string {
  const fallback = siteConfig.url?.trim() || "https://www.funquiz.lol";
  const value = astroSite ? astroSite.toString() : fallback;
  return value.endsWith("/") ? value : `${value}/`;
}
