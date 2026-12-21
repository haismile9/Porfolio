import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { displayUrl, getProject, projects } from '@/data/projects'
import { localePath, type Locale } from '@/i18n/config'
import { pageMetadata } from '@/lib/site'

const copy = {
  vi: {
    back: '← Tất cả dự án',
    highlights: 'Điểm chính',
    technologies: 'Công nghệ',
    links: 'Liên kết',
    screenshot: (title: string) => `Ảnh chụp màn hình ${title}`,
  },
  en: {
    back: '← All projects',
    highlights: 'Highlights',
    technologies: 'Technologies',
    links: 'Links',
    screenshot: (title: string) => `Screenshot of ${title}`,
  },
} satisfies Record<Locale, unknown>

interface ProjectPageProps {
  params: { lang: Locale; slug: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProject(params.slug)
  if (!project) return {}

  return pageMetadata({
    title: project.title,
    description: project.description[params.lang],
    path: `/projects/${project.slug}`,
    lang: params.lang,
  })
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug)
  if (!project) notFound()

  const t = copy[params.lang]
  const details = project.details?.[params.lang]

  return (
    <article>
      <Link href={localePath(params.lang, '/projects')} className="text-classic-accent hover:underline">
        {t.back}
      </Link>

      <header className="mb-6 mt-4">
        <h1 className="text-4xl font-bold leading-tight">{project.title}</h1>
        <p className="mt-3">{project.description[params.lang]}</p>
      </header>

      <div className="relative aspect-[16/9] w-full overflow-hidden border border-paper-border bg-paper-code">
        <Image
          src={project.image}
          alt={t.screenshot(project.title)}
          fill
          priority
          sizes="(min-width: 1024px) 840px, 100vw"
          className="object-cover"
        />
      </div>

      {details && (
        <>
          <div className="mt-6 space-y-4">
            {details.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h2 className="mb-3 mt-10 text-2xl font-bold leading-snug">{t.highlights}</h2>
          <ul className="list-disc space-y-1 pl-5">
            {details.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </>
      )}

      {project.screenshot && (
        <Image
          src={project.screenshot.src}
          alt={t.screenshot(project.title)}
          width={project.screenshot.width}
          height={project.screenshot.height}
          sizes="260px"
          className="mx-auto mt-8 h-auto w-[260px] border border-paper-border"
        />
      )}

      <h2 className="mb-3 mt-10 text-2xl font-bold leading-snug">{t.technologies}</h2>
      <p className="font-fira text-[13px] text-ink-muted">{project.technologies.join(' · ')}</p>

      <h2 className="mb-3 mt-10 text-2xl font-bold leading-snug">{t.links}</h2>
      <ul className="space-y-1">
        <li>
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="break-all text-classic-accent hover:underline">
            {displayUrl(project.link)}
          </a>
        </li>
        {project.dribbble && (
          <li>
            <a href={project.dribbble} target="_blank" rel="noopener noreferrer" className="text-classic-accent hover:underline">
              Dribbble
            </a>
          </li>
        )}
      </ul>
    </article>
  )
}
