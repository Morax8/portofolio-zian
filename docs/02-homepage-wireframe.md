# Aditya Zianur — Homepage Wireframe

**Status:** Struktur yang dirilis pada v3. Sumber acuan utama `src/app/page.tsx`.

## 1. Desktop

~~~text
Navbar     Aditya Zianur   Projects  About  Experience  Research  Contact  Résumé
Hero       ADITYA / ZIANUR + foto, peran, lokasi, See the work dan PDF
Projects   FUSE IGNITE 2026
           PPIF 2026                     HMIF Official Website
           Blume           INFORTA       BinarAksara
           PPIF 2025       BYTE          S!GAP
About      Perjalanan kerja              Skills & tools
Experience Filter kategori dan rincian pengalaman
Research   SKINDEX v3                    Hasil validasi
           JagaRepo        Phishing      Binance
Contact    Email dan profil              Form pesan
Footer     Penutup halaman
~~~

## 2. Mobile

Menu ringkas membuka navigasi. Nama besar di atas foto, lalu deskripsi dan tombol. Kartu proyek tersusun satu kolom di layar sempit. Galeri tetap berada di dialog. Detail penelitian dibuka secara terpisah dari tautan GitHub. Pastikan dua aksi ini tidak bertumpuk pada 320 px.

## 3. Tujuan klik dan aksesibilitas

- `#top` kembali ke hero. `#projects`, `#about`, `#experience`, `#research` dan `#contact` tetap cocok dengan ID halaman.
- Headline visual memakai nama pendek. H1 pembaca layar dan bagian About memakai nama lengkap.
- Coba Tab, Shift+Tab dan Escape di modal, lalu cek fokus kembali ke kartu pemicu. Ulangi navigasi dengan preferensi reduced motion.
- Periksa CTA résumé di navbar dan hero. Tujuannya PDF yang sama. Tombol untuk situs atau repo hanya muncul jika alamat tersedia.

Lihat [hasil QA historis](18-release-qa-audit.md) untuk membedakan target pengujian dan hasil yang sudah tercatat.
