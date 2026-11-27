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
    prompt: "ady@portfolio:~$ status",
    stageLabel: "tahap 0 · fondasi",
    eyebrow: "// sedang dibangun",
    headline: "Fondasi sudah jalan. Isi portofolio menyusul.",
    body: "Next.js static export, Tailwind CSS, dan deploy otomatis ke GitHub Pages sudah aktif. Bagian lengkap Hero, About, Showcase, dan Contact menyusul pada tahap berikutnya.",
    progressLink: "Pantau progres di GitHub",
    stage: "Tahap 0 dari 6",
    motto: "works on my machine",
    prototypeLabel: "Prototipe transisi",
    sections: {
      about: {
        title: "Tentang saya",
        body: "Bagian About sedang disiapkan. Bio singkat, kartu whoami, dan tech stack menyusul di Tahap 2.",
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
      status: "status",
      statusValue: "tahap 0 · fondasi",
      next: "next",
      nextValue: "hero, about, showcase, contact",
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
