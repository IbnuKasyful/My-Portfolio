import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BrowserFrame } from '@/components/BrowserFrame';
import { StatusBadge } from '@/components/ProjectRow';
import { categoryLabels, getProject, projectSlugs } from '@/lib/projects';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline },
  };
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-10 sm:py-14">
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-12">
        <p className="t-mono text-faint sm:col-span-3">{label}</p>
        <div className="sm:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const meta: { label: string; value: string }[] = [
    { label: 'Year', value: String(project.year) },
    { label: 'Type', value: categoryLabels[project.category] },
    { label: 'Context', value: project.context },
  ];
  if (project.client) meta.push({ label: 'Client', value: project.client });
  if (project.industry) meta.push({ label: 'Industry', value: project.industry });
  if (project.role) meta.push({ label: 'Role', value: project.role });

  const hasMetrics = Boolean(project.metrics?.length);
  const hasImages = project.images.length > 0;

  return (
    <article className="mx-auto max-w-[1200px] px-6 py-12 sm:py-20 lg:px-8">
      <Link
        href="/projects"
        className="t-mono group inline-flex items-center gap-2 text-faint transition-colors duration-150 hover:text-accent"
      >
        <span aria-hidden className="transition-transform duration-150 group-hover:-translate-x-1">
          ←
        </span>
        All projects
      </Link>

      {/* ---------- Judul ---------- */}
      <header className="mt-12">
        <div className="flex flex-wrap items-center gap-3">
          <p className="t-mono text-accent">{categoryLabels[project.category]}</p>
          <StatusBadge status={project.status} />
        </div>

        <h1 className="t-h1 mt-5">{project.title}</h1>
        <p className="t-lead measure mt-6">{project.tagline}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="t-mono border border-ink bg-ink px-4 py-2.5 text-bg transition-opacity duration-150 hover:opacity-85"
            >
              Visit site ↗
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="t-mono border border-line px-4 py-2.5 text-ink transition-colors duration-150 hover:border-line-strong hover:text-accent"
            >
              Source ↗
            </a>
          ) : null}
          {project.repoPrivate ? (
            <span className="t-mono border border-dashed border-line px-4 py-2.5 text-faint">
              Private repository
            </span>
          ) : null}
        </div>
      </header>

      {/* ---------- Cover ---------- */}
      {project.cover ? (
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
          className="mt-10 h-auto w-full border border-line sm:mt-16"
        />
      ) : null}

      {/* ---------- Meta bar ---------- */}
      <dl className="mt-10 grid gap-px border-y border-line sm:mt-16 sm:grid-cols-3">
        {meta.map((item) => (
          <div key={item.label} className="border-b border-line py-5 sm:border-b-0">
            <dt className="t-mono text-faint">{item.label}</dt>
            <dd className="mt-2 text-sm text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>

      {project.teamNote ? (
        <p className="measure mt-6 text-sm text-muted">{project.teamNote}</p>
      ) : null}

      <div className="mt-10 sm:mt-16">
        {project.problem ? (
          <Block label="Problem">
            <p className="measure text-muted">{project.problem}</p>
          </Block>
        ) : null}

        {project.solution ? (
          <Block label="Solution">
            <p className="measure text-ink">{project.solution}</p>
          </Block>
        ) : null}

        {project.highlights?.length ? (
          <Block label="What I built">
            <ul className="measure space-y-3">
              {project.highlights.map((item) => (
                <li key={item.slice(0, 28)} className="flex gap-3 text-muted">
                  <span aria-hidden className="text-faint">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Block>
        ) : null}

        {/* Challenges: perlakuan visual terkuat. Bukan accordion —
            jangan sembunyikan bagian terbaik di balik klik. */}
        {project.challenges?.length ? (
          <section className="border-t border-line py-10 sm:py-14">
            <p className="t-mono text-faint">Engineering challenges</p>

            <div className="mt-10">
              {project.challenges.map((challenge, i) => (
                <div
                  key={challenge.title}
                  className="grid gap-x-8 gap-y-4 border-b border-line py-10 first:pt-0 last:border-b-0 sm:grid-cols-12"
                >
                  <p className="t-mono t-mono-num text-faint sm:col-span-1">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h2 className="t-h3 sm:col-span-4">{challenge.title}</h2>
                  <p className="measure text-muted sm:col-span-7">{challenge.detail}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Metrics kosong => section tidak dirender sama sekali.
            Bukan menampilkan "coming soon". */}
        {hasMetrics ? (
          <Block label="Results">
            <dl className="grid gap-10 sm:grid-cols-3">
              {project.metrics!.map((metric) => (
                <div key={metric.label}>
                  <dd className="t-mono-num text-3xl text-ink">
                    {metric.before ? (
                      <>
                        <span className="text-faint">{metric.before}</span>
                        <span className="text-faint"> → </span>
                      </>
                    ) : null}
                    {metric.after}
                  </dd>
                  <dt className="t-mono mt-3 text-faint">{metric.label}</dt>
                  {metric.note ? (
                    <p className="mt-2 text-sm text-muted">{metric.note}</p>
                  ) : null}
                </div>
              ))}
            </dl>
          </Block>
        ) : null}

        <Block label="Stack">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="t-mono border border-line px-2.5 py-1 text-muted">
                {item}
              </li>
            ))}
          </ul>
        </Block>

        {project.fullShot || hasImages ? (
          <section className="border-t border-line py-10 sm:py-14">
            <p className="t-mono text-faint">Screens</p>

            {/* Sebagian project hanya boleh menampilkan sebagian permukaannya.
                Catatannya ikut dirender di sini supaya yang absen tetap
                terbaca sebagai keputusan, bukan kelalaian. */}
            {project.screensWithheld ? (
              <p className="measure mt-4 text-muted">{project.screensWithheld}</p>
            ) : null}

            <div className="mt-8 space-y-10">
              {project.fullShot ? (
                <BrowserFrame
                  shot={project.fullShot}
                  url={project.liveUrl}
                  label={project.title}
                />
              ) : null}

              {project.images.map((image) => (
                <figure key={image.src}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.type === 'mobile' ? 420 : 1600}
                    height={image.type === 'mobile' ? 900 : 1000}
                    className="h-auto w-full border border-line"
                    sizes={image.type === 'mobile' ? '(max-width: 640px) 100vw, 420px' : '100vw'}
                  />
                </figure>
              ))}
            </div>
          </section>
        ) : project.screensWithheld ? (
          <section className="border-t border-line py-10 sm:py-14">
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-12">
              <p className="t-mono text-faint sm:col-span-3">Screens</p>
              <p className="measure text-muted sm:col-span-9">{project.screensWithheld}</p>
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
