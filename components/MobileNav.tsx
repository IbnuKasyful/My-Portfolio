'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { ThemeToggle } from '@/components/ThemeToggle';

type Item = { href: string; label: string };

export function MobileNav({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close();
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    }

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div className="sm:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center"
      >
        {/* Dua garis tipis yang jadi silang saat terbuka. */}
        <span aria-hidden className="relative block h-3 w-6">
          <span
            className={`absolute left-0 block h-px w-6 bg-ink transition-transform duration-150 ${
              open ? 'top-1/2 rotate-45' : 'top-0'
            }`}
          />
          <span
            className={`absolute left-0 block h-px w-6 bg-ink transition-transform duration-150 ${
              open ? 'top-1/2 -rotate-45' : 'top-full'
            }`}
          />
        </span>
      </button>

      {/* Panel turun di bawah header. Bukan overlay layar penuh: menu
          empat item tidak perlu mengambil alih seluruh layar. */}
      <div
        ref={panelRef}
        id="mobile-nav"
        hidden={!open}
        className="absolute top-full right-0 left-0 border-b border-line bg-bg"
      >
        <nav className="px-6 py-2">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 font-mono text-sm uppercase tracking-[0.08em] text-ink transition-colors duration-150 last:border-b-0 hover:text-accent"
            >
              {item.label}
            </Link>
          ))}

          <div className="flex items-center justify-between border-t border-line py-4">
            <span className="t-mono text-faint">Theme</span>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </div>
  );
}
