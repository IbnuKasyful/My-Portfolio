import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  // Static export: seluruh halaman sudah static, dideploy sebagai HTML ke Cloudflare.
  output: 'export',
  trailingSlash: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Cloudflare static hosting tidak menjalankan Next image optimizer.
    unoptimized: true,
  },
};

export default nextConfig;
