# adyshaputraa.github.io

Portofolio personal **Ady Shaputra**, Fullstack Software Engineer.
Karakter Creative & Experimental yang tetap Balanced, dengan benang merah **"works on my machine"**.

Status: **Tahap 2 (beranda) berjalan.** Hero, navbar, dan About sudah aktif. Showcase dan Contact masih berupa stub.

## Dokumen

- [Spesifikasi final](docs/Spesifikasi%20Final%20Portofolio%20Ady%20Shaputra.md)
- [Peta pekerjaan (epic #23)](https://github.com/AdyShaputraa/AdyShaputraa.github.io/issues/23)

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · Motion (`motion/react`) · Geist · GitHub Pages.

Tidak ada API route, middleware, atau fitur server-only. Seluruh situs adalah file statis.

## Tema

Tema mengikuti preferensi sistem pada kunjungan pertama. Skrip kecil di `<head>` membaca `localStorage` lalu `prefers-color-scheme` sebelum render, jadi tidak ada kedipan tema salah. Pilihan pengguna disimpan dan dipakai pada kunjungan berikutnya. Hook `useTheme` tersedia di `lib/use-theme.ts`; tombol toggle masuk ke #5. Token warna dan hasil uji kontras ada di [docs/kontras-warna.md](docs/kontras-warna.md).

## Bahasa

- `/` untuk Indonesia dan `/en/` untuk English. Tidak ada deteksi bahasa browser dan tidak ada redirect otomatis.
- Konten dipisah per bahasa di `content/id/` dan `content/en/`, dengan skema di `content/types.ts`. Terjemahan atau slug yang hilang gagal type-check.
- Setiap halaman mengatur `lang`, canonical, dan `hreflang` (`id`, `en`, `x-default`).
- `useLocaleSwitch` di `lib/use-locale-switch.ts` menyimpan preferensi dan mempertahankan path aktif, termasuk slug proyek. Tombolnya masuk ke #5.
- Halaman detail proyek saat ini memakai scaffold minimal; konten lengkap menyusul di #10 dan #12.

## Transisi

Prototipe transisi ada di `components/page-transition.tsx` dan `components/shared-text.tsx`. Beranda ke detail memakai curtain amber 600 ms dan shared element judul serta nomor lewat `layoutId`. Navigasi setingkat memakai fade. Reduced motion memakai crossfade tanpa curtain. Alasan, alternatif, dan risikonya dicatat di [docs/adr/0001-page-transitions.md](docs/adr/0001-page-transitions.md).

## Navigasi

Navbar floating pill ada di `components/navbar.tsx`: mengecil setelah scroll 40 px, menandai section aktif lewat IntersectionObserver, dan menyediakan sheet mobile dengan focus trap, Esc, klik backdrop, serta penutupan saat rute berubah. Toggle tema memakai `useTheme`, toggle bahasa memakai `useLocaleSwitch`. Tombol CV masih berupa label "CV segera" sampai file PDF dari #9 tersedia. Section Projects dan Contact saat ini berupa stub jujur agar tautan navigasi punya tujuan; isinya diganti di #11 dan #8.

## Hero

Headline dan subheadline ID/EN ada di `content/id/site.ts` dan `content/en/site.ts`. Jumlah tahun pengalaman dihitung dari Desember 2018 di `lib/experience.ts` dan dibekukan saat build. Workflow deploy juga berjalan setiap awal bulan agar angka ikut bergerak tanpa edit konten. CTA proyek mengarah ke `#projects`. CTA CV masih nonaktif dengan catatan "segera" sampai file PDF dari #9 tersedia.

## About

Bio ID/EN, kartu whoami, tiga statistik, dan tech stack ada di `components/about-section.tsx` dan `content/`. Statistik 7+ tahun dihitung dari Desember 2018; angka 5 proyek dan 5 instalasi dihitung dari daftar masing-masing. Tech stack leveling up dipisah dengan catatan belum pengalaman produksi. Bio masih berupa draf yang menunggu konfirmasi di #9.

## Pengembangan lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export ke folder out/
npm run preview  # menyajikan out/ secara lokal
```

> Catatan Windows: `npm run preview` bisa menampilkan 404 untuk file RSC `__next.!...` saat prefetch. Itu bug static export Next.js di Windows ([#85374](https://github.com/vercel/next.js/issues/85374)); build deploy berjalan di Linux dan tidak terkena.

## Deploy

Push ke `main` memicu `.github/workflows/deploy.yml`: install, build, upload `out/`, lalu deploy ke GitHub Pages. Bisa juga dijalankan manual lewat `workflow_dispatch`.

Setelan sekali jalan di repo: **Settings → Pages → Source → GitHub Actions**. Folder `public/.nojekyll` ikut ter-export agar `_next/` tidak diabaikan GitHub Pages.

## Struktur folder

```text
app/          rute dan root layout per bahasa, termasuk detail proyek
components/   komponen UI bersama
content/      konten bilingual dan skema bertipe
lib/          utilitas i18n, metadata, dan tema
public/       aset statis
docs/         spesifikasi dan catatan
```

## Tahapan

| Tahap | Fokus | Milestone |
| --- | --- | --- |
| 0 | Fondasi: static export, deploy, token desain, tema, rute bahasa | Tahap 0 · Fondasi |
| 1 | Prototipe transisi halaman | Tahap 1 · Prototipe transisi |
| 2 | Navbar, hero, about, contact, footer | Tahap 2 · Beranda |
| 3 | Data proyek, showcase, detail, visual abstrak | Tahap 3 · Showcase & detail proyek |
| 4 | Intro boot, terminal, cursor, interaksi kartu, efek scroll | Tahap 4 · Interaksi |
| 5 | Konten EN, 404, SEO, OG | Tahap 5 · Konten EN, 404, SEO |
| 6 | Blok GitHub, performa, aksesibilitas, uji perangkat | Tahap 6 · Rilis |
