# Portofolio Aulia Putri Kusumayani

Situs portofolio satu halaman (Astro + Tailwind CSS), statis, tanpa backend.

## Menjalankan

Butuh Node.js (lihat `engines` di `package.json`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # cek tipe & template (harus 0 error)
npm run build    # hasil di dist/
npm run preview  # pratinjau hasil build
```

## Mengganti konten

Semua teks ada di **`src/data/profile.ts`**. Komponen di `src/components/` hanya membaca data dari sana.

| Bagian | Kunci di `profile.ts` |
| --- | --- |
| Hero | `name`, `role`, `tagline`, `photo`, `photoAlt` |
| 01 Dampak | `highlights` (4 angka) |
| 02 Tentang | `about`, `aboutPhoto` |
| 03 Pendidikan | `education` |
| 04 Karier | `careerIntro`, `experience` (`type: "kerja"` / `"organisasi"`; `promotion` memberi penanda promosi) |
| 05 Studi Kasus | `caseStudiesIntro`, `caseStudies` (`featured: true` = kartu besar) |
| 06 Keahlian | `skillsIntro`, `skillGroups`, `tools`, `softSkills` |
| 07 Kontak | `contact` (email & LinkedIn saja) |
| Meta tag / pratinjau tautan | `seo` |
| Label tombol & navigasi | `ui` |

Urutan dan nomor section ("01 — Dampak", dst.) mengikuti `ui.nav`.

## Mengganti placeholder studi kasus

Selama `image: null`, kartu studi kasus menampilkan placeholder bergaya (blok cream dengan inisial).

1. **Blur dulu** angka, nama orang, dan nama supplier pada screenshot Bossman Coffee. Jangan pernah memasukkan versi asli.
2. Perkecil ke sisi terpanjang maks. 2400px (JPEG ±85, tanpa EXIF), lalu simpan di `src/assets/images/`, mis. `case-tracking.jpg`.
3. Di `src/data/profile.ts`, impor file itu di bagian atas lalu isi field `image` studi kasus terkait:

   ```ts
   import caseTracking from "../assets/images/case-tracking.jpg";
   // ...
   image: { src: caseTracking, alt: "Spreadsheet pelacakan transaksi harian (angka diblur)" },
   ```

Gambar otomatis dioptimasi oleh `<Image>` Astro dan mendapat efek zoom halus saat kartu di-hover.

Kotak gambar kartu berbentuk lanskap (4:3 di mobile). Untuk gambar potret seperti poster, tambahkan `position` (nilai CSS `object-position`, mis. `position: "50% 18%"`) supaya bagian penting tidak terpotong.

## File statis di `public/`

- `cv-aulia-putri-kusumayani.pdf`: CV publik yang sudah diredaksi (tanpa nomor telepon). Jika file ini dihapus, tombol "Unduh CV" otomatis disembunyikan.
- `og-image.jpg` (1200×630): gambar pratinjau tautan untuk LinkedIn dan aplikasi chat.
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`.

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Di [vercel.com](https://vercel.com), pilih **Add New → Project**, lalu impor repo tersebut.
3. Vercel mengenali Astro otomatis: build command `npm run build`, output `dist`. Klik **Deploy**.
4. `site` di `astro.config.mjs` diisi `https://web-porto-aulia.vercel.app`. Jika Vercel memberi alamat lain (nama proyek sudah dipakai) atau nanti memakai domain sendiri, ganti `site`, lalu commit & push. Ini diperlukan agar URL kanonik dan gambar pratinjau tautan (`og:image`) memakai alamat yang benar.
5. Cek pratinjau tautan dengan [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

Setiap push ke branch utama akan otomatis di-deploy ulang.

Panduan desain & aturan konten lengkap ada di `CLAUDE.md`.
