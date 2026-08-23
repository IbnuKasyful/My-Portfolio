import Link from 'next/link';

import { MobileNav } from '@/components/MobileNav';
import { ThemeToggle } from '@/components/ThemeToggle';
import { profile } from '@/data/profile';

const nav = [
  { href: '/#work', label: 'work' },
  { href: '/#about', label: 'about' },
  { href: '/projects', label: 'archive' },
  { href: profile.cvUrl, label: 'cv' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="t-mono text-ink transition-colors duration-150 hover:text-accent"
        >
          {profile.name}
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-7 sm:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="t-mono text-faint transition-colors duration-150 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <span aria-hidden className="h-3 w-px bg-line-strong" />
          <ThemeToggle />
        </nav>

        {/* Mobile */}
        <MobileNav items={nav} />
      </div>
    </header>
  );
}
