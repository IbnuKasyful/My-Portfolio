# Design System — Portfolio Ibnu Kasyful Haq

**Arah:** Swiss Minimal + mono accent
**Layout work:** Editorial list (bukan grid kartu)
**Tema:** Dual (light + dark), default ikut sistem, ada toggle

Prinsip: typography-led, bukan effect-led. Restraint = sinyal senioritas.
Situs ini adalah sampel kerja — kalau lambat atau berantakan di HP, semua
klaim di dalamnya gugur.

---

## 1. Typography

Dua typeface saja. Sans untuk semua konten, mono sebagai aksen teknis.

| Peran | Font | Catatan |
|---|---|---|
| Sans (display + body) | **Geist Sans** (fallback: Inter) | Netral, geometris, Swiss |
| Mono (aksen) | **JetBrains Mono** | Hanya untuk metadata: stack, tahun, nomor, label |

Mono **bukan** untuk paragraf. Perannya: `01/07`, `2026`, `TypeScript · React`,
label section (`SELECTED WORK`), dan angka metrik. Itu yang membuat desain
terasa dibuat developer tanpa berubah jadi tema terminal.

### Type scale

Rasio ~1.333 (perfect fourth), di-clamp untuk responsif.

| Token | Ukuran | Pakai untuk |
|---|---|---|
| `display` | `clamp(2.75rem, 7vw, 5.5rem)` | H1 hero — tight leading (0.95), tracking -0.03em |
| `h1` | `clamp(2rem, 4vw, 3rem)` | Judul halaman case study |
| `h2` | `clamp(1.5rem, 2.5vw, 2rem)` | Judul section |
| `h3` | `1.25rem` | Judul project di list, judul challenge |
| `body-lg` | `1.125rem` | Lead paragraph, tagline hero |
| `body` | `1rem` | Body default, line-height 1.65 |
| `small` | `0.875rem` | Caption, meta |
| `mono-xs` | `0.75rem` | Label section, stack chip, nomor — tracking +0.08em, uppercase |

Aturan: **maksimal 68ch** untuk kolom teks. Paragraf yang melebar penuh
membuat situs terasa seperti dokumen mentah.

---

## 2. Color tokens

Bukan hitam murni dan bukan putih murni — keduanya terlalu keras di layar.
Aksen **hanya satu**, dan hanya dipakai untuk: link hover, focus ring,
indikator status, dan garis aktif. Tidak untuk background besar.

```css
:root {
  /* light */
  --bg:            #FBFBF9;  /* off-white, sedikit hangat */
  --bg-subtle:     #F2F2EF;
  --surface:       #FFFFFF;
  --text:          #14161A;  /* near-black */
  --text-muted:    #5C6169;
  --text-faint:    #8B9096;
  --border:        #E2E2DD;
  --border-strong: #C9C9C2;
  --accent:        var(--accent-color);
  --accent-quiet:  color-mix(in srgb, var(--accent-color) 12%, transparent);
}

:root:not([data-theme='light']) { /* dark, mengikuti sistem */
  @media (prefers-color-scheme: dark) {
    --bg:            #0C0D0F;
    --bg-subtle:     #14161A;
    --surface:       #16181C;
    --text:          #EDEEEC;
    --text-muted:    #9BA1A8;
    --text-faint:    #6B7178;
    --border:        #23262B;
    --border-strong: #33373D;
  }
}

:root[data-theme='dark'] { /* toggle menang di dua arah */
  --bg: #0C0D0F; --bg-subtle: #14161A; --surface: #16181C;
  --text: #EDEEEC; --text-muted: #9BA1A8; --text-faint: #6B7178;
  --border: #23262B; --border-strong: #33373D;
}
```

**Accent color: cobalt** — `#2E5FE8` di tema terang, `#6E92F5` di tema gelap
(dinaikkan agar kontras tetap aman di latar gelap). Satu variabel
`--accent-color`, ganti di satu tempat.

Kontras wajib: body text >= 7:1 (AAA), muted >= 4.5:1 (AA), border tidak
dipakai menyampaikan informasi tanpa pendamping lain.

---

## 3. Layout & spacing

- Grid 12 kolom, `max-width: 1200px`, gutter 24px (mobile) / 32px (desktop).
- Konten teks berada di kolom 1–8; metadata mono di kolom 9–12. Asimetri ini
  yang memberi karakter Swiss tanpa dekorasi.
- Skala spacing: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 144.
- Pemisah section: **garis 1px `--border`**, bukan background block.
  Satu garis lebih tenang daripada perubahan warna latar.
- Section padding vertikal: **96px desktop, 64px mobile** (`py-16 sm:py-24`).
  Section daftar work lebih rapat (`py-10 sm:py-16`) karena tiap baris
  project sudah punya padding sendiri. Hero: `pt-12 pb-16` di mobile.
  Halaman case study memakai `py-10 sm:py-14` per blok.

