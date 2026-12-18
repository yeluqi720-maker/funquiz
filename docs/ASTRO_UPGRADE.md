# Astro 7 upgrade assessment

Date: 2026-12-18
Status: assessed; not applied in this launch

## Current state

- Astro 5.18.2 (static output)
- `@astrojs/sitemap` 3.7.4
- `astro-seo` 0.8.4
- `@astrojs/check` 0.9.10
- Local Node 26.13.0; Vercel project Node 26.x
- `npm audit --omit=dev`: 12 advisories — 2 critical, 5 high, 4 moderate, 1 low.
  The critical findings are in the Astro 5 line; the fix path is Astro 7.5.2.
- Unused `@astrojs/mdx` was removed in this work. The site has no MDX content.

## Target state

- Astro 7.5.2 (requires Node >= 22.23.4)
- `@astrojs/sitemap` 3.7.8
- `astro-seo` 1.2.0 (or replace with direct meta tags in `BaseLayout`)
- `@astrojs/check` 0.9.12
- Keep the existing `@tailwindcss/vite` 4.x and Tailwind 4 setup
- Node 26 on Vercel already meets the engine requirement

## Risk

- The site is fully static. It does not use SSR, server islands, server endpoints,
  `define:vars`, or remote image optimization. Many Astro advisories affect server
  features the public site does not expose. The build still runs Astro, sharp,
  esbuild, and the image pipeline, so the build environment is in scope.
- The main API-compatibility risk is `astro-seo` 0.8.4 → 1.2.0. Its `SEO`
  component is used in `src/layouts/BaseLayout.astro` with `openGraph`, `twitter`,
  and `extend`. If the v1 API changes, replace it with direct `<meta>` tags; the
  component already passes the values explicitly.
- `@astrojs/mdx` is no longer needed and has been removed. This reduces the
  dependency surface but does not fix the Astro 5 advisories.
- The site relies on `trailingSlash`, `vercel.json` headers, the CSP, and the
  generated OG images. The upgrade must be tested in a preview deployment with
  those headers active; a local build alone is not enough.

## Recommended execution plan

1. Branch `chore/astro-7` from `main`.
2. Install `astro@^7.5.2`, `@astrojs/sitemap@^3.7.8`, `@astrojs/check@^0.9.12`,
   and `astro-seo@^1.2.0`.
3. Resolve any `astro-seo` API change by updating `BaseLayout.astro`; if the
   package is not compatible, replace its usage with direct meta tags.
4. Run `npm run typecheck`, `npm test`, `npm run build`, `npm run assets:check`,
   and the ten-quiz browser smoke.
5. Deploy the branch as a Vercel preview. Verify CSP, trailing-slash redirects,
   cache headers, sitemap, robots, canonical, OG images, JSON-LD, and the contact
   form. The preview must not be promoted until these pass.
6. Merge to `main` only after the preview checks; keep the previous production
   deployment as the rollback target.

## Decision

Do not combine this major-version upgrade with the ten-quiz content launch. The
content launch has its own risk surface and needs to be verified first. Schedule
the Astro 7 work as the next infrastructure task; the current site is static and
does not expose the server-side features named in most of the advisories.

If an immediate fix is required before the scheduled upgrade, use the Astro 7
branch and treat it as a separate launch with its own preview and rollback.
