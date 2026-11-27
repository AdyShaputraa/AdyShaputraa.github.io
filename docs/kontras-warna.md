# Kontras warna

Diukur 27 November 2026 dari token di `app/globals.css`. Rasio dihitung dengan rumus kontras WCAG 2.1. Ambang minimum: teks normal 4.5:1, teks besar 3:1, komponen non-teks 3:1.

| Pasangan | Light | Dark | Status |
| --- | --- | --- | --- |
| Teks utama di background | 16.74:1 | 18.92:1 | Lulus |
| Teks utama di surface | 17.49:1 | 16.74:1 | Lulus |
| Teks sekunder di background | 7.30:1 | 7.83:1 | Lulus |
| Teks sekunder di surface | 7.63:1 | 6.93:1 | Lulus |
| Aksen di background | 4.81:1 | 9.20:1 | Lulus |
| Aksen di surface | 5.02:1 | 8.14:1 | Lulus |
| Teks di atas aksen | 5.02:1 | 9.20:1 | Lulus |
| Focus ring di background | 4.81:1 | 9.20:1 | Lulus |

Nilai token:

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#FAFAF9` | `#0C0A09` |
| Surface | `#FFFFFF` | `#1C1917` |
| Border | `#E7E5E4` | `#292524` |
| Teks utama | `#1C1917` | `#FAFAF9` |
| Teks sekunder | `#57534E` | `#A8A29E` |
| Aksen | `#B45309` | `#F59E0B` |
| Teks di atas aksen | `#FFFFFF` | `#0C0A09` |
| Focus ring | `#B45309` | `#F59E0B` |

Border dipakai sebagai pemisah dekoratif, bukan satu-satunya penanda kontrol interaktif, sehingga ambang non-teks 3:1 tidak berlaku untuk garis ini. Focus ring dan seluruh teks memenuhi ambang.
