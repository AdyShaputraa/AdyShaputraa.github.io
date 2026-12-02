import type { SiteCopy } from "@/content/types";
import { experiments } from "@/content/id/experiments";
import { github } from "@/content/id/github";

export const site = {
  metadata: {
    title: "Ady Shaputra | Fullstack Software Engineer",
    description:
      "Portofolio Ady Shaputra, fullstack software engineer yang membangun sistem enterprise: HR, ERP, dan manajemen aset perkeretaapian.",
  },
  nav: {
    mainLabel: "Navigasi utama",
    skipToContent: "Lewati ke konten utama",
    about: "Tentang",
    projects: "Proyek",
    contact: "Kontak",
    theme: "Tema",
    language: "Bahasa",
    cv: "CV",
    cvTitle: "Unduh CV (PDF, Bahasa Indonesia)",
    themeToLight: "Aktifkan tema terang",
    themeToDark: "Aktifkan tema gelap",
    switchLanguage: "Ganti bahasa",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    menuTitle: "Menu",
  },
  intro: {
    skipHint: "Klik, Esc, atau tombol apa pun untuk lewati",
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
    },
    sections: {
      projects: {
        title: "Proyek pilihan",
        body: "Dua proyek yang paling menggambarkan cara saya bekerja, ditambah tiga sistem internal yang menjadi fondasinya.",
        featuredLabel: "Proyek utama",
        gridLabel: "Proyek lain",
        featuresLabel: "Fokus",
        stackLabel: "Stack",
        viewProject: "Lihat detail",
        scrollHint: "Geser untuk melihat",
        scrollPrev: "Geser ke kiri",
        scrollNext: "Geser ke kanan",
      },
      experiments,
      github,
      contact: {
        title: "Hubungi saya",
        body: "Ada peran, proyek, atau pertanyaan teknis? Kirim email, atau sapa lewat GitHub dan LinkedIn.",
        prompt: "contact --email",
        emailAction: "Kirim email",
        copyAction: "Salin email",
        copied: "Tersalin",
        copyFailed: "Gagal menyalin. Salin manual dari alamat di atas.",
        cvAction: "Download CV",
        linksLabel: "Atau sapa lewat",
        externalHint: "membuka tab baru",
        noscriptHint: "JavaScript nonaktif. Alamat di atas bisa disalin manual.",
        noscriptAction: "Buka aplikasi email",
      },
    },
    terminal: {
      user: "ady@portfolio: ~",
      prompt: "ady@portfolio:~$",
      label: "Terminal interaktif",
      outputLabel: "Output terminal",
      inputLabel: "Perintah terminal",
      placeholder: "Ketik perintah, lalu Enter",
      chipsLabel: "Perintah cepat",
      noscriptHint:
        "JavaScript nonaktif. Terminal interaktif tidak berjalan. Semua informasi ada di section Tentang, Proyek, dan Kontak.",
      identity: {
        name: "Ady Shaputra",
        role: "Fullstack Software Engineer",
        note: "Sistem enterprise: HR, ERP, dan manajemen aset perkeretaapian.",
      },
      helpIntro: "Perintah yang tersedia:",
      helpItems: [
        {
          command: "help",
          description: "Tampilkan daftar perintah ini.",
        },
        {
          command: "whoami",
          description: "Nama, peran, dan fokus.",
        },
        {
          command: "projects",
          description: "Daftar proyek dengan tautan detail.",
        },
        {
          command: "contact",
          description: "Email dan tautan kontak.",
        },
        {
          command: "cv",
          description: "Unduh CV (PDF, Bahasa Indonesia).",
        },
        {
          command: "theme [dark|light]",
          description: "Ganti tema. Tanpa argumen, berganti antara terang dan gelap.",
        },
        {
          command: "lang [id|en]",
          description: "Ganti bahasa. Tanpa argumen, berganti antara Indonesia dan English.",
        },
        {
          command: "clear",
          description: "Bersihkan output.",
        },
      ],
      unknown: "Perintah tidak dikenal: {command}. Ketik help.",
      projectsIntro: "Proyek di portofolio ini:",
      projectsHint: "Buka detail untuk ringkasan, peran, dan tech stack.",
      contactIntro: "Kirim email ke:",
      contactHint: "Section Kontak di bawah juga memuat tautan GitHub dan LinkedIn.",
      contactLink: "Buka section Kontak",
      cvMessage: "Mengunduh CV (PDF, Bahasa Indonesia).",
      cvAction: "Unduh CV",
      themeUsage: "Gunakan theme dark atau theme light.",
      themeApplied: "Tema diubah ke {theme}.",
      themeLabels: {
        light: "terang",
        dark: "gelap",
      },
      languageUsage: "Gunakan lang id atau lang en.",
      languageApplied: "Bahasa diubah ke {language}.",
      languageLabels: {
        id: "Indonesia",
        en: "English",
      },
      clearHint: "Output dibersihkan. Ketik help untuk mulai lagi.",
    },
  },
  footer: {
    log: "Tested on 1 laptop ✔ (laptop lain: tidak diketahui)",
    copyright: "© {year} Ady Shaputra",
  },
  project: {
    label: "// proyek",
    backToProjects: "Kembali ke proyek",
    yearLabel: "Tahun",
    roleLabel: "Role",
    overviewLabel: "Ringkasan",
    responsibilitiesLabel: "Tanggung jawab",
    featuresLabel: "Fitur utama",
    stackLabel: "Tech stack",
    visualLabel: "Visual",
    visualDescriptions: {
      "work-order-graph":
        "Alur work order dengan node aset dan laporan gangguan.",
      "component-tree":
        "Pohon komponen antarmuka CMMS dalam wireframe abstrak.",
      "module-grid":
        "Grid modul administrasi SDM dalam satu sistem.",
      "document-flow":
        "Alur dokumen dan persetujuan internal.",
      "module-tiles":
        "Ubin modul ERP yang saling terhubung.",
    },
    nextProjectLabel: "Proyek berikutnya",
    nextProjectCta: "Buka proyek",
  },
} satisfies SiteCopy;
