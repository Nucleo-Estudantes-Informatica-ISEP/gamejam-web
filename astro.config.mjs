// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Static output only: no server adapter.
  output: "static",
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Never inline scripts: the nginx Content-Security-Policy allows scripts
      // from the same origin only.
      assetsInlineLimit: 0,
    },
  },
});
