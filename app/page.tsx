import Image from 'next/image';
import Link from 'next/link';

import { ProjectRow } from '@/components/ProjectRow';
import { Reveal } from '@/components/Reveal';
import { profile } from '@/data/profile';
import { archiveProjects, featuredProjects } from '@/lib/projects';

function SectionLabel({ children, count }: { children: string; count?: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-line pb-4">
      <p className="t-mono text-faint">{children}</p>
      {count ? <p className="t-mono t-mono-num text-faint">{count}</p> : null}
    </div>
  );
}

export default function Home() {
  const total = featuredProjects.length;

  return (
    <>
      {/* ---------- Hero: teks kiri, portrait kanan (kolom 9-12) ---------- */}
      <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 sm:pt-28 sm:pb-24 lg:px-8">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-12 sm:gap-y-14">
          <div className="sm:col-span-7">
            <p className="t-mono text-faint">
              {profile.location} · Open to remote · Available for opportunities
            </p>

            <h1 className="t-display mt-8">{profile.title}</h1>

            <p className="t-mono mt-6 text-accent">{profile.subtitle}</p>

            <p className="t-lead measure mt-10">{profile.headline}</p>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href={profile.cvUrl}
                className="t-mono border border-ink bg-ink px-5 py-3 text-bg transition-opacity duration-150 hover:opacity-85"
              >
                Download CV
              </a>
              <Link
                href="#work"
                className="t-mono border border-line px-5 py-3 text-ink transition-colors duration-150 hover:border-line-strong hover:text-accent"
              >
                View work
              </Link>
            </div>
          </div>

          {/* Portrait berlatar hitam, jadi diberi border tipis supaya terbaca
              sebagai plat foto yang disengaja, bukan blok gelap yang nyasar. */}
          <figure className="sm:col-span-4 sm:col-start-9">
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              width={profile.portrait.width}
              height={profile.portrait.height}
              priority
              sizes="(max-width: 640px) 60vw, 360px"
              className="h-auto w-3/5 border border-line sm:w-full"
            />
            <figcaption className="mt-4">
              <span className="block text-ink">{profile.name}</span>
              <span className="t-mono mt-1 block text-faint">
                {profile.yearsExperience} years building for the web
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Selected work: editorial list ---------- */}
      <section id="work" className="mx-auto max-w-[1200px] px-6 py-10 sm:py-16 lg:px-8">
        <SectionLabel count={`01/${String(total).padStart(2, '0')}`}>
          Selected work
        </SectionLabel>

        <ul>
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={Math.min(i, 4) * 60}>
              <ProjectRow project={project} index={i} total={total} />
            </Reveal>
          ))}
        </ul>

        <Link
          href="/projects"
          className="t-mono group mt-10 inline-flex items-center gap-2 text-faint transition-colors duration-150 hover:text-accent"
        >
          {archiveProjects.length} more projects in the archive
          <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:px-8">
        <SectionLabel>About</SectionLabel>

        <div className="mt-12 grid gap-12 sm:grid-cols-12">
          <div className="sm:col-span-8">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="measure mb-6 text-muted last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="t-mono space-y-6 text-faint sm:col-span-4">
            <div>
              <dt>Experience</dt>
              <dd className="mt-1 normal-case text-ink">{profile.yearsExperience} years</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd className="mt-1 normal-case text-ink">{profile.location}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd className="mt-1 normal-case text-ink">
                {profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:px-8">
        <SectionLabel>Experience</SectionLabel>

        <ul className="mt-4">
          {profile.experience.map((job) => (
            <li key={`${job.company}-${job.role}`} className="border-b border-line py-10">
              <div className="grid gap-x-8 gap-y-4 sm:grid-cols-12">
                <p className="t-mono t-mono-num text-faint sm:col-span-3">{job.period}</p>

                <div className="sm:col-span-9">
                  <h3 className="t-h3">{job.role}</h3>
                  <p className="t-mono mt-2 text-faint">{job.company}</p>

                  <ul className="measure mt-5 space-y-2">
                    {job.points.map((point) => (
                      <li key={point.slice(0, 24)} className="flex gap-3 text-muted">
                        <span aria-hidden className="text-faint">
                          ·
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Skills: chip, tanpa progress bar ---------- */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:px-8">
        <SectionLabel>Stack</SectionLabel>

        <div className="mt-4">
          {Object.entries(profile.skills).map(([group, items]) => (
            <div key={group} className="grid gap-x-8 gap-y-4 border-b border-line py-8 sm:grid-cols-12">
              <p className="t-mono text-faint sm:col-span-3">{group}</p>
              <ul className="flex flex-wrap gap-2 sm:col-span-9">
                {items.map((item) => (
                  <li key={item} className="t-mono border border-line px-2.5 py-1 text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Education & certifications ---------- */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:px-8">
        <SectionLabel>Education & certifications</SectionLabel>

        <div className="mt-12 grid gap-12 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <h3 className="t-h3">{profile.education.degree}</h3>
            <p className="t-mono mt-2 text-faint">
              {profile.education.school} · {profile.education.period}
            </p>
            <p className="t-mono mt-1 text-faint">{profile.education.detail}</p>

            <ul className="measure mt-6 space-y-2">
              {profile.education.highlights.map((item) => (
                <li key={item.slice(0, 24)} className="flex gap-3 text-muted">
                  <span aria-hidden className="text-faint">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="space-y-3 sm:col-span-6">
            {profile.certifications.map((cert) => (
              <li key={cert} className="border-b border-line pb-3 text-muted">
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
