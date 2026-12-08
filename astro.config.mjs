// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // TODO domain: ganti dengan domain final (mis. https://namadomain.com) sebelum dibagikan.
  // Dipakai untuk URL kanonik dan URL absolut gambar Open Graph (og:image).
  site: "https://example.com",
  // CSS kecil (±9 KB gzip) di-inline agar tidak memblokir render.
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
