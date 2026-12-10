# Portofolio Aulia Putri Kusumayani

Website portofolio satu halaman untuk Aulia Putri Kusumayani, lulusan S1 Ilmu Politik Universitas Hasanuddin yang kini menjadi Store Manager di Bossman Coffee Indonesia.

## Positioning

Profesional operasional & administrasi berbasis data, dengan latar riset kebijakan publik.
Cerita utama: naik dari Back Office Staff ke Store Manager dalam 18 bulan, sambil lulus dengan IPK 3.88.
Website ini menonjolkan **hasil kerja dan dampak**, bukan teknologi. Jangan menambahkan apa pun yang terasa seperti portofolio developer (badge tech stack, link GitHub, dsb.).

## Stack

- Astro + Tailwind CSS, TypeScript ringan.
- Situs statis, tanpa backend. Deploy ke Vercel atau Netlify dari GitHub.
- Jangan pakai framework UI berat (React, dsb.) kecuali benar-benar perlu. Interaksi kecil cukup dengan JS biasa di `<script>` Astro.
- Kelola dependensi seminimal mungkin.

## Konten

- **Semua teks ada di `src/data/profile.ts`.** Komponen tidak boleh berisi teks hardcoded selain label UI kecil.
- Jangan mengarang angka, nama, atau pencapaian yang tidak ada di `profile.ts`. Jika butuh data yang belum ada, tulis `TODO` dan tanyakan.
- Bahasa: Indonesia. Struktur data harus mudah dibuat dua bahasa nanti.

## Desain: "Editorial profesional"

- Palet (token Tailwind v4 di blok `@theme` pada `src/styles/global.css`):
  - `cream` #F6F1EA (latar utama)
  - `paper` #FFFDF9 (kartu)
  - `ink` #1E1E1E (teks utama)
  - `muted` #6B6560 (teks sekunder)
  - `line` #E3DCD2 (garis/pembatas)
  - `maroon` #7A1F2B (aksen tunggal: link, angka, tombol utama)
  - Khusus section gelap (Kontak): `night` #12100F (latar) dan `maroon-light` #D27C86 (aksen marun terang, kontras AA di atas `night`). Teks di section gelap berwarna `cream`.
- Tipografi: judul serif (mis. "Fraunces" atau "Playfair Display"), isi sans-serif (mis. "Inter"). Self-host font via `@fontsource`.
- Judul hero besar dan tegas; banyak ruang kosong; grid rapi.
- Foto tetap **berwarna** (bukan grayscale): saturasi diturunkan ±10–15% dan sedikit warmth (CSS `filter`, lihat `.hero-photo`).
- Mobile-first. Cek di lebar 375px, 768px, 1280px, dan 1920px, juga dengan `prefers-reduced-motion: reduce`.

### Layout global (aturan untuk semua section)

- Lebar fluid, max-width **1440px**, padding samping `clamp(1.25rem, 5vw, 5rem)` (variabel `--gutter`).
- Semua section memakai kelas `.page-container` untuk lebar ini. Jangan membuat container sempit sendiri; batasi lebar teks per elemen (mis. `max-w-xl`) bila perlu.
- Elemen full-bleed (seperti foto Hero) boleh keluar dari container.

### Hero

- Tinggi Hero `calc(100svh - tinggi nav)` (kelas `.hero-height`, variabel `--nav-height`) supaya nav + Hero pas satu layar. Berlaku di ≥768px; di mobile tinggi Hero mengikuti foto 70svh + teks di bawahnya.
- Foto `src/assets/images/aulia-hero.jpg` mengisi penuh separuh kanan layar, dari tepi atas sampai bawah Hero, tanpa bingkai, border, atau shadow.
- `object-fit: cover`, `object-position` ±55% 60% supaya wajah, toga, dan kebaya selalu terlihat. Di ≥1440px zoom ±115%.
- Gradasi dari kiri (cream → transparan, menyatu dengan dinding granit) dan gradasi tipis di bawah ke cream.
- Mobile (<768px): foto jadi latar bagian atas (±70svh) dengan gradasi ke cream, teks Hero di bawahnya.
- Nama sangat besar (serif, `clamp` ±3.25rem–9rem, line-height rapat). Kata terakhir ("Kusumayani") boleh sedikit menimpa tepi foto di atas gradasi, dengan kontras tetap AA.
- Label peran, tagline, posisi saat ini, dan tombol tetap di kolom kiri.

