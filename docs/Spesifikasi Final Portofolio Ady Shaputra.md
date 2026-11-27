# Spesifikasi Final: Portofolio Ady Shaputra

Disusun untuk Ady Shaputra · 27 November 2026 · Status: planning final, belum ada implementasi

## 1. Ringkasan

Website portofolio personal Fullstack Software Engineer dengan karakter Creative & Experimental yang tetap Balanced (profesional dan unik). Benang merahnya adalah konsep **“works on my machine”**: intro boot terminal, headline jenaka, halaman 404 yang bercanda, dan footer bergaya log. Isi situs sengaja ringkas: **Hero, About me, Showcase project, dan Contact**.

| Item | Keputusan |
| --- | --- |
| Headline (ID) | Spesialis menulis kode yang jalan di laptop saya, tapi ngambek di laptop orang lain. |
| Headline (EN) | Specialist in writing code that runs on my laptop, but sulks on everyone else’s. |
| Subheadline (ID) | Fullstack Software Engineer · {N}+ tahun membangun sistem enterprise: HR, ERP, hingga manajemen aset perkeretaapian. |
| Subheadline (EN) | Fullstack Software Engineer · {N}+ years building enterprise systems: HR, ERP, and railway asset management. |

{N} dihitung otomatis dari Desember 2018 (saat ini 7, menjadi 8 pada Desember 2026), sehingga angka tidak perlu diubah manual.

## 2. Keputusan kunci

| Area | Keputusan |
| --- | --- |
| Stack | Next.js (App Router), React, TypeScript, Tailwind CSS, Motion (`motion/react`) |
| Hosting | GitHub Pages, repo publik `AdyShaputraa.github.io`, deploy lewat GitHub Actions |
| Bahasa | Indonesia (default, rute `/`) dan English (rute `/en`), diganti manual lewat toggle |
| Tema | Dark & Light, mengikuti sistem pada kunjungan pertama, pilihan toggle disimpan |
| Warna | Ember Amber |
| Font | Geist Sans + Geist Mono |
| Hero | Asimetris, tanpa foto profil |
| Navigasi | Floating pill, mengecil dan berubah background saat scroll |
| Animasi | High, dengan fallback untuk reduced motion dan perangkat sentuh |
| Visual khas | Code/terminal: hero + terminal interaktif |
| Project | 2 featured + 3 grid, halaman detail khusus, visual abstrak tanpa screenshot |
| Audio | Tidak ada |
| Tidak ditampilkan | Foto profil, pendidikan, IPS, nama perusahaan, screenshot, metrik dampak yang tidak terverifikasi |

## 3. Arsitektur & hosting

GitHub Pages hanya melayani file statis, sehingga Next.js dipakai dengan **static export**.

- **Konfigurasi:** `output: 'export'` dan `images: { unoptimized: true }`. Tidak ada API route maupun middleware.
- **Alamat:** repo bernama `AdyShaputraa.github.io` sehingga situs tersedia di root domain, tanpa `basePath`. Domain sendiri bisa ditambahkan nanti.
- **Deploy:** GitHub Actions yang membangun dan menerbitkan hasil export setiap push ke branch utama.
- **Repo publik:** semua teks situs, file CV, dan riwayat git dapat dilihat siapa saja. Draf yang memuat detail rahasia perusahaan tidak boleh masuk repo.
- **Bahasa:** konten disimpan per bahasa (`id` dan `en`) dalam satu skema bertipe. `/` melayani Indonesia, `/en` melayani English. Atribut `lang` dan `hreflang` diatur per halaman. Tidak ada deteksi otomatis, karena tidak ada server.
- **Tema:** skrip kecil di `<head>` membaca preferensi tersimpan atau sistem sebelum render, sehingga tidak ada flash tema yang salah.
- **Font:** paket `geist` (Sans dan Mono) yang di-host sendiri.
- **Data GitHub:** diambil dari REST API publik di sisi klien, di-cache di browser, dengan fallback jika gagal. Daftar repo yang ditampilkan dikurasi lewat file konfigurasi, karena REST API tidak menyediakan data pinned. Tidak ada grafik kontribusi (butuh token). Seluruh blok **disembunyikan sampai repo publik pertama ada**.
- **Download CV:** satu file PDF berbahasa Indonesia di folder `public`. File ini memuat nomor telepon, sesuai keputusan Ady.
- **Contact:** `mailto:` ke job.adyshaputra@gmail.com. Alamat dirangkai di sisi klien agar tidak tertulis polos di HTML.
- **SEO:** metadata per bahasa, gambar OG statis, sitemap dan robots statis, URL kanonik `https://adyshaputraa.github.io`.

