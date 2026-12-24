import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Public path of the site. "/" for Vercel and local dev (default).
// GitHub Pages sets BASE_PATH=/bubbl-website-rebuild/ (see scripts/build-pages.mjs).
const trimmed = (process.env.BASE_PATH || "/").replace(/^\/+|\/+$/g, "");
const base = trimmed ? `/${trimmed}/` : "/";

export default defineConfig({
  base,
  plugins: [react()],
});
