# Layout full width

Tanggal: 28 November 2026

## Tujuan

Menghapus gutter kosong besar di kiri dan kanan pada layar lebar, tanpa membuat paragraf melar dari tepi ke tepi. Identitas terminal amber, tipografi Geist, dan jumlah efek dekoratif tidak berubah.

## Keputusan

- Konten utama memakai kelas `.page-shell` di `app/globals.css` dengan padding `clamp(1.5rem, 4vw, 4rem)`. Pada 360 px padding 24 px, pada 768 px sekitar 30,7 px, pada 1440 px 57,6 px, dan pada 1920 px 64 px.
- `.page-shell` dipakai oleh beranda, detail proyek, dan 404. Background dekoratif tetap full-bleed karena berada di luar shell.
- Tidak ada lagi `max-w-6xl`, `max-w-4xl`, atau `max-w-5xl` pada pembungkus halaman.
- Navbar tetap berupa pill yang terpusat. Brand "Ady Shaputra" dan seluruh kontrol masih muat di 768 px.
- Paragraf panjang dibatasi berdasarkan ukuran font, bukan oleh lebar halaman:
  - Teks 16 px memakai `max-w-xl` (576 px). Hasil ukur 65 sampai 71 karakter per baris.
  - Teks 14 px pendukung memakai `max-w-md` (448 px), sekitar 70 karakter.
  - Judul dan tagline memakai `max-w-2xl` atau `max-w-3xl` karena bukan teks bacaan panjang.
- Kartu featured di scroller dibatasi `max-w-5xl` supaya tetap terbaca saat halaman melebar. Tanpa batas ini, kartu menjadi 80 persen dari 1920 px dan terlalu besar.
- Kartu kontak memakai grid dua kolom pada `xl`: email di kiri, aksi dan tautan di kanan. Di bawah `xl` susunannya tetap satu kolom seperti sebelumnya.
- Grid fitur, panel visual, daftar repo, dan footer memakai lebar penuh. Ini yang membuat halaman terasa full-bleed, sementara teks tetap nyaman dibaca.

## Pengukuran

| Lebar | Padding shell | Overflow horizontal | Baris teks terpanjang |
| --- | --- | --- | --- |
| 360 px | 24 px | Tidak | Tetap di bawah 75 karakter |
| 768 px | 30,72 px | Tidak | Tetap di bawah 75 karakter |
| 1440 px | 57,6 px | Tidak | 71 karakter |
| 1920 px | 64 px | Tidak | 71 karakter di beranda, 75 karakter di detail proyek |

Detail proyek memakai `max-w-xl` pada kolom teks. Sebelumnya `max-w-prose` menghasilkan 690 px dan 90 karakter karena satuan `ch` Geist lebih lebar dari rata-rata huruf, jadi batas piksel eksplisit lebih akurat di sini.

## Alternatif yang ditolak

- Tetap memakai `max-w-6xl`: gutter di 1920 px masih sekitar 384 px per sisi, tidak memenuhi tujuan issue.
- Memakai satu `max-w` baru yang lebih besar, misalnya 110rem: masih menyisakan gutter dan hanya memindahkan masalah.
- Membuat semua teks full width: baris menjadi 120 karakter atau lebih dan sulit dibaca.
- Mengecilkan semua kartu agar sama dengan lebar lama: halaman akan terlihat seperti konten sempit yang diberi ruang kosong ekstra.

## Konsekuensi

- Panel visual proyek memakai rasio 16:9 dan ikut melebar. Pada 1920 px panel menjadi sekitar 963 px tinggi. Ini disengaja karena visual adalah konten utama halaman detail, bukan dekorasi tambahan.
- Grid tiga kartu proyek menjadi lebih lebar pada 1920 px, tetapi tetap tiga kolom agar hierarki konten tidak berubah.
- Angka 65 sampai 75 karakter diuji dengan mengukur rect per kata di Chromium, bukan diperkirakan dari lebar elemen.
