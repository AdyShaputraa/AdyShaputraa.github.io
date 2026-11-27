import type { GithubCopy } from "@/content/types";

export const github = {
  label: "// github",
  title: "Repo publik",
  body: "Beberapa repo yang saya rawat terbuka untuk dibaca: portofolio ini, portal desa, sistem informasi geografis, dan utilitas unggah file. Daftar ini dikurasi, bukan semua repo.",
  viewAll: "Lihat semua repo di GitHub",
  loading: "Memuat repo publik",
  languageLabel: "Bahasa",
  updatedLabel: "Diperbarui",
  externalHint: "membuka tab baru",
  descriptions: {
    "AdyShaputraa.github.io":
      "Portofolio bilingual dengan Next.js static export dan dua tema.",
    "website-desa": "Portal desa digital untuk informasi dan layanan desa.",
    "ff-gis": "Flora Fauna Geological Information System.",
    "ci3-fileupload": "Unggah file dengan progress bar memakai CodeIgniter 3.",
  },
} satisfies GithubCopy;
