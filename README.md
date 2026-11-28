# adyshaputraa.github.io

Portofolio personal **Ady Shaputra**, Fullstack Software Engineer.
Karakter Creative & Experimental yang tetap Balanced, dengan benang merah **"works on my machine"**.

Status: **Tahap 6 (Rilis) berjalan.** Hero, navbar, About, Showcase, Contact, footer, detail proyek, visual abstrak, intro boot, terminal hero interaktif, custom cursor, interaksi kartu, empat efek scroll, halaman 404 kustom, SEO, dan blok GitHub sudah aktif.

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
- Halaman detail proyek sudah lengkap dan memakai data dari #10.

## SEO dan aset berbagi

- Title memakai template `%s | Ady Shaputra`; beranda memakai title absolut. Deskripsi berbeda per bahasa dan per proyek.
- Setiap halaman punya canonical absolut, `hreflang` `id`/`en`/`x-default`, Open Graph, dan Twitter card `summary_large_image`.
- Gambar OG 1200x630 ada di `public/og/og-id.png` dan `public/og/og-en.png`, dibuat dari identitas terminal situs. Jalankan `npm run assets` bila teks atau warna OG berubah; skrip ini juga menghasilkan icon 192 dan 512.
- `app/sitemap.ts` menghasilkan 12 URL absolut (beranda dan lima proyek di dua bahasa) dengan `hreflang` per entri. `app/robots.txt` menunjuk ke sitemap. Keduanya dirender sekali saat build.
- JSON-LD `Person` dirender di root layout dengan tautan GitHub, LinkedIn, dan tech stack yang benar-benar dipakai. Halaman 404 tetap `noindex` dan tidak masuk sitemap.
- `public/site.webmanifest` menyediakan nama aplikasi dan icon 192/512, berdampingan dengan favicon.ico, icon.svg, dan apple-icon.png.

Alasan dan alternatif dicatat di [docs/adr/0002-seo-dan-aset-berbagi.md](docs/adr/0002-seo-dan-aset-berbagi.md).

## Aksesibilitas dan performa

- Tautan skip ke `#main`, focus ring di kedua tema, dan target `main` yang fokusabel di beranda, detail proyek, dan 404.
- Batas kontrol (kartu proyek, tombol sekunder, panel GitHub, pill navbar) memakai token `--border-control` dengan kontras minimal 3:1 di kedua tema; `--border` tetap dekoratif. Bukti ada di [docs/kontras-warna.md](docs/kontras-warna.md).
- Jarak target sentuh di navbar dan sheet mobile minimal 8 px, tanpa mengurangi tinggi target 44 px. Sheet dibatasi `85dvh`, tetap bisa digulir, dan menutup lewat Esc atau backdrop.
- Umpan balik press memakai scale halus yang dipicu `pointerdown`, jadi mouse dan sentuh merespons di bawah 100 ms tanpa layout shift. State memakai `data-pressed` dengan fallback `:active`; detail di [docs/motion.md](docs/motion.md).
- Label informatif non-terminal minimal 12 px. Ukuran 10 sampai 11 px hanya dipakai untuk chrome terminal, nomor dekoratif, dan teks yang tidak wajib dibaca. Rincian di [docs/typography.md](docs/typography.md).
- `html` memakai `scroll-padding-top: 6rem` supaya fokus keyboard dan anchor berhenti di bawah navbar. Tombol dan `[role="button"]` memakai `cursor: pointer`; custom cursor tetap menang saat aktif dan tidak dipasang tanpa JavaScript.
- Kontrol yang hanya bekerja dengan JavaScript disembunyikan tanpa JavaScript. Konten inti tetap dirender server, dengan catatan `noscript` untuk terminal dan tombol salin email.
- Animasi gerak memakai `transform`, `opacity`, dan `clip-path` yang disepakati. Reduced motion mematikan intro boot, ketik terminal, parallax, tilt, curtain, dan progress bar.
- Terminal hero dan visual proyek dimuat terpisah. Visual proyek tidak masuk request awal dan baru dimuat saat mendekati viewport.
- `public/icon.svg` dibersihkan dari metadata C2PA, dari 8.106 byte menjadi 332 byte.
- Metrik Lighthouse mobile terhadap situs live: LCP 1,01 dtk, CLS 0,0002, TBT 178 ms, skor 94/100/100/100 untuk performance/aksesibilitas/best practices/SEO.

