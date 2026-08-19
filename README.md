<div align="center">

# 📄 MyResume

**Penyusun CV yang lolos ATS — dengan skor kecocokan real-time.**

Bikin CV yang aman diparsing sistem *Applicant Tracking System* (ATS), lengkap dengan live preview, cek skor otomatis, dan export ke PDF maupun Word.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

</div>

---

## Kenapa MyResume?

Kebanyakan pelamar kerja nggak sadar CV bagus secara visual belum tentu bisa "dibaca" dengan benar oleh sistem ATS yang dipakai HR untuk menyaring ratusan lamaran. Layout kolom ganda, ikon, tabel, atau grafik yang terlihat keren malah sering bikin data penting — nama, riwayat kerja, skill — gagal terbaca sama sekali.

**MyResume** dibuat untuk menghindari masalah itu dari awal: setiap template dirancang single-column, tanpa elemen yang bikin parser bingung, dan setiap CV yang kamu susun langsung dapat skor kelolosan ATS secara real-time — jadi kamu tahu persis apa yang perlu diperbaiki sebelum dikirim.

## ✨ Fitur

| | |
|---|---|
| 🖊️ **Form terstruktur** | Data diri, ringkasan, pengalaman kerja, pendidikan, proyek, dan keahlian — semua dalam form yang rapi dan mudah diisi |
| 👀 **Live preview** | Perubahan di form langsung terlihat di preview CV, tanpa reload |
| 🎨 **3 template ATS-safe** | Klasik, Modern, Ringkas — semua single-column, tanpa tabel/grafik yang bisa gagal diparsing |
| 🔀 **Reorder section** | Atur ulang urutan bagian CV sesuai prioritas, tinggal klik naik/turun |
| ✅ **Skor ATS otomatis** | Mengecek kelengkapan kontak, kualitas ringkasan, pencapaian terukur, kata kerja aktif, panjang konten, hingga struktur bagian |
| 🔑 **Kecocokan kata kunci** | Tempel deskripsi lowongan, sistem akan membandingkan kata kunci penting dengan isi CV kamu |
| 📄 **Deteksi multi-halaman** | Preview otomatis menandai batas halaman kalau kontenmu lebih dari satu halaman A4 |
| ⬇️ **Export PDF** | Lewat dialog print browser — teks tetap asli & bisa diseleksi, bukan hasil screenshot |
| 📝 **Export Word (.docx)** | File `.docx` asli yang siap diedit ulang di Word atau Google Docs |

## 🛠️ Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) untuk styling
- [`docx`](https://www.npmjs.com/package/docx) untuk generate file Word secara native di browser
- [`lucide-react`](https://lucide.dev/) untuk ikon

Tidak ada backend/database — semua logika (form, skor ATS, export) berjalan penuh di sisi klien.

## 🚀 Mulai Cepat

```bash
git clone https://github.com/<username>/myresume.git
cd myresume
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk produksi

```bash
npm run build
npm run start
```

## 📁 Struktur Proyek

```
src/
├─ app/
│  ├─ page.tsx             # landing page (/)
│  └─ build/
│     └─ page.tsx          # aplikasi builder CV (/build)
├─ components/
│  ├─ form/                # input form per bagian CV
│  ├─ preview/templates/   # 3 varian template resume
│  └─ score/                # panel skor ATS
├─ lib/
│  ├─ atsScore.ts          # logika penilaian skor ATS
│  ├─ exportDocx.ts        # generator file .docx
│  └─ id.ts                # util id generator
└─ types/
   └─ resume.ts             # tipe data CV + data contoh
```

## 🗺️ Roadmap

- [ ] Simpan data ke `localStorage` supaya tidak hilang saat refresh
- [ ] Multi-resume — simpan beberapa versi CV untuk lamaran berbeda
- [ ] Import dari CV lama (PDF/teks) dengan auto-fill form
- [ ] Custom warna & font per template

## 🤝 Kontribusi

Pull request terbuka untuk siapa saja. Untuk perubahan besar, buka issue dulu untuk didiskusikan.

1. Fork repo ini
2. Buat branch baru (`git checkout -b fitur-baru`)
3. Commit perubahanmu (`git commit -m 'Tambah fitur X'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buka Pull Request

## 📄 Lisensi

[MIT](./LICENSE) — bebas dipakai, dimodifikasi, dan disebarluaskan.

---

<div align="center">
<sub>Dibuat karena CV yang bagus harusnya kebaca sama manusia <i>dan</i> mesin.</sub>
</div>
