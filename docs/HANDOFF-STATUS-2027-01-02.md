# Portfolio — Master Handoff, Decisions & Continuation Plan

**Tanggal catatan** 2 Januari 2027

**Baseline** `main` pada `247bf85`. Pemeriksaan production dan Search Console terakhir dalam catatan dilakukan 30 Desember 2026.

## 1. Mulai di sini

- Gunakan `portofolio-release` dengan origin [Morax8/portofolio-zian](https://github.com/Morax8/portofolio-zian). Folder v2 dan v3 lain di workspace adalah arsip.
- Periksa `git status -sb` dan `git log --oneline 247bf85..HEAD`. Periksa juga `git diff`, `git diff --cached` dan file untracked. Pertahankan pekerjaan lokal pemilik.
- [Production](https://aditya-zianur.vercel.app/) memakai project Vercel `aditya-zianur`. Perubahan SEO terakhir masuk lewat PR #2. Dokumentasi awal disusun lokal.

## 2. Hal yang masih terbuka

| Urutan | Status | Tindakan dan bukti selesai |
|---|---|---|
| 1 | OPEN | Inspeksi ulang homepage di Search Console. Jika belum terindeks, periksa alasannya. Catat hasil aktual, termasuk bila permintaan masih dibatasi. |
| 2 | OPEN | Pada uji kontak berikutnya, bedakan validasi input dan bukti pesan sampai. Pengiriman uji perlu persetujuan pemilik. |
| 3 | DRAFT | Jika domain baru dipilih, koordinasikan DNS, redirect, SITE_URL, canonical, OG, sitemap, verifikasi properti, link profil dan PDF. Belum ada migrasi. |

## 3. Prosedur rilis berikutnya

Mulai dari main yang sudah sinkron, gunakan branch fitur, cek diff dan [matriks QA](18-qa-matrix.csv). Hindari memasukkan rahasia, materi klien dan naskah asli. Tinjau preview sebelum merge. Sesudah rilis cocokkan SHA deployment dengan main dan periksa URL publik. Jika terjadi regresi, dokumentasikan dampak dan usulkan revert PR terkait setelah memeriksa perubahan berikutnya.

## 4. Melanjutkan sesi

Baca [indeks](README.md), [keputusan](03-decision-log.md) dan audit terakhir. Catat perubahan baru menggunakan nomor selanjutnya. Bila hanya ada usulan, rekam sebagai DRAFT. Jangan menyalin hasil QA historis sebagai hasil pengujian terbaru.