Detail audit, metrik sebelum/sesudah, dan uji perangkat yang belum tersedia ada di [docs/audit-perf-a11y.md](docs/audit-perf-a11y.md).

## Transisi

Prototipe transisi ada di `components/page-transition.tsx` dan `components/shared-text.tsx`. Beranda ke detail memakai curtain amber 650 ms dan shared element judul serta nomor lewat `layoutId`. Navigasi setingkat memakai fade. Durasi dan easing memakai token bersama di `app/globals.css` dan `lib/motion.ts`; exit halaman 300 ms dan exit sheet 150 ms, lebih pendek dari enter. Reduced motion memakai crossfade tanpa curtain. Alasan, alternatif, dan risikonya dicatat di [docs/adr/0001-page-transitions.md](docs/adr/0001-page-transitions.md), rincian token di [docs/motion.md](docs/motion.md).

## Layout

Konten utama memakai `.page-shell` dengan padding `clamp(1.5rem, 4vw, 4rem)`, jadi beranda, detail proyek, dan 404 memakai lebar penuh tanpa `max-w-6xl`, `max-w-4xl`, atau `max-w-5xl` pada pembungkus halaman. Teks panjang tetap dibatasi `max-w-xl` atau `max-w-md` supaya 65 sampai 75 karakter per baris. Kartu featured dibatasi `max-w-5xl`, dan kartu kontak memakai dua kolom pada `xl`. Alasan, pengukuran, dan alternatif ada di [docs/layout.md](docs/layout.md).

## Navigasi

Navbar floating pill ada di `components/navbar.tsx`: mengecil setelah scroll 40 px, menandai section aktif lewat IntersectionObserver, dan menyediakan sheet mobile dengan focus trap, Esc, klik backdrop, serta penutupan saat rute berubah. Toggle tema memakai `useTheme`, toggle bahasa memakai `useLocaleSwitch`. Tombol CV mengunduh `public/cv.pdf`. Showcase dan halaman detail proyek sudah aktif.

## Hero

Headline dan subheadline ID/EN ada di `content/id/site.ts` dan `content/en/site.ts`. Jumlah tahun pengalaman dihitung dari Desember 2018 di `lib/experience.ts` dan dibekukan saat build. Workflow deploy juga berjalan setiap awal bulan agar angka ikut bergerak tanpa edit konten. CTA proyek mengarah ke `#projects`. CTA CV mengunduh `public/cv.pdf`; versi EN memberi label "(Bahasa Indonesia)".

## Terminal hero

`components/hero-terminal.tsx` adalah terminal interaktif di hero, dimuat terpisah lewat `components/hero-terminal-slot.tsx` dengan `next/dynamic` dan `ssr: false`. Perintah yang tersedia: `help`, `whoami`, `projects`, `contact`, `cv`, `theme [dark|light]`, `lang [id|en]`, dan `clear`. `projects` menautkan ke halaman detail sesuai bahasa aktif, `cv` mengunduh `public/cv.pdf`, `theme` memakai `useTheme`, dan `lang` menyimpan preferensi lalu berpindah bahasa. Tanpa argumen, `theme` dan `lang` berganti ke nilai berikutnya.

Output memakai `role="log"` dengan `aria-live="polite"` dan bisa difokuskan untuk digulir. Di desktop, perintah diketik lewat input; di bawah breakpoint `md`, input disembunyikan dan diganti delapan chip perintah yang bisa di-tap. Tidak ada focus trap: Tab berjalan dari log ke chip, lalu keluar ke section berikutnya. Animasi mengetik awal memakai CSS dan dimatikan oleh `prefers-reduced-motion`. Tanpa JavaScript, fallback menampilkan prompt dan catatan bahwa semua informasi tetap ada di section Tentang, Proyek, dan Kontak.

## Efek scroll

Empat efek scroll ada di Tahap 4, tanpa library smooth scroll dan tanpa scroll hijacking.

