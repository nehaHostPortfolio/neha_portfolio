// Static build for GitHub Pages: `bun run build:pages` → dist-pages/
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

export default defineConfig({
  root: import.meta.dirname,
  // Relative paths, so the site works at username.github.io/<repo>/ and on a custom domain.
  base: "./",
  publicDir: path.join(root, "public"),
  envDir: root,
  plugins: [react(), tailwindcss()],
  define: { "import.meta.env.VITE_HASH_ROUTES": JSON.stringify("1") },
  resolve: { alias: { "@": path.join(root, "src") } },
  build: { outDir: path.join(root, "dist-pages"), emptyOutDir: true },
});
