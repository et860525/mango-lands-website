// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://mangolands.com",
  markdown: {
    shikiConfig: {
      theme: "dracula",
    },
  },
  vite: {
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
});
