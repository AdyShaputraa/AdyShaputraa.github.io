# ADR 0003: Data GitHub di Showcase

Status: Tahap 6
Tanggal: 28 November 2026

## Konteks

Showcase membutuhkan blok repo publik tanpa token dan tanpa server. REST API GitHub tidak menyediakan daftar pinned, jadi repo harus dikurasi manual. API juga punya rate limit per IP, dan static export tidak bisa menyembunyikan kegagalan di server.

## Keputusan

- `lib/github.ts` mengambil `https://api.github.com/users/AdyShaputraa/repos` di sisi klien, tanpa header autentikasi.
- Allowlist ada di `content/types.ts` (`curatedRepos`) dan deskripsi per bahasa ada di `content/id/github.ts` serta `content/en/github.ts`. Hanya nama di allowlist yang lolos, diurutkan sesuai allowlist.
- Repo fork, archived, dan repo tanpa isi (`size <= 0`) dibuang. Respons yang bukan array atau bukan 2xx dianggap gagal.
- Cache berlapis: memori modul mencegah request berulang saat render dan navigasi klien, `localStorage` menyimpan hasil selama 30 menit, dan satu promise `inflight` dipakai bersama bila beberapa pemanggil datang bersamaan.
- Saat fetch gagal dan masih ada cache lama, cache lama ditampilkan. Bila tidak ada cache sama sekali, blok disembunyikan.
- Loading memakai skeleton dengan jumlah baris dan tinggi minimum yang sama dengan daftar final. Tanpa JavaScript, `<noscript>` menyembunyikan seluruh blok.
- Tidak ada token, tidak ada grafik kontribusi, dan tidak ada request ke endpoint yang butuh autentikasi.

## Alternatif yang dipertimbangkan

- **Fetch saat build**: data ikut beku sampai deploy berikutnya, build butuh jaringan, dan issue meminta pengambilan di sisi klien.
- **Route handler**: tidak tersedia pada static export.
- **GitHub GraphQL pinned**: butuh token di client atau server, keduanya tidak sesuai batasan.
- **Menampilkan semua repo**: tidak dikurasi dan mencampur repo kosong, fork, serta eksperimen lama.

## Konsekuensi

- Pengunjung tanpa cache yang terkena rate limit tidak melihat blok. Ini disengaja: lebih baik tidak ada blok daripada blok rusak atau data palsu.
- Menambah atau menghapus repo berarti mengubah `curatedRepos` dan deskripsi di kedua bahasa. TypeScript memastikan setiap repo punya deskripsi.
- Tanggal `pushed_at` diformat di klien agar tidak ada perbedaan hasil server dan klien.
- Blok ini bergantung pada API publik GitHub. Bila API berubah bentuk, filter dan validator akan menolak data dan blok kembali tersembunyi.
