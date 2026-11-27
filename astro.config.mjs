// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://dariogym.es",
  output: "static",
  trailingSlash: "ignore",
  // Catalán en «/», castellano en «/es/» e inglés en «/en/» (src/i18n/ui.ts)
  i18n: {
    defaultLocale: "ca",
    locales: ["ca", "es", "en"],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
