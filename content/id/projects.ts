import type { ProjectsCopy } from "@/content/types";

export const projects = {
  "cmms-railway": {
    title: "CMMS Railway Maintenance",
    year: "2021–2024",
    role: "Fullstack Developer",
    featured: true,
    order: 1,
    tagline: "Manajemen aset dan pemeliharaan prasarana perkeretaapian.",
    overview: [
      "Aplikasi internal untuk mendukung tim yang bekerja pada LRT Palembang, MRT Jakarta, Balai Perawatan Kereta Api Madiun, dan SkyTrain APMS. Sistem ini mengelola aset dan kegiatan pemeliharaan prasarana perkeretaapian, dari jadwal perawatan sampai laporan gangguan.",
      "Saya mengerjakan sisi fullstack: struktur data aset, alur work order, fitur preventive dan corrective maintenance, sampai tampilan operasional. Pada implementasi LRT Palembang, saya juga mendukung integrasi PLC.",
    ],
    roleSummary:
      "Fullstack Developer. Bertanggung jawab pada pengembangan aplikasi dan database, dari model data aset sampai antarmuka operasional.",
    responsibilities: [
      "Mengembangkan aplikasi manajemen aset dan pemeliharaan untuk empat lokasi klien.",
      "Membangun alur preventive maintenance, corrective maintenance, work order, failure report, dan corrective action.",
      "Mengerjakan sisi fullstack: database, backend, dan frontend.",
      "Mendukung integrasi PLC pada proyek LRT Palembang.",
      "Terlibat dalam SIT, menindaklanjuti temuan UAT, dan memelihara source code dengan Git.",
    ],
    features: [
      {
        title: "Work order",
        body: "Pencatatan dan pengelolaan work order pemeliharaan.",
      },
      {
        title: "Preventive & corrective maintenance",
        body: "Jadwal perawatan berkala dan penanganan perbaikan dalam satu sistem.",
      },
      {
        title: "Aset & failure report",
        body: "Data aset, laporan gangguan, dan corrective action yang saling terhubung.",
      },
    ],
    techStack: [
      "PHP",
      "CodeIgniter 3",
      "MySQL",
      "JavaScript",
      "Bootstrap",
      "Integrasi PLC",
    ],
    visual: "work-order-graph",
    nextProject: "cmms-lrt-jakarta",
  },
  "cmms-lrt-jakarta": {
    title: "CMMS LRT Jakarta",
    year: "2025–2026",
    role: "Frontend Developer",
    featured: true,
    order: 2,
    tagline: "Antarmuka CMMS berbasis Next.js untuk pemeliharaan aset LRT Jakarta.",
    overview: [
      "Aplikasi internal untuk mendukung tim yang bekerja pada LRT Jakarta. Antarmuka CMMS ini dibangun dengan Next.js dan TypeScript, mengacu pada kapabilitas Enterprise Asset Management (EAM) IBM Maximo.",
      "Fokus saya di sisi frontend: menyusun komponen antarmuka, menghubungkan tampilan dengan RESTful API, dan mengelola pengambilan serta sinkronisasi data lewat TanStack Query. Tampilan memakai Tailwind CSS agar konsisten dan mudah dirawat.",
    ],
    roleSummary:
      "Frontend Developer. Membangun antarmuka CMMS dan integrasi data API dengan Next.js, TypeScript, TanStack Query, dan Tailwind CSS.",
    responsibilities: [
      "Mengembangkan antarmuka aplikasi CMMS berbasis Next.js dan TypeScript.",
      "Mengimplementasikan integrasi frontend dengan backend melalui RESTful API.",
      "Mengelola pengambilan dan sinkronisasi data API menggunakan TanStack Query.",
      "Mengembangkan komponen antarmuka dan tampilan aplikasi menggunakan Tailwind CSS.",
      "Mengacu pada kapabilitas Enterprise Asset Management (EAM) IBM Maximo sebagai arah produk.",
    ],
    features: [
      {
        title: "EAM-inspired interface",
        body: "Antarmuka CMMS yang mengacu pada kapabilitas Enterprise Asset Management IBM Maximo.",
      },
      {
        title: "RESTful API integration",
        body: "Frontend mengambil dan mengirim data melalui RESTful API.",
      },
      {
        title: "Synced data",
        body: "Pengambilan dan sinkronisasi data dengan TanStack Query.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "RESTful API",
      "TanStack Query",
      "Tailwind CSS",
    ],
    visual: "component-tree",
    nextProject: "hcis",
  },
  hcis: {
    title: "Human Capital Information System",
    year: "2019–sekarang",
    role: "Fullstack Developer",
    featured: false,
    order: 3,
    tagline: "Sistem HR internal untuk data karyawan dan administrasi.",
    overview: [
      "Sistem internal untuk mendigitalkan pengelolaan data dan administrasi sumber daya manusia. Aplikasi ini menggantikan proses administrasi manual dengan data dan alur kerja dalam satu aplikasi.",
      "Saya terlibat dari analisis kebutuhan sampai pengembangan full-stack, dengan fokus pada modul karyawan, penggajian, tunjangan, lembur, kehadiran, cuti, penilaian, dan pemindahan karyawan.",
    ],
    roleSummary:
      "Fullstack Developer. Terlibat dalam analisis kebutuhan dan pengembangan aplikasi full-stack untuk modul administrasi SDM.",
    responsibilities: [
      "Mengembangkan sistem internal untuk digitalisasi data dan administrasi SDM.",
      "Terlibat dalam analisis kebutuhan dan pengembangan aplikasi full-stack.",
      "Mengembangkan modul karyawan, penggajian, tunjangan, lembur, kehadiran, cuti, penilaian, dan pemindahan karyawan.",
      "Membangun aplikasi dengan PHP, CodeIgniter 3, MySQL, JavaScript, dan Bootstrap.",
    ],
    features: [
      {
        title: "Employee data",
        body: "Data karyawan sebagai pusat informasi administrasi SDM.",
      },
      {
        title: "Payroll & attendance",
        body: "Penggajian, tunjangan, lembur, dan kehadiran dalam satu sistem.",
      },
      {
        title: "Leave & appraisal",
        body: "Cuti, penilaian, dan pemindahan karyawan dalam alur yang sama.",
      },
    ],
    techStack: ["PHP", "CodeIgniter 3", "MySQL", "JavaScript", "Bootstrap"],
    visual: "module-grid",
    nextProject: "e-document",
  },
  "e-document": {
    title: "E-Document Management System",
    year: "2020",
    role: "Fullstack Developer",
    featured: false,
    order: 4,
    tagline: "Alur dokumen dan persetujuan internal dalam satu aplikasi.",
    overview: [
      "Aplikasi pengelolaan dokumen digital untuk kebutuhan administrasi dan proses persetujuan internal. Dokumen seperti surat, kontrak, dan notulen dikelola dalam satu alur.",
      "Saya mengembangkan fitur dokumen masuk dan keluar, disposisi, surat perjanjian, Minutes of Meeting, review order, review kontrak, addendum kontrak, bank garansi, dan mitigasi risiko.",
    ],
    roleSummary:
      "Fullstack Developer. Mengembangkan fitur dokumen dan alur persetujuan dari database sampai antarmuka.",
    responsibilities: [
      "Mengembangkan aplikasi pengelolaan dokumen digital untuk administrasi dan persetujuan internal.",
      "Membangun fitur surat masuk, surat keluar, dan disposisi.",
      "Mengembangkan surat perjanjian, Minutes of Meeting, review order, dan review kontrak.",
      "Menangani addendum kontrak, bank garansi, dan mitigasi risiko.",
      "Membangun aplikasi dengan PHP, CodeIgniter 3, MySQL, JavaScript, dan Bootstrap.",
    ],
    features: [
      {
        title: "Letters & disposition",
        body: "Surat masuk, surat keluar, dan disposisi dalam satu alur.",
      },
      {
        title: "Contract review",
        body: "Review order, review kontrak, addendum, dan bank garansi.",
      },
      {
        title: "Meeting & risk",
        body: "Minutes of Meeting dan mitigasi risiko.",
      },
    ],
    techStack: ["PHP", "CodeIgniter 3", "MySQL", "JavaScript", "Bootstrap"],
    visual: "document-flow",
    nextProject: "dynamics-365-bc",
  },
  "dynamics-365-bc": {
    title: "Dynamics 365 Business Central Implementation",
    year: "2020–2021",
    role: "IT Liaison",
    featured: false,
    order: 5,
    tagline: "Implementasi ERP Business Central untuk proses bisnis internal.",
    overview: [
      "Implementasi sistem ERP untuk mendukung proses bisnis perusahaan. Saya terlibat sebagai IT Liaison dalam lingkup implementasi modul dan pertukaran data.",
      "Lingkup pekerjaan mencakup Financial Management, Purchase, Projects, dan Warehouse Management, serta kebutuhan pertukaran data melalui OData.",
    ],
    roleSummary:
      "IT Liaison. Terlibat dalam implementasi ERP dan mendukung kebutuhan modul serta pertukaran data.",
    responsibilities: [
      "Terlibat dalam implementasi sistem ERP untuk mendukung proses bisnis perusahaan.",
      "Mendukung implementasi modul Financial Management, Purchase, Projects, dan Warehouse Management.",
      "Mendukung kebutuhan pertukaran data melalui OData.",
      "Menggunakan C/AL dan Microsoft SQL Server dalam lingkup implementasi.",
    ],
    features: [
      {
        title: "Financial Management",
        body: "Modul keuangan dalam lingkup implementasi ERP.",
      },
      {
        title: "Purchase & Projects",
        body: "Modul pembelian dan proyek untuk proses bisnis.",
      },
      {
        title: "Warehouse & OData",
        body: "Warehouse Management dan pertukaran data melalui OData.",
      },
    ],
    techStack: ["C/AL", "Microsoft SQL Server", "OData"],
    visual: "module-tiles",
    nextProject: "cmms-railway",
  },
} satisfies ProjectsCopy;
