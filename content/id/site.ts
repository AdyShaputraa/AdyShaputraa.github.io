import type { SiteCopy } from "@/content/types";

export const site = {
  metadata: {
    title: "Ady Shaputra | Fullstack Software Engineer",
    description:
      "Portofolio Ady Shaputra, fullstack software engineer. Situs sedang dibangun bertahap.",
  },
  nav: {
    mainLabel: "Navigasi utama",
    about: "Tentang",
    projects: "Proyek",
    contact: "Kontak",
    theme: "Tema",
    language: "Bahasa",
    cvPending: "CV segera",
    cvPendingTitle: "File CV belum tersedia",
    themeToLight: "Aktifkan tema terang",
    themeToDark: "Aktifkan tema gelap",
    switchLanguage: "Ganti bahasa",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    menuTitle: "Menu",
  },
  home: {
    hero: {
      headline:
        "Spesialis menulis kode yang jalan di laptop saya, tapi ngambek di laptop orang lain.",
      subheadline:
        "Fullstack Software Engineer · {n}+ tahun membangun sistem enterprise: HR, ERP, hingga manajemen aset perkeretaapian.",
      ctaProjects: "Lihat proyek",
      ctaCv: "Download CV",
      cvNote: "File CV segera hadir.",
    },
    stage: "Tahap 2 dari 6",
    motto: "works on my machine",
    prototypeLabel: "Prototipe transisi",
    sections: {
      about: {
        title: "Tentang saya",
        body: "Bagian About sedang disiapkan. Bio singkat, kartu whoami, dan tech stack menyusul.",
      },
      projects: {
        title: "Proyek pilihan",
        body: "Showcase proyek sedang disiapkan. Kartu di bawah membuka detail proyek untuk menguji transisi halaman.",
      },
      contact: {
        title: "Hubungi saya",
        body: "Bagian Contact lengkap sedang disiapkan. Sementara, hubungi lewat GitHub atau LinkedIn.",
      },
    },
    terminal: {
      user: "ady@portfolio: ~",
      whoami: "whoami",
      identity: "ady",
      status: "stack",
      statusValue: "php · typescript · react · next",
      next: "next",
      nextValue: "about, projects, contact",
    },
  },
  project: {
    label: "// proyek",
    backHome: "Kembali ke beranda",
    draftNotice:
      "Halaman detail proyek sedang disiapkan. Ringkasan lengkap menyusul pada Tahap 3.",
    yearLabel: "Tahun",
    roleLabel: "Role",
  },
} satisfies SiteCopy;
