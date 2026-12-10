// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Subdomain Vercel (nama proyek = nama repo). Ganti bila nanti memakai domain sendiri.
  // Dipakai untuk URL kanonik dan URL absolut gambar Open Graph (og:image).
  site: "https://web-porto-aulia.vercel.app",
  // CSS kecil (±9 KB gzip) di-inline agar tidak memblokir render.
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
