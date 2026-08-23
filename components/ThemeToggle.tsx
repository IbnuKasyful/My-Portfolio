'use client';

import { useEffect, useState } from 'react';

type Choice = 'system' | 'light' | 'dark';

function read(): Choice {
  try {
    const v = localStorage.getItem('theme');
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

export function ThemeToggle() {
  const [choice, setChoice] = useState<Choice>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setChoice(read());
    setMounted(true);
  }, []);

  function apply(next: Choice) {
    setChoice(next);
    const root = document.documentElement;
    if (next === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', next);
    }
    try {
      if (next === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
    } catch {
      // private window / storage diblokir — tema tetap berlaku untuk sesi ini
    }
  }

  // Urutan siklus: system -> light -> dark -> system
  const next: Choice = choice === 'system' ? 'light' : choice === 'light' ? 'dark' : 'system';
  const label = mounted ? choice : 'system';

  return (
    <button
      type="button"
      onClick={() => apply(next)}
      aria-label={`Theme: ${label}. Switch to ${next}.`}
      className="t-mono cursor-pointer text-faint transition-colors duration-150 hover:text-ink"
    >
      {label}
    </button>
  );
}
