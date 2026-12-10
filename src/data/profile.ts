// Semua konten website portofolio Aulia Putri Kusumayani.
// Sumber: PDF portofolio (Canva, Sep 2026). Simpan di src/data/profile.ts.
// Baris bertanda TODO perlu dilengkapi atau dikonfirmasi oleh Aulia.

import heroPhoto from "../assets/images/aulia-hero.jpg";
import aboutPhoto from "../assets/images/about-graduation.jpg";
import educationPhoto from "../assets/images/education-cumlaude.jpg";
import contactPhoto from "../assets/images/contact-stage.jpg";
import caseTrackingImage from "../assets/images/case-tracking.jpg";
import caseTeamImage from "../assets/images/case-team.jpg";
import caseProcurementImage from "../assets/images/case-procurement.jpg";
import caseKaderisasiImage from "../assets/images/case-kaderisasi.jpg";
import casePoliteiaImage from "../assets/images/case-politeia.jpg";
import type { ImageMetadata } from "astro";

/**
 * Gambar studi kasus. Selama masih `null`, kartu menampilkan placeholder bergaya.
 * Cara mengganti: simpan file (sudah diblur bila screenshot Bossman Coffee) di
 * src/assets/images/, impor di atas, lalu isi `image: { src: namaImpor, alt: "..." }`.
 */
// position: object-position opsional bila gambar tidak seproporsi kotak kartu (mis. poster potret).
type CaseStudyImage = { src: ImageMetadata; alt: string; position?: string } | null;

