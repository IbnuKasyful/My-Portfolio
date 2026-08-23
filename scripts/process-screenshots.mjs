// Mengubah screenshot full-page (1920 x ~10000) menjadi tiga turunan:
//   -hero.webp   crop viewport atas, 1600w  -> gambar utama case study
//   -full.webp   full-page, 1100w           -> ditampilkan di frame scrollable
//   -thumb.webp  crop atas, 640w            -> baris arsip
//
// Jalankan: node scripts/process-screenshots.mjs            (semua)
//           node scripts/process-screenshots.mjs smk-cbm-web  (slug tertentu saja)

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'Projects Screenshot';
const OUT = 'public/img';

// nama file sumber -> slug project. Yang tidak terdaftar diabaikan.
const MAP = {
  'Bakul Kurma.png': 'bakul-kurma',
  'Clearfield.png': 'clearfield-website',
  'Dubai Ongefilterd.png': 'dubai-ongefilterd',
  'ICWM.png': 'icwm-main-web',
  'Atty & Partners.png': 'atty-partners',
  'Cassapos.png': 'cassapos',
  'Fit by Fina.png': 'fit-by-fina',
  'Formarack.png': 'formarack',
  'Northvale Accounting.png': 'northvale-accounting',
  'Notaris Nisa Sabrina.png': 'notaris-nissa-sabrina',
  'ReniAssist.png': 'reni-assist',
  'SMK Citra Bangsa Mandiri Purwokerto.png': 'smk-cbm-web',
  // Checkout storefront live yang berjalan di atas plugin. Layar admin
  // tetap tidak dipublikasikan (lihat screensWithheld di projects.ts).
  'YPF Plugin.png': 'yourpropfirm-woocommerce-plugin',
  // Situs live sekarang bukan hasil kerja Ibnu lagi, jadi screenshot ini
  // adalah arsip build miliknya (Okt 2025) dan tidak ditautkan ke live URL.
  'Miftahul Jannah Akbar.png': 'miftahul-jannah-akbar',
  // 'Dubai Trade Mission.png'   — dilewati: belum ada entri project-nya
};

const HERO_CROP = 1200; // tinggi viewport yang diambil dari atas

// Region yang diblur sebelum screenshot diturunkan. Dipakai untuk menyamarkan
// brand pihak ketiga: yang relevan bagi portfolio adalah mekanik halamannya,
// bukan logo kliennya. Koordinat dalam piksel sumber (1920w).
const MASKS = {
  'yourpropfirm-woocommerce-plugin': [
    { left: 806, top: 48, width: 306, height: 96 }, // logo storefront klien
  ],
};

// Mengembalikan path sumber apa adanya, atau buffer PNG yang region-nya sudah
// diblur bila slug ini punya MASKS.
async function loadSource(src, slug) {
  const regions = MASKS[slug];
  if (!regions?.length) return src;

  const overlays = await Promise.all(
    regions.map(async (r) => ({
      input: await sharp(src).extract(r).blur(18).toBuffer(),
      left: r.left,
      top: r.top,
    })),
  );

  return sharp(src).composite(overlays).png().toBuffer();
}

fs.mkdirSync(OUT, { recursive: true });

const only = process.argv.slice(2);
const rows = [];

for (const [file, slug] of Object.entries(MAP)) {
  if (only.length && !only.includes(slug)) continue;
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) {
    console.warn(`SKIP (tidak ada): ${file}`);
    continue;
  }

  const input = await loadSource(src, slug);
  const meta = await sharp(input).metadata();
  const cropHeight = Math.min(HERO_CROP, meta.height);

  const hero = path.join(OUT, `${slug}-hero.webp`);
  await sharp(input)
    .extract({ left: 0, top: 0, width: meta.width, height: cropHeight })
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(hero);

  const full = path.join(OUT, `${slug}-full.webp`);
  await sharp(input)
    .resize({ width: 1100, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(full);

  const thumb = path.join(OUT, `${slug}-thumb.webp`);
  await sharp(input)
    .extract({ left: 0, top: 0, width: meta.width, height: cropHeight })
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(thumb);

  const dims = await Promise.all([sharp(hero).metadata(), sharp(full).metadata()]);
  const kb = (p) => Math.round(fs.statSync(p).size / 1024);

  rows.push({ slug, hero: dims[0], full: dims[1], kb: [kb(hero), kb(full), kb(thumb)] });
  console.log(
    `${slug.padEnd(24)} hero ${dims[0].width}x${dims[0].height} ${kb(hero)}KB  ` +
      `full ${dims[1].width}x${dims[1].height} ${kb(full)}KB  thumb ${kb(thumb)}KB`,
  );
}

const total = rows.reduce((n, r) => n + r.kb.reduce((a, b) => a + b, 0), 0);
console.log(`\n${rows.length} project diproses — total ${(total / 1024).toFixed(1)} MB`);

// Cetak potongan siap-tempel untuk data/projects.ts
console.log('\n--- dimensi untuk data/projects.ts ---');
for (const r of rows) {
  console.log(`${r.slug}: hero ${r.hero.width}x${r.hero.height}, full ${r.full.width}x${r.full.height}`);
}
