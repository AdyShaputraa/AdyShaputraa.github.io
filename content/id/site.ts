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
  about: {
    title: "Tentang saya",
    bio: "Saya fullstack software engineer yang membangun sistem internal untuk kebutuhan operasional: HR, ERP, manajemen aset perkeretaapian, dan pengelolaan dokumen. Saya bekerja di sisi PHP/CodeIgniter dan JavaScript/TypeScript dengan React/Next.js, menyambungkan API, database relasional, dan Microsoft Dynamics 365 Business Central. Saya terbiasa bekerja dari analisis kebutuhan dan implementasi sampai SIT/UAT serta pendampingan pengguna.",
    statsTitle: "Sekilas",
    whoami: {
      title: "whoami",
      user: "ady@portfolio: ~",
      lines: [
        { command: "whoami", value: "ady" },
        { command: "focus", value: "sistem enterprise, tool internal" },
        { command: "stack", value: "php · typescript · react" },
        { command: "learning", value: "node · docker · ci/cd" },
      ],
    },
    stats: {
      years: {
        label: "tahun pengalaman",
        caption: "Sejak Desember 2018",
      },
      projects: {
        label: "proyek enterprise",
        items: [
          "HCIS",
          "E-Document",
          "Business Central",
          "CMMS Railway",
          "CMMS LRT Jakarta",
        ],
      },
      cmms: {
        label: "instalasi CMMS",
        items: [
          "LRT Palembang",
          "MRT Jakarta",
          "Balai Perawatan Kereta Api Madiun",
          "SkyTrain APMS",
          "LRT Jakarta",
        ],
      },
    },
    stack: {
      professionalTitle: "Professional",
      groups: [
        {
          label: "Bahasa & framework",
          items: [
            "PHP",
            "CodeIgniter 3",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Bootstrap",
            "Tailwind CSS",
          ],
        },
        {
          label: "Data & API",
          items: [
            "RESTful API",
            "TanStack Query",
            "OData",
            "MySQL",
            "Microsoft SQL Server",
          ],
        },
        {
          label: "Enterprise",
          items: ["Dynamics 365 Business Central", "C/AL"],
        },
        {
          label: "Operasional & pengujian",
          items: ["Nginx", "PHP-FPM", "Git", "SIT", "UAT"],
        },
      ],
      levelingTitle: "Currently leveling up",
      levelingNote:
        "Dipelajari dan dipakai untuk eksperimen, belum pengalaman produksi.",
      levelingGroups: [
        {
          label: "Backend",
          items: ["Node.js", "Express.js", "Drizzle ORM"],
        },
        {
          label: "Data & infrastruktur",
          items: ["MinIO", "Redis", "Valkey"],
        },
        {
          label: "Messaging & job",
          items: ["MQTT", "BullMQ"],
        },
        {
          label: "Kualitas & delivery",
          items: ["Jest", "SonarQube", "Docker", "PM2", "CI/CD"],
        },
      ],
    },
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
