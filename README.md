# Berkas — ATS Resume Builder

CV builder ATS-friendly buatan sendiri: live preview, 3 template, skor kelolosan ATS otomatis, dan export PDF berbasis teks asli (bukan gambar) supaya tetap terbaca mesin ATS.

## Fitur

- **Form terstruktur** — data diri, ringkasan, pengalaman kerja, pendidikan, proyek, keahlian
- **Reorder bagian** — atur ulang urutan section pakai tombol naik/turun
- **3 template** — Klasik, Modern, Ringkas — semuanya single-column, tanpa tabel/grafik supaya aman diparsing ATS
- **Skor ATS real-time** — mengecek kelengkapan kontak, ringkasan, pencapaian terukur, kata kerja aktif, panjang konten, dan struktur bagian
- **Kecocokan kata kunci** — tempel deskripsi lowongan, sistem akan membandingkan kata kunci penting dengan isi CV
- **Export PDF** — lewat dialog print browser sehingga teks tetap asli & bisa diseleksi/diparsing (bukan hasil screenshot)
- **Export Word (.docx)** — file Word asli (dibuat dengan library `docx`), rapi dan siap diedit lebih lanjut
- **Deteksi multi-halaman** — preview otomatis menampilkan garis batas halaman kalau kontennya lebih dari 1 halaman A4, plus peringatan agar CV tetap ringkas

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build produksi

```bash
npm run build
npm run start
```

## Struktur proyek

```
src/
  app/                 # halaman utama (App Router) & layout
  components/
    form/              # input form per bagian CV
    preview/templates/ # 3 varian template resume
    score/             # panel skor ATS
  lib/
    atsScore.ts        # logika penilaian ATS
    id.ts              # util id generator
  types/
    resume.ts          # tipe data CV + data contoh
```

## Deploy

Project ini siap di-deploy ke Vercel, Netlify, atau hosting Next.js lainnya — tinggal push ke GitHub lalu import ke platform pilihan.