---

## 4. Komponen

### Header
Sticky, tinggi 64px, background dengan backdrop-blur tipis dan border-bottom
1px. Nama di kiri (bukan logo), nav mono-xs uppercase di kanan, toggle tema
paling kanan. Tanpa mega menu, tanpa hamburger di desktop.

Di bawah breakpoint `sm`, nav diganti hamburger: dua garis 1px yang jadi
silang saat terbuka, dengan panel turun di bawah header (bukan overlay layar
penuh, karena menu empat item tidak perlu mengambil alih seluruh layar).
Toggle tema pindah ke dalam panel supaya bar tetap bersih. Tutup lewat
Escape, klik di luar, atau memilih link. Tombolnya 44x44px sesuai target
sentuh minimum.

### Hero
Kiri-aligned, bukan center, dan memakai asimetri grid: teks di kolom 1-7,
portrait di kolom 9-12. `display` untuk nama peran, `body-lg` untuk headline,
satu baris mono untuk lokasi + status ketersediaan. Dua CTA: `Download CV`
(primary, solid) dan `View Work` (ghost, outline).

Portrait hitam-putih berlatar hitam, diberi border 1px sehingga di tema
terang ia terbaca sebagai plat foto yang disengaja, bukan blok gelap yang
nyasar. Caption di bawahnya memuat nama, karena `h1` berisi peran, bukan nama.
Tanpa ilustrasi, tanpa animasi masuk yang lama.

### Project list item (komponen inti)
```
01                                                    2025
PropTradingDash v2                                      →
Production TypeScript monorepo powering the dashboard,
checkout, and gateway of a prop-trading platform.
TYPESCRIPT · REACT · BUN · CYPRESS
─────────────────────────────────────────────────────────
```
- Nomor & tahun: `mono-xs`, `--text-faint`
- Judul: `h3`, `--text`
- Tagline: `body`, `--text-muted`, max 68ch
- Stack: `mono-xs` uppercase, `--text-faint`, dipisah `·`
- Seluruh baris adalah link. Hover: judul pindah ke `--accent`, panah geser
  4px, garis bawah menguat ke `--border-strong`. Tanpa scale, tanpa shadow.
- Badge status untuk `in-development` / `preview` — mono-xs, border 1px.

### Case study page
Urutan tetap: judul → meta bar (role, tahun, konteks, stack, link) →
Problem → Solution → Highlights → **Challenges** → Metrics → gallery.

`Challenges` mendapat perlakuan visual paling kuat setelah judul — ini bagian
yang dibaca engineer saat mewawancara. Tiap challenge: judul `h3` + paragraf,
dipisah garis tipis. Bukan card, bukan accordion (jangan sembunyikan bagian
terbaik di balik klik).

`Metrics` render sebagai baris angka besar mono dengan label kecil. Kalau
`metrics` kosong, section-nya tidak dirender sama sekali — bukan menampilkan
"coming soon".

### Skills
Dikelompokkan per kategori, tiap item chip mono-xs dengan border 1px.
**Tidak ada progress bar persentase.**

### Contact / footer
Email, LinkedIn, GitHub, Download CV. Teks besar, bukan ikon kecil.
Tanpa form — recruiter menyalin email, tidak mengisi form.

---

## 5. Motion

Anggaran gerak sengaja kecil:

- `fade-up` 400ms `cubic-bezier(.16,1,.3,1)`, translate 12px, **sekali saja**
  saat elemen masuk viewport pertama kali.
- Hover: 150ms, hanya color dan transform kecil.
- Page transition: tidak ada.
- `prefers-reduced-motion: reduce` → semua animasi jadi 0ms.

Tanpa parallax, tanpa marquee, tanpa cursor kustom, tanpa preloader.
Tanpa library animasi (CSS + Intersection Observer cukup).

---

## 6. Performance budget

Diperlakukan sebagai requirement, bukan aspirasi — karena situs ini
mengklaim keahlian performance.

| Metrik | Target |
|---|---|
| Lighthouse Performance (mobile) | >= 95 |
| LCP | < 1.5s |
| CLS | < 0.05 |
| JS (first load, gzipped) | < 100 KB |
| Font | 2 family, subset latin, `display: swap`, self-hosted |

Aturan: semua gambar lewat `next/image` dengan `width`/`height` eksplisit,
static export, zero client-side JS untuk konten yang bisa statis.

---

## 7. Accessibility

- Semantic HTML: satu `h1` per halaman, hierarki heading tidak melompat.
- Focus ring terlihat: 2px `--accent`, offset 2px. Jangan pernah `outline: none`.
- Semua link project punya nama yang bermakna (bukan "read more").
- Kontras minimum AA di kedua tema, diverifikasi bukan diasumsikan.
- Toggle tema punya `aria-label` dan mempertahankan pilihan di `localStorage`
  dengan try/catch (bisa gagal di private window).