export const profile = {
  name: "Aulia Putri Kusumayani",
  role: "Operasional & Administrasi · Riset Kebijakan Publik",
  tagline:
    "Profesional operasional dan administrasi berbasis data, dengan latar riset kebijakan publik.",
  location: "Makassar, Indonesia", // TODO: konfirmasi
  // Diimpor dari src/assets agar dioptimasi oleh <Image> Astro.
  photo: heroPhoto,
  photoAlt:
    "Foto profil Aulia Putri Kusumayani mengenakan kebaya merah muda, hijab, dan topi toga, berdiri di depan dinding granit",
  // CV publik sudah diredaksi: tidak memuat nomor telepon (lihat CLAUDE.md › Privasi).
  cvUrl: "/cv-aulia-putri-kusumayani.pdf",

  // Meta tag & gambar pratinjau tautan (public/og-image.jpg, 1200×630).
  seo: {
    title: "Aulia Putri Kusumayani — Operasional, Administrasi & Riset Kebijakan Publik",
    description:
      "Store Manager di Bossman Coffee Indonesia dan lulusan S1 Ilmu Politik Universitas Hasanuddin (IPK 3.88). Profesional operasional & administrasi berbasis data.",
    ogImage: "/og-image.jpg",
    ogImageAlt: "Aulia Putri Kusumayani, Operasional & Administrasi · Riset Kebijakan Publik",
  },

  aboutPhoto: {
    src: aboutPhoto,
    alt: "Aulia Putri Kusumayani mengenakan kebaya merah muda, hijab, dan kalung Universitas Hasanuddin, mengangkat topi toga di bawah langit cerah",
  },
  about: [
    "Lulusan Ilmu Politik Universitas Hasanuddin dengan keahlian dalam analisis kebijakan publik, riset, manajemen data, dan operasional administratif.",
    "Memulai karier sebagai Back Office Staff di Bossman Coffee Indonesia dan dipromosikan menjadi Store Manager dalam 18 bulan, kini memimpin operasional harian dan fungsi SDM toko.",
    "Dikenal adaptif, disiplin, dan berorientasi pada hasil, dengan kemampuan komunikasi, kepemimpinan, dan pemecahan masalah yang kuat.",
  ],

  highlights: [
    { value: "3.88", label: "IPK S1 Ilmu Politik, Universitas Hasanuddin" },
    { value: "18 bln", label: "Dari Back Office Staff menjadi Store Manager" },
    { value: "100%", label: "KPI tercapai sebagai Koordinator Acara Politeia Partita 2024" },
    { value: ">50%", label: "Retensi kader aktif HIMAPOL FISIP Unhas" },
  ],

  careerIntro: "Dari Back Office Staff ke Store Manager dalam 18 bulan, ditopang pengalaman organisasi sejak kuliah.",
  experience: [
    {
      org: "Bossman Coffee Indonesia",
      title: "Store Manager",
      period: "Jul 2026 – Sekarang",
      type: "kerja",
      // Penanda khusus di timeline Karier.
      promotion: "Naik dari Back Office Staff dalam 18 bulan",
      summary:
        "Mengelola operasional F&B harian dan fungsi SDM (rekrutmen, penjadwalan, penggajian, hubungan karyawan) untuk mendorong produktivitas tim.",
    },
    {
      org: "Bossman Coffee Indonesia",
      title: "Back Office Staff",
      period: "Jan 2025 – Jul 2026",
      type: "kerja",
      summary:
        "Mengelola transaksi harian, sistem POS, rekonsiliasi kas, dan pelaporan operasional berbasis Excel.",
    },
    {
      org: "Self Introduction Program 2025 HIMAPOL FISIP Unhas",
      title: "Steering Committee",
      period: "Nov – Des 2025",
      type: "organisasi",
      summary:
        "Memberikan arahan strategis kepada panitia pelaksana terkait operasional acara, alur program, dan pembagian tugas, serta mengidentifikasi dan menyelesaikan masalah operasional selama pelaksanaan melalui koordinasi langsung dengan ketua panitia dan divisi terkait.",
    },
    {
      org: "HIMAPOL FISIP Unhas",
      title: "Departemen Kaderisasi dan Minat Bakat",
      period: "Agu 2024 – Mar 2025",
      type: "organisasi",
      summary:
        "Merancang program pengembangan kader dan mencapai retensi kader aktif lebih dari 50%.",
    },
    {
      org: "Politeia Partita 2024",
      title: "Koordinator Acara",
      period: "Mar – Mei 2024",
      type: "organisasi",
      summary: "Menyusun kerangka program dan mencapai 100% KPI.",
    },
    {
      org: "UKM Debat Bahasa Indonesia FISIP Unhas",
      title: "Staf Departemen Kesekretariatan",
      period: "Nov 2022 – Des 2023",
      type: "organisasi",
      summary:
        "Meriset isu sosial-politik dan topik kebijakan publik untuk menyusun argumen berbasis bukti dan mendukung persiapan debat kompetitif, serta bekerja dalam tim merumuskan strategi debat, membagi tanggung jawab, dan mengevaluasi performa.",
    },
  ],

  caseStudiesIntro: "Hasil kerja dalam praktik: konteks, peran, langkah yang diambil, dan hasilnya.",
  caseStudies: [
    {
      slug: "sistem-pelacakan-operasional",
      featured: true,
      title: "Sistem Pelacakan Transaksi, Inventaris & Penjualan",
      org: "Bossman Coffee Indonesia",
      tags: ["Manajemen Data", "Excel / Google Sheets", "Operasional"],
      context:
        "Toko membutuhkan cara yang andal untuk memantau transaksi, stok, dan performa penjualan harian serta mencegah selisih kas.",
      role: "Back Office Staff, kemudian Store Manager",
      actions: [
        "Merancang sistem pelacakan harian berbasis Google Sheets/Excel untuk transaksi, inventaris, dan penjualan.",
        "Melakukan rekonsiliasi kas dan POS setiap akhir hari (tab Transactions).",
        "Menyederhanakan pelaporan stok dan penjualan (tab Stok/Penjualan).",
      ],
      result:
        "Pelaporan operasional harian lebih akurat sehingga keputusan bisa diambil lebih cepat dan tepat.",
      // TODO: tambahkan angka jika ada (mis. selisih kas turun X%, waktu laporan dari X jam ke Y menit)
      image: {
        src: caseTrackingImage,
        alt: "Kolase spreadsheet operasional toko: rekap penjualan harian per menu (tunai dan QRIS), stok gelas masuk dan keluar per hari, stok barang harian, serta daftar master barang. Angka, merek, dan catatan sengaja diburamkan.",
      } as CaseStudyImage,
    },
    {
      slug: "manajemen-tim-toko",
      featured: true,
      title: "Manajemen Tim & Performa Toko",
      org: "Bossman Coffee Indonesia",
      tags: ["Kepemimpinan", "SDM", "Operasional"],
      context:
        "Sebagai Store Manager, menjaga setiap shift terisi, tim tetap solid, dan standar layanan konsisten.",
      role: "Store Manager",
      actions: [
        "Menyusun jadwal kerja agar setiap shift terisi sesuai kebutuhan operasional.",
        "Mengawasi rekrutmen karyawan baru dan menjaga hubungan kerja yang sehat antar-tim.",
        "Memantau kualitas layanan, alur kerja harian, dan kepatuhan standar operasional.",
      ],
      result:
        "Produktivitas tim terdorong dan tingkat pergantian staf (turnover) berkurang.",
      // TODO: angka turnover / jumlah staf yang dipimpin, jika boleh dipublikasikan
      image: {
        src: caseTeamImage,
        alt: "Jadwal shift mingguan staf toko (pagi, malam, dan libur) untuk dua minggu, ditumpuk dengan rekap absensi bulanan per karyawan. Nama staf dan jam absensi sengaja diburamkan.",
      } as CaseStudyImage,
    },
    {
      slug: "politeia-partita-2024",
      featured: true,
      title: "Politeia Partita 2024",
      org: "HIMAPOL FISIP Unhas",
      tags: ["Event Planning", "Koordinasi", "Kepemimpinan"],
      context:
        "Program tahunan himpunan yang perlu menyatukan berbagai komponen organisasi dan minat mahasiswa.",
      role: "Koordinator Acara",
      actions: [
        "Mengonsep dan menyusun kerangka utama program.",
        "Mengintegrasikan berbagai komponen organisasi dan minat mahasiswa menjadi program yang inovatif.",
      ],
      result:
        "100% KPI tercapai dan eksposur organisasi meluas lewat liputan media multiplatform.",
      image: {
        src: casePoliteiaImage,
        alt: "Poster Politeia Partita 2024 bertema “Melodi Kekuasaan” dari HIMAPOL Unhas: Kamis, 2 Mei 2024 di Baruga AP. Pettarani, menampilkan Aru, Tari Pepe’-Pepe’, Legitimasi’s Choir, drama musikal, special perform, dan band.",
        position: "50% 18%",
      } as CaseStudyImage,
    },
    {
      slug: "procurement-purchase-order",
      featured: false,
      title: "Procurement & Purchase Order",
      monogram: "PO", // inisial placeholder (otomatis "PP", sama dengan Politeia Partita)
      org: "Bossman Coffee Indonesia",
      tags: ["Pengadaan", "Negosiasi Vendor"],
      context:
        "Ketersediaan biji kopi dan bahan baku harus terjaga tanpa mengganggu penjualan.",
      role: "Pelaksana pengadaan",
      actions: [
        "Mengelola pemesanan biji kopi dan bahan baku ke supplier.",
        "Memastikan akurasi jumlah, spesifikasi, harga satuan, dan jadwal pembayaran.",
      ],
      result: "Stok tetap terjaga dan rantai pasok berjalan lancar.",
      image: {
        src: caseProcurementImage,
        alt: "Tumpukan dokumen pengadaan dari beberapa supplier: sales order, invoice, quotation, faktur, dan nota pembelian bahan baku serta perlengkapan toko. Nama supplier, harga, kontak, dan nomor rekening sengaja diburamkan.",
      } as CaseStudyImage,
    },
    {
      slug: "kaderisasi-himapol",
      featured: false,
      title: "Program Kaderisasi & Minat Bakat",
      org: "HIMAPOL FISIP Unhas",
      tags: ["Pengembangan SDM", "Mentoring"],
      context:
        "Himpunan perlu memperkuat kapasitas kepemimpinan dan menjaga kader tetap aktif.",
      role: "Anggota Departemen Kaderisasi dan Minat Bakat",
      actions: [
        "Merancang dan menjalankan program pengembangan kader.",
        "Mengoordinasikan mentoring, coaching, dan evaluasi.",
        "Mengembangkan strategi rekrutmen dan retensi.",
      ],
      result: "Retensi kader aktif mencapai lebih dari 50%.",
      image: {
        src: caseKaderisasiImage,
        alt: "Poster daftar anggota HIMAPOL FISIP Unhas bernuansa marun, dengan potret Aulia Putri Kusumayani berseragam himpunan diperbesar di sampingnya. Wajah dan nama anggota lain sengaja diburamkan.",
      } as CaseStudyImage,
    },
    // TODO: jika menargetkan bidang riset/kebijakan, tambahkan studi kasus
    // ringkasan skripsi atau policy brief di sini.
  ],

  skillsIntro: "Operasional, riset, dan pengadaan, dengan alat kerja sehari-hari.",
  skillGroups: [
    {
      name: "Operasional & SDM",
      items: [
        "HR Management",
        "Inventory Management",
        "Event Planning & Coordination",
        "Strategic Planning",
      ],
    },
    {
      name: "Riset & Data",
      items: [
        "Public Policy Research",
        "Data Analysis & Management",
        "Report & Academic Writing",
      ],
    },
    {
      name: "Pengadaan & Negosiasi",
      items: [
        "Purchase Order (PO)",
        "Business Negotiation",
        "Vendor Negotiation",
        "Price Analysis",
      ],
    },
  ],
  tools: ["Microsoft Office Suite", "Google Workspace", "POS System", "Canva"],
  softSkills: [
    "Problem Solving",
    "Team Leadership",
    "Attention to Detail",
    "Adaptability",
    "Negotiation",
    "Effective Communication",
    "Stakeholder Engagement",
  ],

  education: {
    school: "Universitas Hasanuddin",
    degree: "S1 Ilmu Politik",
    period: "Agu 2022 – Mar 2026",
    gpa: "3.88 / 4.00",
    focus: [
      "Analisis kebijakan publik",
      "Komunikasi politik",
      "Strategi politik",
      "Manajemen konflik",
    ],
    photo: {
      src: educationPhoto,
      alt: "Selempang marun bersulam emas bertuliskan Aulia Putri Kusumayani, S.I.Pol, Cumlaude, Hasanuddin University, Faculty of Social and Political Science, Class of 2026, di samping topi toga dan medali alumni Universitas Hasanuddin",
    },
  },

  // Kontak hanya lewat email dan LinkedIn. Jangan menambahkan nomor telepon/WhatsApp.
  contact: {
    heading: "Mari bekerja sama.",
    email: "auliaputri0203@gmail.com",
    linkedin: "https://www.linkedin.com/in/auliaputrikusumayani/",
    instagram: "", // TODO: pilih satu handle (PDF memuat @auliaputrikusumayani dan @auliaputriiii._)
    photo: {
      src: contactPhoto,
      alt: "Aulia Putri Kusumayani mengenakan toga, berdiri sendirian di antara deretan kursi auditorium yang gelap, diterangi satu sorot lampu",
    },
  },

  // Label UI kecil (navigasi, tombol). Dipisah agar mudah diterjemahkan nanti.
  ui: {
    nav: [
      { id: "dampak", label: "Dampak" },
      { id: "tentang", label: "Tentang" },
      { id: "pendidikan", label: "Pendidikan" },
      { id: "karier", label: "Karier" },
      { id: "studi-kasus", label: "Studi Kasus" },
      { id: "keahlian", label: "Keahlian" },
      { id: "kontak", label: "Kontak" },
    ],
    navLabel: "Navigasi utama",
    menu: "Menu",
    skipToContent: "Langsung ke konten",
    downloadCv: "Unduh CV",
    contactMe: "Hubungi saya",
    currentlyAt: "Saat ini",
    sendEmail: "Kirim email",
    linkedin: "LinkedIn",
    opensNewTab: "(membuka tab baru)",
    education: {
      degree: "Program studi",
      period: "Masa studi",
      gpa: "IPK",
      focus: "Fokus kajian",
    },
    career: {
      work: "Kerja",
      organization: "Organisasi",
      promotion: "Promosi",
    },
    caseStudy: {
      context: "Konteks",
      role: "Peran",
      actions: "Yang dilakukan",
      result: "Hasil",
      more: "Studi kasus lainnya",
    },
    skills: {
      tools: "Tools",
      softSkills: "Soft skills",
      pause: "Jeda animasi",
      play: "Putar animasi",
    },
    footer: {
      backToTop: "Kembali ke atas",
    },
  },
} as const;

export type Profile = typeof profile;
