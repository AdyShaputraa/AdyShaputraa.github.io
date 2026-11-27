# Audit performa dan aksesibilitas

Status: Tahap 6, commit `6280c9e`
Tanggal: 28 November 2026

## Lingkungan

- Lighthouse CLI dengan Chrome headless, emulasi mobile bawaan Lighthouse dan simulated throttling, terhadap situs live `https://adyshaputraa.github.io`.
- Pemeriksaan keyboard, fokus, tema, dan layout responsif memakai Chromium desktop di Windows.
- Lebar 360, 768, dan 1024 px diuji lewat iframe dengan origin yang sama.
- Uji perangkat iOS Safari, Android Chrome kelas menengah, macOS, NVDA, dan VoiceOver belum dilakukan karena perangkat dan screen reader tersebut tidak tersedia di lingkungan ini.

## Metrik sebelum dan sesudah

Angka Lighthouse bervariasi antar-run. Tabel memakai run bersih setelah deploy.

| Metrik | Sebelum (`b973953`) | Sesudah (`6280c9e`) |
| --- | --- | --- |
| Performance | 94 | 94 |
| LCP | 1.299 ms | 1.007 ms |
| FCP | 1.299 ms | 1.007 ms |
| CLS | 0,0002 | 0,0002 |
| TBT | 200 ms | 178 ms |
| Speed Index | 4,64 s | 4,77 s |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

LCP berada di bawah target 2,5 detik pada kedua run. Speed Index dipengaruhi oleh intro boot yang menutup layar selama sekitar 3 detik, sesuai spec. Run pertama setelah deploy sempat mencatat 503 sementara pada satu chunk JavaScript dan Best Practices 96; run ulang bersih dan browser tidak mencatat error.

## Aksesibilitas

- Tautan skip ke `#main` ditambahkan sebagai elemen fokus pertama. Setelah Enter, fokus pindah ke `main` dan halaman menggulir ke atas. Target fokus memakai outline inset 2 px agar tetap terlihat di tepi viewport.
- `main` diberi `id="main"` dan `tabIndex={-1}` di beranda, detail proyek, dan 404.
- Focus ring memakai `--focus-ring`: `#92400e` di tema terang dan `#f59e0b` di tema gelap. Rasio terhadap latar 7,09:1 dan 9,20:1.
- Kontras teks utama, muted, dan aksen berada di atas 4,5:1 di kedua tema. Tombol utama tema terang memakai hover `#92400e`, bukan aksen 90 persen, sehingga teks putih naik dari 4,24:1 menjadi 7,09:1.
- Kontrol yang hanya bekerja dengan JavaScript disembunyikan lewat `<noscript>` di navbar: menu mobile, tombol tema, tombol bahasa, dan pemisahnya. Tanpa JavaScript tidak ada tombol mati.
- Konten inti tetap dirender server. Terminal dan tombol salin email punya catatan `noscript`; blok GitHub dan bagian interaktif lain disembunyikan.
- Pitch awal boot intro dan seluruh overlay memakai `aria-hidden`; intro dilewati saat `prefers-reduced-motion`.
- Focus trap sheet mobile, Escape, klik backdrop, dan pengembalian fokus ke trigger sudah ada sebelumnya dan tetap dipakai.

## Reduced motion

| Efek | Fallback |
| --- | --- |
| Intro boot | Tidak dimainkan, overlay tidak ditampilkan |
| Ketik terminal | Animasi dimatikan, teks langsung terlihat |
| Output terminal | Fade dimatikan, opasitas 1 |
| Navbar mengecil | Transisi dimatikan, ukuran berganti langsung |
| Sheet mobile | Durasi 0 |
| Transisi halaman | Curtain dilewati, fade 150 ms |
| Reveal teks | Teks langsung terlihat, tanpa transform |
| Kartu proyek | Tanpa tilt/lift, curtain hanya opasitas |
| Visual proyek | Animasi dimatikan, keadaan akhir |
| Parallax hero | Transform dihapus |
| Progress bar | Disembunyikan |
| Custom cursor | Posisi langsung tanpa spring |
| Skip link | Tanpa transisi |

## Animasi dan properti

- Animasi gerak hanya memakai `transform`, `opacity`, dan `clip-path` yang disepakati.
- `terminal-type` berubah dari animasi `max-width` menjadi `clip-path` agar tidak memicu layout.
- Navbar tidak lagi mentransisikan `height` dan `padding`; hanya warna latar dan border yang bertransisi sebagai umpan balik state.
- `will-change` dihapus dari setiap baris reveal agar tidak mempromosikan banyak layer.
- Transisi warna pada hover dan fokus dipertahankan sebagai umpan balik state, bukan animasi gerak.

## Code splitting dan aset

- Terminal hero sudah dimuat dengan `next/dynamic` dan `ssr: false`.
- `ProjectVisualArt` sekarang dimuat dinamis saat visual mendekati viewport. Chunk 10 KB tidak ada di request awal dan baru dimuat setelah bagian proyek terlihat.
- `public/icon.svg` dibersihkan dari metadata C2PA, dari 8.106 byte menjadi 332 byte.
- Tile noise diturunkan dari 160 px ke 96 px.
- OG image 1200x630 berukuran sekitar 52 sampai 55 KB dan tidak dimuat oleh halaman; hanya crawler berbagi yang mengambilnya.
- Font Geist Sans dan Mono tetap self-hosted dalam format woff2 dan di-preload oleh Next.js.

## Uji layout

- 360, 768, dan 1024 px: tidak ada overflow horizontal.
- Teks 200 persen pada lebar 360 px: tidak ada overflow.
- Tema terang dan gelap: tidak ada overflow dan tidak ada perubahan layout.
- Baris repo 128 px di mobile dan 88 px di desktop; tautan minimal 44 px.
- CLS 0,0002 dan tidak ada pergeseran besar setelah visual dan blok GitHub dimuat.

## Yang belum diverifikasi

- iOS Safari dan Android Chrome pada perangkat nyata.
- macOS dan Windows di luar Chromium yang dipakai.
- NVDA atau VoiceOver.
- Pengukuran LCP pada perangkat kelas menengah nyata, bukan emulasi Lighthouse.

Catatan Windows: `npm run preview` dapat menampilkan 404 untuk file RSC `__next.!...` saat prefetch karena bug static export Next.js di Windows. Build dan deploy berjalan di Linux dan tidak menunjukkannya.
