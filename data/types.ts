// Schema data portfolio. Dipakai oleh profile.ts dan projects.ts.

export type ProjectCategory =
  | 'webapp'      // aplikasi web / dashboard
  | 'plugin'      // custom plugin / package
  | 'ecommerce'   // toko online / transaksi
  | 'website';    // company profile, landing page, institusi

export type ProjectContext =
  | 'Client project, freelance'
  | 'Team project, QuantTechnology Group';

export interface Metric {
  label: string;          // "PageSpeed (Mobile)"
  before?: string;        // "45"  — opsional
  after: string;          // "92"
  note?: string;
}

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;              // 1 kalimat untuk kartu
  category: ProjectCategory;
  context: ProjectContext;
  featured: boolean;            // true = tampil di homepage + punya case study penuh
  year: number;
  client?: string;
  industry?: string;
  role?: string;                // peran spesifik & jujur (kosongkan bila tidak diklaim)
  teamNote?: string;            // konteks tim, mis. jumlah kontributor
  status?: 'live' | 'in-development' | 'preview'; // default: live
  liveUrl?: string;
  repoUrl?: string;
  repoPrivate?: boolean;

  // --- isi case study (featured saja) ---
  problem?: string;
  solution?: string;
  highlights?: string[];        // fitur / hasil kerja utama
  challenges?: { title: string; detail: string }[];  // paling dilirik engineer
  metrics?: Metric[];           // TODO: diisi setelah pengukuran

  stack: string[];

  // Screenshot full-page diproses jadi tiga turunan oleh
  // scripts/process-screenshots.mjs
  cover?: Shot;      // crop viewport atas  -> gambar utama case study
  fullShot?: Shot;   // full-page           -> frame yang bisa di-scroll
  thumb?: string;    // 640w                -> baris arsip
  // Alasan tidak ada screenshot. Dirender di tempat section Screens,
  // supaya absennya gambar terbaca sebagai keputusan, bukan kelalaian.
  screensWithheld?: string;
  // Catatan status singkat, mis. situs live sudah tidak dipegang lagi.
  note?: string;
  images: { src: string; alt: string; type: 'desktop' | 'mobile' }[]; // screenshot tambahan
}
