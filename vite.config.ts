import { defineConfig } from "vite";
import { resolve } from "node:path";

// Background-Script als einzelnes, minifiziertes IIFE-Bundle (keine Chunks/ESM).
export default defineConfig({
  publicDir: "public",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "firefox115",
    minify: true,
    sourcemap: false,
    lib: {
      entry: resolve(import.meta.dirname, "src/background.ts"),
      name: "background",
      formats: ["iife"],
      fileName: () => "background.js",
    },
  },
});
