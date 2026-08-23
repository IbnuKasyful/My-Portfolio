import type { Metadata } from 'next';
import Link from 'next/link';

import { ArchiveRow, ProjectRow } from '@/components/ProjectRow';
import { archiveProjects, byCategory, featuredProjects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Case studies and an archive of client work: web applications, WordPress plugins, e-commerce stores, and marketing sites.',
};

export default function ProjectsPage() {
  const groups = byCategory([...archiveProjects]);
  const total = featuredProjects.length;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-20 lg:px-8">
      <p className="t-mono text-faint">All projects</p>

      <h1 className="t-h1 measure mt-6">
        {featuredProjects.length} case studies and {archiveProjects.length} further client
        projects.
      </h1>

      <p className="t-lead measure mt-6">
        Case studies cover the work with something to explain: architecture, integrations,
        decisions. The archive lists client sites built on WordPress where the interesting part
        was delivery, not engineering.
      </p>

      {/* ---------- Case studies ---------- */}
      <section className="mt-16 sm:mt-24">
        <div className="flex items-baseline justify-between border-b border-line pb-4">
          <p className="t-mono text-faint">Case studies</p>
          <p className="t-mono t-mono-num text-faint">{String(total).padStart(2, '0')}</p>
        </div>

        <ul>
          {featuredProjects.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} total={total} />
          ))}
        </ul>
      </section>

      {/* ---------- Archive, dikelompokkan per kategori ---------- */}
      <section className="mt-16 sm:mt-24">
        <div className="flex items-baseline justify-between border-b border-line pb-4">
          <p className="t-mono text-faint">Archive</p>
          <p className="t-mono t-mono-num text-faint">
            {String(archiveProjects.length).padStart(2, '0')}
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.category} className="mt-14 first:mt-10">
            <p className="t-mono text-accent">{group.label}</p>
            <ul className="mt-4">
              {group.items.map((project) => (
                <ArchiveRow key={project.slug} project={project} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Link
        href="/"
        className="t-mono group mt-20 inline-flex items-center gap-2 text-faint transition-colors duration-150 hover:text-accent"
      >
        <span aria-hidden className="transition-transform duration-150 group-hover:-translate-x-1">
          ←
        </span>
        Back to home
      </Link>
    </div>
  );
}
