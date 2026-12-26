import { copyFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages the site lives in a folder: https://owner.github.io/repository-name/
// The deploy workflow sets BASE_PATH to "/repository-name/". On your computer it is "/".
const base = process.env.BASE_PATH || "/";

const githubPages = {
  name: "github-pages",
  enforce: "pre",
  // Image addresses in src/mocks start with /images/. Add the folder name before them.
  transform(code, id) {
    if (id.includes("/src/mocks/")) return code.replaceAll('"/images/', `"${base}images/`);
  },
  // GitHub Pages shows 404.html for addresses like /cart. A copy of index.html lets React open them.
  closeBundle() {
    copyFileSync("dist/index.html", "dist/404.html");
  },
};

export default defineConfig({ base, plugins: [githubPages, react()] });