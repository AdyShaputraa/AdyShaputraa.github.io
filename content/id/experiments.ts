import type { ExperimentsCopy } from "@/content/types";

export const experiments = {
  label: "// eksperimen",
  title: "Eksperimen & proyek sampingan",
  body: "Tiga proyek di luar pekerjaan enterprise: tugas kuliah, sistem kantin kampus, dan platform data bencana. Kode dan dokumentasinya terbuka di GitHub.",
  repoAction: "Lihat repo",
  externalHint: "membuka tab baru",
  items: {
    "website-desa": {
      title: "Portal Desa Digital",
      kind: "Tugas kuliah",
      year: "2026",
      tagline: "Portal informasi dan layanan desa untuk warga.",
      summary:
        "Dashboard admin untuk mengelola pengguna, surat, pengaduan, dan berita desa. Dilengkapi autentikasi, tema terang dan gelap, serta data demo.",
      techStack: ["Laravel 13", "Blade", "Tailwind CSS", "Alpine.js", "MySQL"],
      imageAlt:
        "Dashboard admin Portal Desa Digital dengan kartu statistik, tabel surat, dan pengaduan.",
    },
    kantinkita: {
      title: "Kantin Kita",
      kind: "Proyek tim",
      year: "2026",
      tagline: "Pemesanan makanan kantin kampus dengan pembayaran Midtrans.",
      summary:
        "Pesanan online dan walk-in, verifikasi pembayaran tunai, Midtrans Snap, stok menu, antrean kasir dan dapur, serta laporan penjualan.",
      techStack: [
        "Laravel 13",
        "Blade",
        "Tailwind CSS",
        "Alpine.js",
        "Midtrans",
      ],
      imageAlt:
        "Halaman katalog Kantin Kita dengan daftar menu dan keranjang pesanan.",
    },
    "disastermap-indonesia": {
      title: "DisasterMap Indonesia",
      kind: "Open source",
      year: "2026",
      tagline: "Peta bencana Indonesia dengan data publik dan analisis spasial.",
      summary:
        "Peta MapLibre dengan cluster gempa, filter hazard, analitik BNPB, dan analisis radius. Data ditarik dari BMKG, USGS, GDACS, FIRMS, dan BNPB.",
      techStack: [
        "Next.js",
        "TypeScript",
        "MapLibre GL",
        "PostGIS",
        "Prisma",
        "Docker",
      ],
      imageAlt:
        "Peta nasional DisasterMap Indonesia dengan cluster gempa, filter hazard, dan inspector event.",
    },
  },
} satisfies ExperimentsCopy;
