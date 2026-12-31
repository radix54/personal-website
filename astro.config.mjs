import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Astro 7 strips spaces between inline elements by default, which glues
  // "Role @" to the company name. `true` keeps meaningful whitespace.
  compressHTML: true,
  // Adding a language? Add its code to `locales` here (and see
  // `src/i18n/config.ts` for the rest of the steps).
  i18n: {
    defaultLocale: "en",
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
