# 18 | QA preview dan production v3

**Periode** 28 Desember 2026

**Acuan** Repo rilis · `d8ba014, 1450e51`

Catatan pengujian saat rilis pertama. Clone terpisah lolos instalasi, build, TypeScript dan ESLint. npm memberi peringatan untuk skrip install sharp dan unrs-resolver. Kedua modul dapat dimuat.

Browser lokal diuji pada lebar 320, 375, 1024 dan 1440 px. Preview dan production diuji pada 375 dan 1440 px. Sembilan dialog proyek diuji pada mobile. Desktop mengambil sampel FUSE dan S!GAP. Detail riset dapat dibuka.

## Verifikasi dan batasan

Sebelas tautan eksternal proyek dan riset merespons 200 saat rilis. PDF, favicon dan OG production sesuai file lokal. POST kosong ke `/api/contact` menghasilkan 400 sesuai validasi. Pengiriman email aktual belum diuji ulang. Gunakan [matriks](18-qa-matrix.csv) untuk uji berikutnya.
