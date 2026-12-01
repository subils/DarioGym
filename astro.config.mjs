// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://dariogym.es",
  output: "static",
  trailingSlash: "ignore",
  // Castellano en «/», catalán en «/ca/» e inglés en «/en/» (src/i18n/ui.ts)
  i18n: {
    defaultLocale: "es",
    locales: ["ca", "es", "en"],
    routing: { prefixDefaultLocale: false },
  },
  // El castellano estuvo en «/es/» hasta 2026-12-01: quien tenga guardada esa dirección va a «/»
  redirects: { "/es": "/" },
  vite: { plugins: [tailwindcss()] },
});
