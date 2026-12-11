# Portofolio — Bima Adhasetra Yodha Pamungkas

Website portofolio pribadi berbahasa Indonesia untuk menampilkan profil profesional di bidang Teknik Telekomunikasi (DWDM & Optical Transport), IoT, Sistem Tertanam, dan Infrastruktur Jaringan.

## Deskripsi Proyek

Situs ini merupakan aplikasi web satu halaman (*single-page portfolio*) yang menyajikan informasi lengkap mengenai profil, keahlian, proyek, pengalaman kerja, pendidikan, sertifikasi, dan formulir kontak dalam antarmuka responsif dengan dukungan tema gelap (*dark mode*) dan terang (*light mode*).

### Bagian Utama Website

- **Beranda (`Hero`)** — Pengenalan diri, fokus bidang, foto profil, tombol navigasi cepat, dan tautan media sosial.
- **Tentang (`About`)** — Ringkasan latar belakang dan daftar fokus rekayasa.
- **Keahlian (`Skills`)** — Pengelompokan keahlian teknis (Jaringan Optik & Komputer, IoT & Sistem Tertanam, Alat & Platform) serta *Soft Skills*.
- **Proyek (`Projects`)** — Etalase proyek lengkap dengan deskripsi, daftar teknologi, fitur utama, dan tampilan detail modal.
- **Pengalaman (`Experience`)** — Lini masa pengalaman profesional dan kewirausahaan.
- **Pendidikan & Sertifikasi (`Education`)** — Riwayat pendidikan tinggi, SMA, serta sertifikasi industri.
- **Kontak (`Contact`)** — Tautan media sosial (LinkedIn, GitHub, Instagram) dan formulir pesan interaktif.

Seluruh data konten terpusat pada satu file di `src/data/portfolio.ts` sehingga mudah diperbarui tanpa harus mengubah komponen UI.

## Teknologi yang Digunakan

| Kategori | Teknologi | Versi / Keterangan |
|---|---|---|
| Framework | **Next.js** (App Router) | `^14.2.18` |
| Library UI | **React** & **React DOM** | `^18.3.1` |
| Bahasa | **TypeScript** | `^5.6.3` |
| Styling | **Tailwind CSS** | `^3.4.15` (dengan dukungan `darkMode: "class"`) |
| CSS Processing | **PostCSS** & **Autoprefixer** | `^8.4.49` / `^10.4.20` |
| Animasi | **Framer Motion** | `^11.11.17` |
| Ikon | **Lucide React** | `^0.454.0` |
| Tipografi | **Google Fonts** (`next/font/google`) | Fraunces (display), Inter (body), JetBrains Mono (mono) |

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev     # Menjalankan server pengembangan
npm run build   # Membuat build produksi
npm start       # Menjalankan hasil build produksi
```

## Kustomisasi

- **Konten Situs:** Ubah data profil, sosial media, keahlian, proyek, pengalaman, pendidikan, dan teks kontak di `src/data/portfolio.ts`.
- **Tema & Warna:** Konfigurasi palet warna (latar gelap `#060b18`, latar terang `#f0f6ff`, dan aksen biru `#3B82F6`) serta font berada di `tailwind.config.ts` dan `src/app/globals.css`.
- **Formulir Kontak:** Handler `onSubmit` di `src/components/Contact.tsx` masih berupa *placeholder* dan dapat dihubungkan ke layanan pengiriman pesan (misalnya Formspree atau Resend).

## Deploy ke Vercel

```bash
npx vercel
```

Atau hubungkan repositori GitHub langsung melalui [vercel.com/new](https://vercel.com/new).
