'use client'

import { Fragment, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { JourneyConnector } from '@/components/journey-connector'
import { ProjectCover } from '@/components/project-cover'
import { cn } from '@/lib/utils'
import { useInView } from '@/hooks/use-in-view'
import type { Project } from '@/lib/projects'

type Kind = 'design' | 'research'
type Stop = Pick<Project, 'slug' | 'title' | 'org' | 'role' | 'timeline' | 'summary' | 'skills'> &
  Partial<Pick<Project, 'image' | 'imageAlt' | 'imageStyle' | 'logoName' | 'cover' | 'band' | 'overview' | 'sections' | 'year' | 'stamp' | 'tags'>> & {
    kind?: Kind
    /** A stop with no case study yet: shown, but not linked. */
    comingSoon?: boolean
  }

const KIND_LABEL: Record<Kind, string> = { design: 'Product Design', research: 'UX Research' }

/** Shape marker for each kind: a filled dot for design, a hollow diamond for research. */
function KindMark({ kind, className }: { kind: Kind; className?: string }) {
  return kind === 'research' ? (
    <span aria-hidden="true" className={cn('inline-block size-2.5 rotate-45 border-[1.5px] border-accent', className)} />
  ) : (
    <span aria-hidden="true" className={cn('inline-block size-2.5 rounded-full bg-accent', className)} />
  )
}

function CompactStop({ project, index }: { project: Stop; index: number }) {
  const { ref, inView } = useInView<HTMLElement>(0.2)
  const kind: Kind = project.kind ?? 'design'
  const imageFirst = index % 2 === 0
  const href = `/work/${project.slug}`

  return (
    <article
      ref={ref}
      aria-labelledby={`${project.slug}-title`}
      className={cn(
        'grid items-center gap-6 transition-all duration-700 ease-out motion-reduce:transition-none md:grid-cols-2 md:gap-12',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
    >
      <div className={cn('mx-auto w-full max-w-[12rem] md:max-w-[15rem]', !imageFirst && 'md:order-2')}>
        {project.image ? (
          <ProjectCover project={project as Project} sizes="240px" />
        ) : (
          <div
            role="img"
            aria-label={`Image placeholder for ${project.title}`}
            className="flex aspect-[4/3] w-full items-center justify-center rounded-[1rem] border-2 border-dashed border-foreground/15 text-center text-sm text-muted-foreground"
          >
            Image to come
          </div>
        )}
      </div>

      <div className={cn('max-w-xl', imageFirst ? 'md:justify-self-start' : 'md:order-1 md:justify-self-end')}>
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-[0.12em] uppercase">
          <span className="inline-flex items-center gap-2 text-accent">
            <KindMark kind={kind} />
            {KIND_LABEL[kind]}
          </span>
          <span aria-hidden="true" className="text-muted-foreground">
            /
          </span>
          <span className="text-muted-foreground">{project.org}</span>
        </p>
        <h3 id={`${project.slug}-title`} className="mt-2 font-serif text-4xl tracking-tight text-balance md:text-5xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {project.role}
          <span aria-hidden="true">{' · '}</span>
          {project.timeline}
        </p>
        <p className="mt-3 leading-relaxed text-pretty text-foreground/80">{project.summary}</p>
        {project.comingSoon ? (
          <p className="mt-4 text-sm font-medium text-muted-foreground">Case study coming soon</p>
        ) : (
          <Link
            href={href}
            className="group mt-4 inline-flex items-center gap-1.5 font-medium text-accent hover:text-foreground"
          >
            Read the case study
            <span className="sr-only">{` for ${project.title}`}</span>
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </article>
  )
}

const FILTERS: { value: 'all' | Kind; label: string }[] = [
  { value: 'all', label: 'All work' },
  { value: 'design', label: 'Product Design' },
  { value: 'research', label: 'UX Research' },
]

/** Draft: a tighter journey with a design / research label on every stop and a filter on top. */
export function CompactJourney({ stops }: { stops: Stop[] }) {
  const [filter, setFilter] = useState<'all' | Kind>('all')
  const visible = stops.filter((s) => filter === 'all' || (s.kind ?? 'design') === filter)
  const x = (i: number) => (i % 2 === 0 ? 25 : 75)

  return (
    <section id="journey" aria-labelledby="journey-title" className="site-container scroll-mt-24 pt-6">
      <div className="mb-10 flex flex-col gap-4 border-b border-foreground/15 pb-4 md:flex-row md:items-end md:justify-between">
        <h2 id="journey-title" className="font-serif text-3xl tracking-tight md:text-4xl">
          Selected work
        </h2>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-6 gap-y-2">
          {FILTERS.map((f) => {
            const count = f.value === 'all' ? stops.length : stops.filter((s) => (s.kind ?? 'design') === f.value).length
            const active = filter === f.value
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.value)}
                className={cn(
                  'relative inline-flex items-center gap-2 py-1 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-[17px] after:h-0.5 after:bg-accent after:transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  active ? 'text-foreground after:scale-x-100' : 'text-muted-foreground after:scale-x-0 hover:text-foreground',
                )}
              >
                {f.value !== 'all' ? <KindMark kind={f.value} /> : null}
                {f.label}
                <span className="text-muted-foreground">({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      {visible.map((project, index) => (
        <Fragment key={project.slug}>
          <CompactStop project={project} index={index} />
          <JourneyConnector
            from={x(index)}
            to={index < visible.length - 1 ? x(index + 1) : 50}
            className="h-16 md:h-24"
          />
        </Fragment>
      ))}
    </section>
  )
}