## 4. Struktur halaman

| Rute (ID) | Rute (EN) | Isi |
| --- | --- | --- |
| `/` | `/en` | Beranda satu halaman: Hero → About → Showcase → Contact → Footer |
| `/projects/[slug]` | `/en/projects/[slug]` | Detail proyek (5 halaman per bahasa) |
| 404 | 404 | Halaman error bertema “works on my machine” |

Slug proyek: `cmms-railway`, `cmms-lrt-jakarta`, `hcis`, `e-document`, `dynamics-365-bc`.

## 5. Design tokens

Nilai di bawah adalah titik awal dan disempurnakan saat implementasi. Seluruh kombinasi teks dan background diverifikasi terhadap WCAG AA.

| Token | Dark | Light |
| --- | --- | --- |
| Background | `#0C0A09` | `#FAFAF9` |
| Surface | `#1C1917` | `#FFFFFF` |
| Border | `#292524` | `#E7E5E4` |
| Teks utama | `#FAFAF9` | `#1C1917` |
| Teks sekunder | `#A8A29E` | `#57534E` |
| Aksen | `#F59E0B` | `#B45309` |
| Teks di atas aksen | `#0C0A09` | `#FFFFFF` |

**Tipografi:** Geist Sans untuk judul dan isi, Geist Mono untuk terminal, label teknis, tag tech stack, dan angka statistik. Judul hero memakai ukuran fluid (`clamp`) agar tampil baik di semua lebar layar.

**Elemen dekoratif (dibatasi empat):** dot/line grid, noise grain, amber glow, dan cuplikan kode melayang. Tidak ada elemen dekoratif lain, demi performa dan kerapian.

## 6. Rincian section

### Hero

- Komposisi asimetris: headline besar berat ke kiri atas, blok terminal mini bergeser ke kanan bawah.
- Subheadline serius di bawah headline.
- Dua tombol: **Lihat proyek** dan **Download CV**. Pada versi EN, label CV menjadi “Download CV (Bahasa Indonesia)”.
- Intro boot terminal tampil sebelum hero (lihat bagian 7).

### About me

- Bio singkat, ditulis dalam dua bahasa. Tanpa foto, tanpa nama perusahaan, tanpa pendidikan atau IPS.
- Kartu “whoami” bergaya terminal yang memuat ringkasan singkat.
- **Tiga statistik terverifikasi:** {N}+ tahun pengalaman (dinamis dari Desember 2018), 5 proyek enterprise (HCIS, E-Document, Business Central, CMMS Railway, CMMS LRT Jakarta), dan 5 instalasi CMMS (LRT Palembang, MRT Jakarta, Balai Perawatan Kereta Api Madiun, SkyTrain APMS, LRT Jakarta).
- **Tech stack (Professional):** PHP, CodeIgniter 3; JavaScript, TypeScript, React.js, Next.js, Bootstrap, Tailwind CSS; RESTful API, TanStack Query, OData; MySQL, Microsoft SQL Server; Microsoft Dynamics 365 Business Central, C/AL; Nginx, PHP-FPM, Git, SIT, UAT.
- **Currently leveling up:** Node.js, Express.js, Drizzle ORM; MinIO, Redis, Valkey; MQTT, BullMQ; Jest, SonarQube, Docker, PM2, CI/CD. Ditampilkan terpisah dari stack Professional agar tidak menyiratkan pengalaman produksi.

### Showcase

Layout hybrid: dua kartu featured bergaya editorial di atas, tiga kartu grid di bawah. Di akhir bagian ini ada blok GitHub (tersembunyi sampai repo publik ada).

