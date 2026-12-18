// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const tailwindPlugin = /** @type {any} */ (tailwindcss());

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://www.funquiz.lol",
  output: "static",
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/404"),
    }),
  ],
  vite: {
    plugins: [tailwindPlugin],
  },
});
