import { copyFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import posts from "./src/data/blog-posts.json";

// Only set for the preview site, which lives in a subfolder.
const previewPath = process.env.BASE_PATH;

const pages = [
  "about",
  "prices",
  "faq",
  "blog",
  "contact",
  "gallery",
  "services/weddings",
  "services/funerals",
  "services/mc",
  "services/celebrations",
  "services/naming-ceremonies",
  "services/naming-ceremonies/adult",
  "services/naming-ceremonies/child",
  ...posts.map(({ slug }) => `blog/${slug}`),
];

/** GitHub Pages only serves files that exist, so give each address its own copy. */
function staticPages(): Plugin {
  return {
    name: "static-pages",
    apply: "build",
    closeBundle() {
      for (const page of [...pages, "404"]) {
        const file = `dist/${page}.html`;
        mkdirSync(dirname(file), { recursive: true });
        copyFileSync("dist/index.html", file);
      }
    },
  };
}

/** Keeps the preview out of search results, so it can't compete with the live site. */
function hidePreviewFromSearch(): Plugin {
  return {
    name: "hide-preview-from-search",
    transformIndexHtml: () =>
      previewPath ? [{ tag: "meta", attrs: { name: "robots", content: "noindex" }, injectTo: "head" }] : [],
  };
}

export default defineConfig({
  base: previewPath ?? "/",
  plugins: [react(), staticPages(), hidePreviewFromSearch()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  server: { port: 4310, strictPort: true },
  preview: { port: 4310, strictPort: true },
});
