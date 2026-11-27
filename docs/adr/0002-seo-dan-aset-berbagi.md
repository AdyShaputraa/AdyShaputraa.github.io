# ADR 0002: Metadata, sitemap, dan aset berbagi

Status: Tahap 5
Tanggal: 28 November 2026

## Konteks

Situs memakai static export dengan dua root layout per bahasa, sehingga tidak ada server yang bisa menyusun metadata atau sitemap saat request. Issue #20 meminta metadata per halaman dan per bahasa, canonical, `hreflang`, gambar OG per bahasa, sitemap 12 URL, robots, favicon, app icons, dan JSON-LD `Person`.

## Keputusan

- `lib/metadata.ts` menjadi satu sumber untuk `buildPageMetadata`: canonical, `hreflang` (`id`, `en`, `x-default`), Open Graph, Twitter card, dan robots. Path diturunkan dari `localePath`, jadi trailing slash selalu sama dengan rute hasil export.
- Title template `%s | Ady Shaputra` dipasang di root layout tiap bahasa dan hanya berlaku untuk halaman child. Beranda memakai `title.absolute` agar nama lengkap tidak terkena suffix dua kali.
- Gambar OG adalah PNG statis 1200x630 di `public/og/`, satu per bahasa. `scripts/generate-assets.mjs` merendernya dengan `next/og` dan font Geist dari paket `geist`, lalu hasilnya ikut di-commit. `npm run assets` menjalankan ulang skrip ini.
- `app/sitemap.ts` dan `app/robots.ts` memakai `dynamic = "force-static"` karena static export menolak route metadata yang tidak ditandai statis. Daftar URL diturunkan dari `projectSlugs` dan `locales`, sehingga 12 URL tidak perlu ditulis manual.
- JSON-LD `Person` dirender sebagai `<script type="application/ld+json">` native di root layout, bukan lewat `metadata.other` yang hanya menghasilkan `<meta>`.
- `public/site.webmanifest` menautkan icon 192 dan 512 yang dihasilkan dari `public/icon.svg`; favicon.ico dan apple-icon.png yang sudah ada tetap dipakai.

Design Read untuk kartu berbagi: kartu statis untuk rekruter dan sesama engineer, memakai bahasa visual terminal situs, dengan dial ENERGY 2 / RHYTHM 1 / MOTION 1. Fokusnya nama, bukan dekorasi. Warna hanya latar gelap, teks netral, dan satu aksen amber. Motif `>_` diambil dari favicon sebagai identitas, bukan hiasan. Tidak ada statistik, badge, atau logo palsu.

## Alternatif yang dipertimbangkan

- **`opengraph-image.tsx` berbasis file**: URL gambar yang dihasilkan memakai hash, sehingga setiap halaman yang mendefinisikan `openGraph` harus menyalin URL itu atau kehilangan gambar. File statis memberi satu URL absolut yang eksplisit dan mudah diperiksa.
- **`sitemap.xml` tulis tangan di `public/`**: lebih sederhana, tetapi mudah basi ketika slug proyek berubah. Turunan dari data lebih aman.
- **JSON-LD lewat `metadata.other`**: menghasilkan `<meta>` biasa, bukan structured data yang dibaca mesin pencari.

## Konsekuensi

- Setelah mengubah identitas atau teks OG, jalankan `npm run assets` dan commit PNG baru. Build tidak menjalankan skrip ini agar deploy tidak bergantung pada `sharp`.
- Gambar OG masih generik per bahasa, belum per proyek. Itu cukup untuk acceptance issue #20; gambar per proyek bisa ditambahkan tanpa mengubah metadata dasar.
- `changefreq` dan `priority` di sitemap hanya petunjuk, bukan klaim. Halaman 404 tetap `noindex` lewat metadata Next dan tidak pernah masuk sitemap.