| # | Proyek | Tahun | Role | Tampilan |
| --- | --- | --- | --- | --- |
| 1 | CMMS Railway Maintenance | 2021–2024 | Fullstack Developer | Featured |
| 2 | CMMS LRT Jakarta | 2025–2026 | Frontend Developer | Featured |
| 3 | Human Capital Information System | 2019–sekarang | Fullstack Developer | Grid |
| 4 | E-Document Management System | 2020 | Fullstack Developer | Grid |
| 5 | Dynamics 365 Business Central Implementation | 2020–2021 | IT Liaison | Grid |

**Aturan penulisan:** proyek CMMS memakai format yang disepakati, yaitu “Aplikasi internal untuk mendukung tim yang bekerja pada {nama klien}”. Proyek internal (HCIS, E-Document, Business Central) memakai deskripsi generik tanpa nama perusahaan. Role dan kata kerja mengikuti CV (misalnya “terlibat” dan “mendukung” untuk Business Central). Tidak ada angka dampak yang tidak ada di CV.

### Contact

- Tombol utama `mailto:` dan tombol salin email dengan umpan balik “tersalin”.
- Tautan GitHub (github.com/AdyShaputraa) dan LinkedIn (linkedin.com/in/adyshptr), plus tombol Download CV.

### Footer

Baris bergaya log, misalnya “Tested on 1 laptop ✔ (laptop lain: tidak diketahui)”, ditambah hak cipta.

## 7. Navigasi dan interaksi

### Navbar

- Floating pill berisi About, Projects, Contact, toggle tema, toggle bahasa, dan tombol CV.
- Saat scroll lewat sekitar 40 px: ukuran dan padding mengecil, background menjadi translucent dengan blur dan border.
- Section aktif ditandai lewat IntersectionObserver.
- Di mobile: pill ringkas dengan hamburger yang membuka sheet berisi tiga tautan, toggle, dan CV.

### Intro animation

Urutan: `ady@portfolio:~$ whoami` → “Ady Shaputra” diketik → bertransisi ke hero. Hanya sekali per sesi, bisa di-skip (klik, Esc, atau tombol apa pun), sekitar 2 detik, dilewati saat reduced motion, dan tidak menghalangi konten (konten sudah ada di DOM).

### Transisi halaman

- Beranda ↔ detail proyek: curtain/wipe berwarna aksen (sekitar 600 ms) dan shared element (judul dan nomor proyek lewat `layoutId`).
- Perpindahan setingkat: fade.
- Reduced motion: crossfade sederhana.
- Risiko teknis: transisi di App Router lebih rumit. Dibuat prototipe lebih dulu (lihat bagian 10). Cadangan: View Transitions API.

### Efek scroll (empat efek)

| Efek | Lokasi |
| --- | --- |
| Progress bar | Atas halaman, di semua section |
| Reveal teks per baris | Judul section dan bio About |
| Parallax ringan | Elemen dekoratif hero |
| Horizontal scroll | Kartu featured di Showcase (di mobile menjadi tumpukan vertikal) |

Tidak memakai library smooth scroll kecuali terbukti perlu, untuk menghindari scroll hijacking.

### Custom cursor

Aktif hanya pada `(hover: hover) and (pointer: fine)`. Berupa dot dan ring yang mengikuti dengan spring. State: default, hover tautan (ring membesar, warna aksen), hover kartu (label “View”). Cursor bawaan dipertahankan pada input teks. Mati total di layar sentuh.

### Terminal

- **Hero:** blok terminal mengetik urutan perintah saat load, lalu bisa difokuskan untuk diketik.
- **Perintah:** `help`, `whoami`, `projects`, `contact`, `cv`, `theme [dark|light]`, `lang [id|en]`, `clear`. Output mengikuti bahasa aktif.
- **Mobile:** diganti deretan chip perintah yang bisa di-tap (tanpa keyboard).
- **Aksesibilitas:** semua informasi tetap tersedia di luar terminal.

### Interaksi kartu project

