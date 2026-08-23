import Image from 'next/image';
import Link from 'next/link';

import type { Project } from '@/data/types';

export function StatusBadge({ status }: { status?: Project['status'] }) {
  if (!status || status === 'live') return null;
  const label = status === 'in-development' ? 'In development' : 'Preview';
  return (
    <span className="t-mono border border-line-strong px-2 py-0.5 text-faint">{label}</span>
  );
}

// Komponen inti homepage. Seluruh baris adalah link.
// Hover: judul ke accent, panah geser 4px, garis bawah menguat.
// Tanpa scale, tanpa shadow.
export function ProjectRow({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const number = String(index + 1).padStart(2, '0');
  const stack = project.stack.slice(0, 4).join(' · ');

  return (
    <li className="border-b border-line transition-colors duration-150 hover:border-line-strong">
      <Link href={`/projects/${project.slug}`} className="group block py-8 sm:py-10">
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-12">
          <div className="t-mono flex items-baseline gap-3 text-faint sm:col-span-2">
            <span className="t-mono-num">{number}</span>
            <span aria-hidden className="hidden sm:inline">
              /
            </span>
            <span className="t-mono-num hidden sm:inline">{String(total).padStart(2, '0')}</span>
          </div>

          <div className="sm:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="t-h3 text-ink transition-colors duration-150 group-hover:text-accent">
                {project.title}
              </h3>
              <StatusBadge status={project.status} />
            </div>

            <p className="t-lead measure mt-3">{project.tagline}</p>

            <p className="t-mono mt-5 text-faint">{stack}</p>
          </div>

          <div className="flex items-baseline justify-between gap-4 sm:col-span-2 sm:justify-end">
            <span className="t-mono t-mono-num text-faint">{project.year}</span>
            <span
              aria-hidden
              className="text-faint transition-all duration-150 group-hover:translate-x-1 group-hover:text-accent"
            >
              →
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

// Baris ringkas untuk arsip: tanpa case study, langsung ke situs live.
export function ArchiveRow({ project }: { project: Project }) {
  const external = Boolean(project.liveUrl);
  const Wrapper = external ? 'a' : 'div';

  return (
    <li className="border-b border-line transition-colors duration-150 hover:border-line-strong">
      <Wrapper
        {...(external
          ? { href: project.liveUrl, target: '_blank', rel: 'noreferrer' }
          : {})}
        className="group block py-6"
      >
        <div className="grid gap-x-6 gap-y-3 sm:grid-cols-12">
          <div className="flex items-start gap-4 sm:col-span-7">
            {project.thumb ? (
              <Image
                src={project.thumb}
                alt=""
                width={640}
                height={400}
                sizes="112px"
                aria-hidden
                className="hidden h-14 w-28 shrink-0 border border-line object-cover object-top sm:block"
              />
            ) : (
              <span aria-hidden className="hidden h-14 w-28 shrink-0 border border-dashed border-line sm:block" />
            )}
            <div>
              <h3 className="text-ink transition-colors duration-150 group-hover:text-accent">
                {project.title}
              </h3>
              <p className="measure mt-1 text-sm text-muted">{project.tagline}</p>
              {project.note ? (
                <p className="t-mono measure mt-2 text-faint">{project.note}</p>
              ) : null}
            </div>
          </div>

          <p className="t-mono self-center text-faint sm:col-span-3">
            {project.stack.slice(0, 3).join(' · ')}
          </p>

          <div className="t-mono flex items-baseline justify-between gap-3 self-center text-faint sm:col-span-2 sm:justify-end">
            <span className="t-mono-num">{project.year}</span>
            {external ? (
              <span
                aria-hidden
                className="transition-all duration-150 group-hover:translate-x-1 group-hover:text-accent"
              >
                ↗
              </span>
            ) : null}
          </div>
        </div>
      </Wrapper>
    </li>
  );
}
