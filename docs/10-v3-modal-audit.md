# 10 | Lapisan modal, kontras dan fokus

**Periode** 18 Desember 2026

**Acuan** Arsip v3 · `07fdc92`

Modal dipindahkan ke portal agar lapisan halaman tidak menutupi dialog. Prioritas lapisan navbar, kontras teks dan tumpang tindih preview diperbaiki.

Di rilis, `ProjectModal.tsx` memindahkan fokus ke dalam panel, menahan Tab, menutup lewat Escape dan mengembalikan fokus. `Projects.tsx` menjeda smooth scroll selama dialog terbuka.

## Verifikasi dan batasan

Pemeriksaan sumber memastikan mekanisme tersebut ada. Pengujian buka dan tutup dirinci pada [QA](18-release-qa-audit.md). Tidak ada klaim sertifikasi WCAG menyeluruh.
