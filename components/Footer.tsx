import { profile } from '@/data/profile';

// Teks besar, bukan ikon kecil. Tanpa form — recruiter menyalin email,
// tidak mengisi form.
const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: '/in/ibnukasyfulhaq', href: profile.linkedin },
  { label: 'GitHub', value: '/IbnuKasyful', href: profile.github },
  { label: 'Résumé', value: 'Download PDF', href: profile.cvUrl },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:px-8">
        <p className="t-mono text-faint">Get in touch</p>

        <h2 className="t-h1 measure mt-6">
          Open to full-time and remote roles. The fastest way to reach me is email.
        </h2>

        <ul className="mt-14 grid gap-px border-t border-line sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.label} className="border-b border-line">
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex items-baseline justify-between gap-4 py-5"
              >
                <span className="t-mono text-faint">{link.label}</span>
                <span className="t-h3 text-ink transition-colors duration-150 group-hover:text-accent">
                  {link.value}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap sm:mt-16 items-center justify-between gap-4">
          <p className="t-mono text-faint">
            {profile.location} · {profile.phone}
          </p>
          <p className="t-mono text-faint">
            Built with Next.js. No page builder involved.
          </p>
        </div>
      </div>
    </footer>
  );
}