| Perilaku | Perangkat pointer | Perangkat sentuh |
| --- | --- | --- |
| Hover | Kartu terangkat, border aksen menyala | Kartu aktif saat berada di tengah layar |
| Tilt | Mengikuti posisi pointer (spring) | Tidak ada |
| Image reveal | Visual abstrak terbuka dengan wipe `clip-path` | Terbuka saat kartu aktif |
| Preview | Panel kecil: tiga fitur utama dan chip tech stack | Tampil saat kartu aktif |
| Klik/tap | Menuju halaman detail | Menuju halaman detail |

**Visual abstrak per proyek** (SVG/CSS buatan sendiri, bukan UI asli): alur work order dan node graph untuk CMMS Railway, pohon komponen/wireframe abstrak untuk CMMS LRT Jakarta, grid modul untuk HCIS, alur dokumen untuk E-Document, dan ubin modul untuk Business Central.

### Halaman detail proyek

Header (judul, tahun, chip role, tautan kembali) → Overview → Role → Responsibilities → Features → Tech stack → visual abstrak → navigasi ke proyek berikutnya.

## 8. Konten dan bilingual

- Konten disimpan terpisah dari komponen: satu berkas per bahasa dengan skema proyek yang sama.
- Perlu ditulis dalam dua bahasa: hero, bio About, lima proyek, teks UI, output terminal, 404, dan metadata SEO.
- Gaya bahasa: santai tapi profesional, konsisten di ID dan EN.
- CV hanya satu file berbahasa Indonesia, dengan label yang jelas pada versi EN.

## 9. Aksesibilitas dan performa

- Hormati `prefers-reduced-motion`: animasi diganti versi tenang, intro dilewati.
- Navigasi keyboard penuh, fokus terlihat jelas, tautan skip-to-content.
- Kontras minimal WCAG AA di kedua tema.
- Animasi hanya pada `transform` dan `opacity`.
- Target mobile kelas menengah: LCP di bawah 2,5 detik.
- Code splitting dan lazy load untuk elemen di bawah fold dan terminal interaktif.
- “Semua perangkat sama baiknya” berarti kualitas pengalaman setara, bukan efek yang identik.

## 10. Urutan pengerjaan

| Tahap | Pekerjaan | Selesai jika |
| --- | --- | --- |
| 0 | Siapkan repo, Next.js static export, GitHub Actions, Tailwind tokens, Geist, tema dan rute bahasa | Halaman kosong tampil di URL Pages di kedua tema dan bahasa |
| 1 | Prototipe transisi (curtain + shared element) ke satu halaman detail dummy | Berjalan mulus di build statis yang dideploy |
| 2 | Navbar floating, hero asimetris, About, Contact, footer, dual theme | Beranda lengkap tanpa efek berat |
| 3 | Data proyek, Showcase, lima halaman detail, visual abstrak | Semua proyek terbaca di ID dan EN |
| 4 | Intro boot, terminal, cursor, tilt dan reveal, efek scroll | Semua efek punya fallback reduced motion dan sentuh |
| 5 | Konten EN penuh, 404, SEO dan gambar OG | Preview link benar di kedua bahasa |
| 6 | Blok GitHub (setelah repo publik ada), polish performa dan aksesibilitas, uji di perangkat nyata | Target performa tercapai |

## 11. Risiko dan mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Transisi halaman di App Router | Prototipe di tahap 1, cadangan View Transitions API |
| Performa di HP kelas menengah ke bawah | Animasi terbatas pada transform/opacity, efek berat hanya untuk pointer, uji perangkat nyata |
| Informasi rahasia bocor lewat repo publik | Tidak ada screenshot, hanya visual abstrak, draf sensitif tidak masuk repo |
| Rate limit GitHub API | Cache di browser, fallback, blok tersembunyi jika tidak ada data |
| Beban konten dua bahasa | Konten dipisah dari komponen, tulis ID dahulu, EN menyusul |
| Keputusan efek menumpuk dan terlalu ramai | Empat efek scroll dan empat elemen dekoratif sebagai batas tegas |

## 12. Yang perlu disiapkan Ady

1. Membuat repo publik `AdyShaputraa.github.io`.
2. File CV PDF final (Bahasa Indonesia).
3. Bahan bio untuk About (atau meminta draf).
4. Konfirmasi akhir tata bahasa tiap proyek, terutama penyebutan nama klien.
5. Repo publik pertama agar blok GitHub bisa diaktifkan.
