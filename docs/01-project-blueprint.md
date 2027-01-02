# Aditya Zianur — Project Blueprint

**Status:** V3 live · baseline `247bf85` · rekonstruksi 2 Januari 2027

## 1. Tujuan dan sumber

Pengunjung bisa menilai kontribusi Aditya Zianur Rahman Setiadi lewat produk web, aplikasi mobile dan riset tim, lalu mengunduh résumé atau menghubungi pemilik. Nama singkat tetap menjadi identitas visual.

| Sumber | Cara membaca |
|---|---|
| [Repo rilis](https://github.com/Morax8/portofolio-zian) | Riwayat yang tersedia mulai 8 September 2026. Gunakan `git show <hash>` dari root. |
| Arsip lokal `../portofolio-zian-v3` | Prototipe punya riwayat sendiri. Gunakan `git -C ../portofolio-zian-v3 show <hash>`. |
| Permintaan pemilik, pemeriksaan browser, GitHub, Vercel dan Search Console | Menjelaskan alasan perubahan dan hasil uji pada saat rilis. Tidak semua revisi punya commit tersendiri. |

## 2. Arsitektur dan batas perubahan

| Area | Sumber utama | Perilaku yang dijaga |
|---|---|---|
| Halaman tunggal | `src/app/page.tsx`, `src/components/` | Tautan antarbagian, navigasi keyboard, reduced motion |
| Profil, pengalaman, proyek, riset | `src/lib/data.ts` | Tahun, peran, tautan, metrik dan kredit tim sesuai bukti |
| Media | `public/projects/`, `public/foto/` | Gambar asli, urutan galeri dan jalur dengan kapitalisasi yang tepat |
| SEO | `src/app/layout.tsx`, `robots.ts`, `sitemap.ts` | Canonical, gambar sosial, Person dan tag verifikasi tetap tersedia |
| Kontak | `src/app/api/contact/route.ts`, `src/lib/rate-limit.ts` | Validasi di server, Resend dan alternatif mailto |
| Distribusi | [Vercel](https://aditya-zianur.vercel.app/) | Preview untuk branch, production dari `main` |

## 3. Menjalankan proyek

Gunakan `npm ci` setelah clone atau perubahan lockfile. Jalankan `npm run dev` untuk pengembangan. Uji rilis dengan `npm run lint` dan `npm run build`. Jalankan `npm start` untuk melihat build lokal. Kunci email hanya di environment. Build yang berhasil tidak membuktikan email terkirim.

Baca [alur halaman](02-homepage-wireframe.md), [keputusan](03-decision-log.md) dan [indeks](README.md) sebelum melanjutkan.
