# 20 | Nama lengkap dan verifikasi di production

**Periode** 30 Desember 2026

**Acuan** Repo rilis · `a4f712e, 247bf85`

Pencarian nama lengkap lebih dulu menampilkan profil pihak ketiga. Nama lengkap sebelumnya hanya ada di data terstruktur. `PROFILE.fullName` menjadi sumber bersama untuk About, H1, metadata dan Person. Teks hero besar tetap ADITYA ZIANUR.

Judul halaman kini “Aditya Zianur Rahman Setiadi | Full-Stack & Mobile Developer”. Open Graph dan Twitter mengikuti judul ini. `layout.tsx` menyertakan tag verifikasi Google. File lain yang berubah adalah `Hero.tsx` dan `data.ts`.

## Verifikasi dan batasan

Build, lint dan inspeksi HTML lokal lolos. Setelah izin pemilik, [PR #2](https://github.com/Morax8/portofolio-zian/pull/2) melewati check Vercel dan digabung ke main. Tag yang sama dan judul lengkap ditemukan di HTML production.
