# ADR 0001: Transisi halaman

Status: prototipe Tahap 1
Tanggal: 27 November 2026

## Konteks

Situs memakai Next.js App Router dengan static export. Beranda dan detail proyek adalah dua rute terpisah. Spec §7 meminta curtain/wipe sekitar 600 ms saat beranda menuju detail, shared element judul dan nomor proyek lewat `layoutId`, dan fade untuk perpindahan setingkat. View Transitions API disebut sebagai cadangan resmi.

## Keputusan

- `components/page-transition.tsx` membungkus isi root layout tiap bahasa.
- `AnimatePresence` dengan `mode="popLayout"` menahan halaman lama sebentar sambil halaman baru masuk, lalu memakai fade 450 ms.
- Curtain amber hanya dipakai untuk beranda ke detail. Curtain menutup penuh saat pergantian konten, lalu membuka dari atas lewat animasi `scaleY` 600 ms. Navigasi detail ke beranda, detail ke detail, dan tombol back/forward memakai fade tanpa curtain.
- `components/shared-text.tsx` memakai `layoutId` Motion untuk judul dan nomor proyek. `MotionConfig reducedMotion="user"` mematikan animasi transform dan layout saat pengguna meminta reduced motion.
- Saat reduced motion, curtain tidak dirender dan fade dipersingkat menjadi 150 ms.
- Posisi scroll halaman disimpan saat tautan diklik. Tombol back/forward memulihkan posisi itu, dan `overflow-anchor: none` pada `html` mencegah browser menggeser posisi ketika halaman lama dilepas dari DOM.
- Preferensi tema dan bahasa tidak terpengaruh transisi. Pindah bahasa tetap memuat halaman penuh karena memakai root layout berbeda.

## Alternatif yang dipertimbangkan

- **View Transitions API**: hasil shared element lebih mulus dan tidak perlu menahan dua halaman di DOM, tetapi kontrol timing dan dukungan browser belum seragam. Tetap menjadi cadangan resmi.
- **CSS transition per halaman**: tidak bisa melakukan shared element antar rute.
- **`next-view-transitions`**: menambah dependensi untuk hasil yang belum tentu lebih baik.

## Konsekuensi

- Selama transisi ada dua halaman di DOM. Halaman lama diposisikan absolute oleh `popLayout` supaya tidak menggeser layout atau memicu scroll jump.
- `overflow-anchor` dimatikan secara global. Situs ini tidak bergantung pada scroll anchoring untuk konten yang berubah tinggi, jadi risikonya kecil.
- Transisi baru mulai setelah data rute siap diambil App Router. Curtain menutupi momen pergantian konten, jadi pengguna tidak melihat kedipan.
- Judul dan nomor bisa terlihat sedang bergerak di atas wipe. Ini diterima untuk prototipe dan akan dihaluskan saat Showcase (#11) memakai pola yang sama.
- Refresh penuh, deep link, dan pindah bahasa tidak memakai transisi. Itu disengaja agar tetap sederhana dan dapat diprediksi.
- Build static di Windows bisa menampilkan 404 prefetch RSC karena bug Next.js #85374. Build deploy berjalan di Linux dan tidak terkena; ini bukan bagian dari transisi.