- Progress bar: `components/scroll-progress.tsx` adalah bar 2 px di atas halaman. Posisi dihitung dari `scrollY` dan `scrollHeight`, diperbarui lewat `requestAnimationFrame`, lalu diterapkan sebagai `scaleX` pada `transform`. `ResizeObserver` menjaga nilai saat tinggi halaman berubah. Bar disembunyikan saat reduced motion.
- Reveal teks per baris: `components/reveal-text.tsx` mengukur kata di lapisan tersembunyi, mengelompokkannya per baris, lalu menganimasikan setiap baris dengan `transform` dan `opacity` saat masuk viewport. Tinggi teks awal dan hasil pemisahan baris sama, jadi tidak ada CLS. Tanpa JavaScript, teks tetap tampil lewat fallback `noscript`. Saat reduced motion, semua baris langsung terlihat tanpa transisi.
- Parallax ringan: `components/hero-parallax.tsx` menggeser cuplikan kode dekoratif di hero maksimal 32 px mengikuti scroll, memakai `requestAnimationFrame` dan `transform`. Saat reduced motion, transform dihapus. Parallax berhenti saat tab tidak aktif dan dimatikan pada perangkat low-end (4 core atau kurang, RAM 4 GB atau kurang, atau save data aktif).
- Horizontal scroll: kartu featured Showcase memakai flex dan scroll-snap di desktop, lalu menjadi grid vertikal di mobile. `overscroll-x-contain` mencegah scroll horizontal merambat ke halaman.

Reveal dipakai untuk judul Tentang, Proyek, Kontak, dan bio About. Progress bar mencakup semua section. Parallax hanya menyentuh elemen dekoratif hero. Tidak ada efek scroll tambahan.

## Custom cursor

`components/custom-cursor.tsx` dipasang sekali di `components/document.tsx`. Cursor hanya aktif saat `(hover: hover) and (pointer: fine)`; atribut `data-custom-cursor` di `<html>` menyembunyikan cursor bawaan, sementara input teks tetap memakai cursor `text`. Dot dan ring mengikuti pointer lewat Motion values dan spring, tanpa render ulang React di setiap gerakan.

Ring membesar dan memakai warna aksen saat hover tautan atau tombol. Kartu proyek diberi `data-cursor="view"` sehingga muncul label **View**. Semua elemen cursor memakai `pointer-events: none`. Saat `prefers-reduced-motion`, posisi memakai nilai langsung tanpa spring dan transisi dimatikan. Di perangkat sentuh atau tanpa JavaScript, atribut tidak dipasang dan cursor bawaan tetap dipakai. Listener `pointermove`, `pointerleave`, dan `blur` dibersihkan saat unmount atau saat media query berubah.

## Intro boot

`components/boot-intro.tsx` menampilkan overlay terminal di beranda: perintah `ady@portfolio:~$ whoami` diketik, lalu nama **Ady Shaputra**, lalu overlay memudar ke hero. `public/boot-intro.js` berjalan di `<head>` untuk memutuskan sebelum paint: hanya beranda tanpa hash, belum pernah tampil di sesi ini (`sessionStorage`), dan `prefers-reduced-motion` tidak aktif. Konten hero tetap dirender di DOM; overlay hanya menutupinya. Klik di mana saja atau tekan tombol apa pun (termasuk Esc) langsung menutup intro. Jika storage diblokir, intro tetap berjalan tanpa error dan hanya bisa berulang per muat halaman. Failsafe 3,2 detik mencegah overlay tertinggal bila hidrasi gagal.

## About

Bio ID/EN, kartu whoami, tiga statistik, dan tech stack ada di `components/about-section.tsx` dan `content/`. Statistik 7+ tahun dihitung dari Desember 2018; angka 5 proyek dan 5 instalasi dihitung dari daftar masing-masing. Tech stack leveling up dipisah dengan catatan belum pengalaman produksi. Bio masih berupa draf yang menunggu konfirmasi di #9.

## Contact dan footer

Section Contact ada di `components/contact-section.tsx`. Alamat email dirakit dari `lib/contact.ts` di sisi klien: HTML awal memakai `mailto:` ber-encoding dan teks email dipecah, sehingga alamat utuh tidak muncul di view-source. Tombol salin memakai Clipboard API dengan fallback `execCommand`, umpan balik visual, dan `role="status"` + `aria-live="polite"`. Tanpa JavaScript, tombol interaktif disembunyikan dan tautan email cadangan tetap tersedia. Footer log dan hak cipta ada di `components/site-footer.tsx`; tahun mengikuti build dan workflow bulanan.

## Data proyek

`content/id/projects.ts` dan `content/en/projects.ts` memuat lima proyek dengan skema yang sama dari `ProjectCopy`: tahun, role, `featured`, urutan, tagline, overview, ringkasan role, responsibilities, tiga fitur utama, tech stack, kunci visual abstrak, dan proyek berikutnya. `getProject` menambahkan slug dan nomor, sedangkan `getProjectList` mengembalikan urutan untuk Showcase. Tidak ada nama perusahaan internal atau metrik dampak tanpa sumber. Nama klien CMMS diambil dari CV dan sudah dikonfirmasi di #9.

