# Motion

Token bersama ada di `app/globals.css` dan `lib/motion.ts`. Nilai CSS memakai milidetik, nilai Motion memakai detik. Ubah keduanya bersamaan.

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `--motion-fast` | 150ms | hover, custom cursor, exit sheet |
| `--motion-base` | 250ms | pill navbar, kartu proyek, enter sheet, fade intro |
| `--motion-exit` | 300ms | exit halaman |
| `--motion-slow` | 450ms | enter halaman, opacity reveal, preview kartu |
| `--motion-slower` | 650ms | curtain, transform reveal, visual proyek |
| `--ease-out-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | semua transisi CSS dan Motion |

## Aturan

- Exit halaman memakai 300ms, 67 persen dari enter halaman 450ms.
- Exit sheet memakai 150ms, 60 persen dari enter sheet 250ms.
- Hover dan transisi warna memakai default Tailwind yang diarahkan ke `--motion-fast` dan `--ease-out-soft`.
- Animasi hanya memakai `transform`, `opacity`, atau `clip-path`. Tidak ada animasi `width`, `height`, atau `top`.
- Ketik terminal tetap memakai `steps()`, dan caret intro tetap berupa loop 1 detik. Keduanya bukan transisi.
- Parallax berhenti saat tab tidak aktif. Parallax juga dimatikan bila `hardwareConcurrency` 4 atau kurang, `deviceMemory` 4 GB atau kurang, atau `saveData` aktif.
- Reduced motion mematikan intro, ketik terminal, parallax, tilt, curtain, progress bar, reveal, dan animasi visual. Transisi opacity halaman dipendekkan ke 150ms.

## Press feedback

- `components/press-feedback.tsx` menandai elemen `.press` dengan `data-pressed` pada `pointerdown`, lalu menghapusnya pada `pointerup`, `pointercancel`, `pointerout`, `touchend`, `touchcancel`, scroll, blur, dan `visibilitychange`.
- CSS `.press` memakai `:active` dan `[data-pressed="true"]` dengan `scale: var(--press-scale)`.
- Skala: 0.9 untuk tombol ikon, 0.95 untuk nav dan chip, 0.97 untuk CTA dan tombol, 0.98 untuk tautan, 0.995 untuk kartu dan baris repo.
- Scale tidak memakai transisi, jadi umpan balik muncul segera. Hanya `scale` yang berubah, sehingga tidak ada layout shift dan kontras warna tetap.
