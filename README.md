# Portfolio — Ibnu Kasyful Haq

Next.js 15 (App Router) + Tailwind CSS v4. Target audiens: **recruiter**.
Arah desain: Swiss Minimal + mono accent — lihat [`design-system.md`](./design-system.md).

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build produksi (semua halaman static)
npm run typecheck  # tsc --noEmit
```

## Struktur

```
app/
  layout.tsx              # font, metadata, theme script (anti-flash)
  page.tsx                # homepage: hero, work, about, experience, stack, education
  not-found.tsx
  projects/page.tsx       # case studies + arsip per kategori
  projects/[slug]/page.tsx# halaman case study (static, 19 halaman)
  globals.css             # design token + type scale + motion
components/
  Header.tsx  Footer.tsx  ThemeToggle.tsx  ProjectRow.tsx  Reveal.tsx
data/
  types.ts                # schema Project
  profile.ts              # bio, experience, education, skills, kontak
  projects.ts             # 7 featured (case study) + 12 arsip
lib/
  projects.ts             # lookup by slug, grouping per kategori
public/
  cv/  img/
```

Menambah project = menambah satu objek di `data/projects.ts`. Halamannya
ter-generate otomatis; tidak ada file baru yang perlu dibuat.

## Yang masih perlu diisi

Ditandai `// TODO` di dalam file.

**Wajib sebelum publish**
- [ ] Screenshot SMK CBM dan Haksama Multiversa (belum ada)
- [ ] Live URL SMK CBM dan Fit by Fina
- [ ] Tantangan teknis Clearfield (`challenges` masih placeholder)
- [ ] Konfirmasi nomor HP — CV pakai +62 851-6288-4278, PDF portfolio pakai 0877-3069-3055
- [ ] Domain final -> ganti `siteUrl` di `app/layout.tsx`
- [ ] OG image (bisa auto-generate pakai `next/og`)

**Menyusul**
- [ ] Angka PageSpeed -> isi `metrics` per project.
      Section Results tidak dirender kalau `metrics` kosong, jadi tidak ada lubang di halaman.
- [ ] Verifikasi karakterisasi teknis dua project QuantTechnology

## Aturan konten

1. **Tanpa em dash.** Semua teks yang tampil di situs memakai tanda baca
   biasa: koma, titik dua, titik, tanda kurung. Penanda daftar berbutir
   memakai middot. Hyphen pada kata majemuk (mobile-first, prop-trading,
   e-commerce) tetap, karena itu ejaan, bukan dash.
2. **Tanpa screenshot produk QuantTechnology.** PropTradingDash v2 dan
   YourPropFirm Plugin tidak menampilkan gambar sama sekali. Field
   `screensWithheld` mengisi tempat section Screens dengan alasannya,
   supaya absennya gambar terbaca sebagai keputusan, bukan kelalaian.

## Screenshot

Sumber ada di `Projects Screenshot/` (full-page PNG, 1920 x ~10000).
Jangan dipakai langsung — jalankan:

```bash
node scripts/process-screenshots.mjs
```

Menghasilkan tiga turunan per project di `public/img/`:

| Turunan | Ukuran | Dipakai di |
|---|---|---|
| `-hero.webp` | 1600w, crop 1200px teratas | gambar utama case study |
| `-full.webp` | 1100w, full-page | frame scrollable di section Screens |
| `-thumb.webp` | 640w, crop atas | baris arsip di `/projects` |

Menambah screenshot: taruh PNG di `Projects Screenshot/`, tambahkan
entri ke `MAP` di script, jalankan, lalu isi `cover`/`fullShot`/`thumb`
di `data/projects.ts`.

71 MB sumber -> 3,6 MB hasil.

## Catatan teknis

- **Tema**: default ikut sistem, toggle siklus `system → light → dark`.
  Pilihan disimpan di `localStorage` (dibungkus try/catch), diterapkan
  sebelum paint lewat inline script supaya tidak ada flash.
- **Warna** didefinisikan sebagai CSS variable dan dipetakan ke Tailwind
  lewat `@theme inline`. Jadi tidak perlu varian `dark:` di markup —
  ganti token, semua ikut.
- **Motion**: hanya fade-up sekali via IntersectionObserver. Tanpa library
  animasi. `prefers-reduced-motion` dihormati.
- **Client component** hanya dua: `ThemeToggle` dan `Reveal`. Sisanya server.
- **First Load JS**: 103 kB shared (baseline React + Next) + 0.5–5 kB per
  halaman. Target `<100 kB` di design-system.md belum tercapai karena
  baseline framework; JS milik halaman sendiri sudah sangat kecil.
- **npm audit**: 3 high severity di dependency transitif (`postcss`, `sharp`)
  yang di-pin oleh Next. Keduanya build-time, tidak menerima input user.
  Akan hilang saat Next merilis update — jangan `audit fix --force`.
