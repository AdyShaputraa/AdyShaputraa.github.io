# Tipografi

Label informatif minimal 12 px (`text-xs`). Ukuran 10 sampai 11 px hanya dipakai untuk chrome terminal, nomor dekoratif, dan teks yang tidak wajib dibaca.

## Naik ke 12 px

- About: label grup stack, label statistik, dan caption statistik.
- Kartu proyek: label preview (Fokus, Stack), isi preview, chip tech stack, role, serta meta nomor dan tahun.
- Terminal hero: label chip, tombol chip, dan catatan noscript.
- Kontak: label daftar tautan.
- Showcase: petunjuk scroll.
- Intro boot: hint untuk melewati intro.
- Beranda: catatan noscript terminal.

## Tetap 10 sampai 11 px

| Lokasi | Ukuran | Alasan |
| --- | --- | --- |
| Chrome terminal hero, whoami, slot skeleton, dan 404 | 11 px | Chrome terminal, bukan label konten |
| Nomor dekoratif `// 01` di kartu dan index fitur detail | 10 sampai 11 px | Angka dekoratif |
| Status HTTP di halaman 404 | 11 px | Non-esensial, informasi 404 sudah ada di heading dan isi |
| Cuplikan kode dekoratif di hero | 11 px | `aria-hidden`, dekoratif |
| Label cursor `View` | 9 px | Hanya muncul di pointer presisi, dekoratif |

Kontras tidak berubah karena hanya ukuran huruf yang naik. Nilai teks utama, sekunder, dan aksen tetap sama seperti di `docs/kontras-warna.md`.
