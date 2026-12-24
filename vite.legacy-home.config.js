import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Builds the old home page body (src/legacy-home) into public/legacy-home/home.js + home.css.
// Run with: npm run build:legacy-home
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  define: { "process.env.NODE_ENV": '"production"' },
  resolve: {
    alias: {
      "react-router-dom": fileURLToPath(
        new URL("./src/legacy-home/routerShim.jsx", import.meta.url),
      ),
    },
  },
  build: {
    outDir: "public/legacy-home",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: "src/legacy-home/mount.jsx",
      formats: ["es"],
      fileName: () => "home.js",
      cssFileName: "home",
    },
  },
});
