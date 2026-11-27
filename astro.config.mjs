// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://dariogym.es",
  output: "static",
  trailingSlash: "ignore",
  vite: { plugins: [tailwindcss()] },
});
