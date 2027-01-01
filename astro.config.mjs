import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const defaultLocale = "en";

// https://astro.build/config
export default defineConfig({
  // Canonical origin — overridden at build time by the Pages workflow's --site flag.
  site: "https://www.radicelorenzo.com",
  // Astro 7 strips spaces between inline elements by default, which glues
  // "Role @" to the company name. `true` keeps meaningful whitespace.
  compressHTML: true,
  integrations: [
    sitemap({
      // `/en/` duplicates `/`, which is its canonical URL, so list only the root.
      filter: (page) => !page.endsWith(`/${defaultLocale}/`),
    }),
  ],
  // Adding a language? Add its code to `locales` here (and see
  // `src/i18n/config.ts` for the rest of the steps).
  i18n: {
    defaultLocale,
    locales: ["en", "it"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
