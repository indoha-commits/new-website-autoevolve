import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Static marketing site. There is no SSR server and no platform-specific
// build target: `npm run build` produces plain files in `dist/`.
//
// `assetsDir` is deliberately not `assets`: the dashboard SPA already owns
// `/assets/*` on the same origin. Keeping the marketing bundle under
// `/site-assets/*` lets both apps live on one host without collisions.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "dist",
    assetsDir: "site-assets",
    sourcemap: false,
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": "http://127.0.0.1:8787",
      "/company": "http://127.0.0.1:8787",
    },
  },
  preview: {
    port: 4181,
    strictPort: true,
    proxy: {
      "/api": "http://127.0.0.1:8787",
      "/company": "http://127.0.0.1:8787",
    },
  },
});