### Sentuhan editorial

- Tekstur grain sangat halus di seluruh latar (SVG kecil di-tile, `body::after`).
- Nomor section bergaya editorial, mis. "01 — Dampak", "02 — Tentang": pakai komponen `SectionLabel.astro`. Nomor mengikuti urutan `profile.ui.nav`.
- Garis aksen marun tipis sebagai pemisah atau dekorasi.
- Nav sticky berlatar cream solid; link section yang sedang terlihat diberi garis bawah marun.
- Jangan pakai glassmorphism (blur/transparan), emoji, atau ikon berlebihan.
- Menu mobile (<1024px) memakai `<details>` supaya tetap berfungsi tanpa JS; Escape menutup menu dan mengembalikan fokus ke tombol Menu.
- Fokus keyboard: outline marun; di section gelap memakai `maroon-light` (kontras ≥3:1).

### Foto

- File sumber di `src/assets/images/`, nama huruf kecil (`aulia-hero.jpg`, `about-graduation.jpg`, `education-cumlaude.jpg`, `contact-stage.jpg`).
- Sebelum masuk repo: perkecil ke sisi terpanjang **maks. 2400px**, JPEG kualitas ±85, dan buang metadata EXIF/GPS.
- Selalu tampilkan lewat `<Image>` Astro dengan `widths` + `sizes`; alt deskriptif disimpan di `profile.ts` bersama impor fotonya.
- Tentang: foto potret di samping teks (asimetris, sedikit offset vertikal, reveal clip-path); di mobile foto di atas teks.
- Pendidikan: `education-cumlaude.jpg` sebagai visual utama; IPK besar berwarna marun.
- Studi kasus: gambar di `src/assets/images/` (mis. `case-tracking.jpg`), diimpor di `profile.ts` dan diisi ke `caseStudies[n].image = { src, alt }`. Selama `image: null`, kartu menampilkan placeholder bergaya (`CaseImage.astro`: blok cream bergaris dengan inisial).
- Kontak: `contact-stage.jpg` sebagai latar full-bleed gelap dengan overlay gradasi gelap (`.contact-overlay`). Ini **satu-satunya section bertema gelap**. Di <1024px foto menjadi blok full-bleed di atas (memudar ke `night`) dan teks di bawahnya, supaya sosok di foto tidak tertutup teks.

### Animasi

- Fade/slide-up halus saat scroll (atribut `data-reveal`, IntersectionObserver), 400–600ms. Jeda bertahap lewat `--reveal-delay`.
- Reveal foto dengan tirai `clip-path` (atribut `data-reveal-clip` pada pembungkus foto), 600ms.
- Angka dampak menghitung naik saat pertama kali terlihat. Nilai akhir selalu ada di HTML, dan ada salinan `sr-only` untuk pembaca layar.
- Parallax **halus** pada foto Hero saja (foto bergeser ±12% dari jarak scroll).
- Garis timeline Karier "tergambar" mengikuti scroll (`--timeline-progress`, tidak menyusut lagi); penuh tanpa JS/reduced motion.
- Marquee soft skills (Keahlian) bergerak pelan, berhenti saat hover/fokus dan lewat tombol "Jeda animasi"; statis dan membungkus saat reduced motion.
- Semua animasi menghormati `prefers-reduced-motion` dan konten tetap terlihat tanpa JS. Aturan penyembunyian reveal hanya untuk `screen` (saat dicetak semua konten tampil).
- Tanpa parallax berat, kursor kustom, atau loader.

## Struktur halaman (urutan section)