## Showcase

`components/showcase-section.tsx` merender dua kartu featured dan tiga kartu grid dari `getProjectList`. Di desktop kartu featured memakai scroller horizontal dengan snap; di mobile menjadi tumpukan vertikal tanpa overflow. Seluruh kartu memakai stretched link ke halaman detail dan focus state keyboard; fokus pada kartu kedua menggeser scroller agar kartu aktif terlihat.

Blok GitHub ada di `components/github-showcase.tsx`. Data diambil sekali dari REST API publik, difilter dengan allowlist `curatedRepos`, lalu di-cache di `localStorage` selama 30 menit. Hanya repo allowlist yang tampil. Saat offline, kena rate limit, atau tidak ada repo yang cocok, blok disembunyikan total dan halaman tetap normal. Loading memakai skeleton setinggi daftar final supaya tidak ada layout shift. Tidak ada token, tidak ada grafik kontribusi, dan tanpa JavaScript blok juga disembunyikan. Alasan dan alternatif dicatat di [docs/adr/0003-data-github-showcase.md](docs/adr/0003-data-github-showcase.md).

## Interaksi kartu proyek

`components/project-card.tsx` menangani dua varian kartu dengan perilaku yang sama. Di pointer presisi, kartu terangkat 4 px, ring aksen muncul lewat opacity, dan kemiringan maksimal 3 derajat mengikuti pointer dengan spring. Visual abstrak terbuka lewat wipe `clip-path`, lalu panel preview menampilkan tiga fitur utama dan tiga chip tech stack. Ring dan preview juga terbuka lewat `:focus-within` agar keyboard bekerja sebelum hidrasi.

Di layar sentuh, tidak ada tilt atau lift. Setiap kartu memakai IntersectionObserver dengan pita tengah layar; kartu yang melewati pita itu aktif, visual terbuka, dan preview tampil. Tidak ada perubahan layout, jadi scroll tidak terganggu. Media dan preview memakai `pointer-events: none` supaya seluruh kartu tetap menjadi satu stretched link, dengan hanya satu elemen fokus per kartu.

Saat `prefers-reduced-motion`, tilt, lift, dan wipe dimatikan. Curtain visual memudar lewat opacity, preview memudar tanpa geser, dan animasi internal SVG sudah dimatikan lewat aturan global. Transisi kartu hanya memakai `translate`, `opacity`, dan `clip-path`.

## Detail proyek

`components/project-detail.tsx` merender header, Overview, Role, Responsibilities, tiga fitur utama, Tech stack, visual abstrak, dan navigasi proyek berikutnya. Metadata title dan description dibuat per proyek di kedua bahasa. Tautan kembali mengarah ke Showcase dengan bahasa aktif, dan proyek terakhir kembali ke proyek pertama.

`components/project-visual.tsx` melakukan lazy render saat visual mendekati viewport, dengan fallback agar tetap tampil jika observer tidak berjalan. `components/project-visual-art.tsx` berisi lima SVG unik dengan reveal opacity/transform, `aria-hidden`, dan caption teks. Animasi dimatikan saat `prefers-reduced-motion`.

## Halaman 404

`app/global-not-found.tsx` dipakai karena aplikasi punya dua root layout per bahasa. Flag `experimental.globalNotFound` di `next.config.ts` membuat Next menghasilkan `out/404.html`, dan GitHub Pages memakainya untuk path tak dikenal, termasuk `/en/*`. Halamannya bilingual: judul dan tautan Indonesia serta Inggris ke Beranda, Proyek, dan Kontak. Tampilan memakai `Document` yang sama untuk tema, font Geist, skrip tema, dan latar dekoratif, dengan terminal log sebagai identitas dan metadata `noindex`.

`output: "export"` hanya aktif saat production, sehingga `next dev` tetap bisa merender halaman 404 kustom untuk slug proyek yang tidak ada. Halaman proyek memakai `dynamicParams = false`. Halaman 404 hanya mereferensikan aset yang memang ada, jadi tidak ada loop 404 untuk CSS, JavaScript, atau font.

## Pengembangan lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export ke folder out/
npm run preview  # menyajikan out/ secara lokal
npm run assets   # membuat ulang OG image dan app icon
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
