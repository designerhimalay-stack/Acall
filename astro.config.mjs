// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

// https://astro.build/config
export default defineConfig({
  site: "https://designerhimalay-stack.github.io",
  base: isGitHubPages ? "/Acall" : "/",
  vite: {
    plugins: [tailwindcss()],
  },
});