1. **Hero**: nama, satu kalimat positioning, foto, tombol "Unduh CV" (`public/cv-aulia-putri-kusumayani.pdf`; tombol otomatis disembunyikan bila file tidak ada) dan "Hubungi saya".
2. **Angka dampak**: 4 angka dari `profile.highlights`.
3. **Tentang**: 3–4 kalimat.
4. **Pendidikan**: data dari `profile.education` (kampus, jurusan, masa studi, IPK, fokus kajian).
5. **Perjalanan karier**: timeline vertikal dari `profile.experience`. Garis marun di kiri (mobile) atau tengah (≥1024px: periode di kiri, isi di kanan). Label kecil "Kerja"/"Organisasi" dari `type`. Item dengan `promotion` (Back Office Staff → Store Manager, 18 bulan) diberi titik marun penuh dan badge promosi.
6. **Studi kasus**: kartu dari `profile.caseStudies` (`CaseStudyCard.astro`); yang `featured: true` tampil sebagai kartu besar bergantian kiri-kanan (gambar | teks), sisanya grid kartu kecil. Format: tag → Konteks → Peran → Yang dilakukan → Hasil (disorot marun). Hover halus: gambar sedikit zoom, panah di "Hasil" bergeser.
7. **Keahlian**: 3 grup dari `profile.skillGroups` sebagai kolom, `tools` sebagai chip, `softSkills` sebagai marquee serif besar.
8. **Kontak**: judul besar "Mari bekerja sama.", tombol email (`mailto:`), LinkedIn, dan Unduh CV. Lalu footer kecil.

Navigasi atas sticky sederhana dengan anchor ke section; setiap id di `profile.ui.nav` harus punya section dengan id yang sama.

## Privasi

- **Nomor telepon tidak boleh muncul di mana pun**: tidak di halaman, tidak di `profile.ts` atau komponen, tidak sebagai link `tel:`/WhatsApp, dan **tidak di file CV**. Kontak hanya lewat email dan LinkedIn.
- CV di `public/` harus versi yang sudah **diredaksi sungguhan** (teks dihapus dari PDF, misalnya PyMuPDF `add_redact_annot` + `apply_redactions`; bukan ditimpa kotak putih). Verifikasi dengan mengekstrak teks PDF. Periksa juga metadata PDF.
- Cadangan file asli (yang masih memuat data pribadi) disimpan di `_private/`, yang di-ignore Git. Jangan pernah meng-commit isinya.
- Screenshot dari Bossman Coffee (spreadsheet, jadwal staf, PO/penawaran supplier) **harus diblur** pada angka, nama orang, dan nama supplier sebelum masuk `src/assets/images/`. Jangan pernah memasukkan versi asli.
- Metadata PDF CV (author, XMP) tidak boleh memuat nama/data orang lain selain Aulia.

## Kualitas

- Semua gambar punya `alt` yang bermakna; pakai `<Image>` Astro untuk optimasi.
- Kontras teks minimal WCAG AA.
- Meta tag lengkap dari `profile.seo`: title, description, Open Graph + Twitter card. Gambar OG statis `public/og-image.jpg` 1200×630 (foto hero + nama + peran, palet situs). Favicon: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`.
- `site` di `astro.config.mjs` = `https://web-porto-aulia.vercel.app` (Vercel, dari GitHub `shaffshalihin/web-porto-aulia`). Jika pindah ke domain sendiri, ganti `site` agar URL kanonik & `og:image` benar.
- Target Lighthouse ≥ 95 untuk Performance, Accessibility, SEO.

## Cara kerja

- Kerjakan **satu section per langkah**, lalu berhenti supaya bisa direview di `npm run dev`.
- Commit setelah setiap section selesai, dengan pesan yang jelas.
- Komponen di `src/components/`, satu file per section (mis. `Hero.astro`, `Highlights.astro`). Komponen bersama kecil (mis. `SectionLabel.astro`) boleh.
- Jalankan `npm run check` sampai 0 error sebelum commit.
