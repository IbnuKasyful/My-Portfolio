import Image from 'next/image';

import type { Shot } from '@/data/types';

// Full-page screenshot setinggi 6000px tidak boleh dirender apa adanya —
// halaman jadi tak terbaca dan LCP hancur. Ditaruh di frame dengan tinggi
// tetap yang bisa di-scroll, jadi pembaca bisa menelusuri situsnya sendiri.
export function BrowserFrame({
  shot,
  url,
  label,
}: {
  shot: Shot;
  url?: string;
  label?: string;
}) {
  const display = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : (label ?? 'preview');

  return (
    <figure className="border border-line">
      <div className="flex items-center gap-3 border-b border-line bg-bg-subtle px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="t-mono truncate text-faint">{display}</span>
      </div>

      <div className="max-h-[36rem] overflow-y-auto overscroll-contain">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes="(max-width: 1024px) 100vw, 1100px"
          className="h-auto w-full"
        />
      </div>

      <figcaption className="t-mono border-t border-line px-4 py-2.5 text-faint">
        Scroll inside the frame to see the full page
      </figcaption>
    </figure>
  );
}
