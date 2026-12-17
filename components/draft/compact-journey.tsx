'use client'

import { Fragment } from 'react'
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
  const shifted = index % 2 === 1
  const href = `/work/${project.slug}`

  return (
    <article
      ref={ref}
      aria-labelledby={`${project.slug}-title`}
      className={cn(
        // Image and text sit together as one unit; every other unit steps to the right.
        'grid items-start gap-6 transition-all duration-700 ease-out motion-reduce:transition-none sm:grid-cols-[9rem_minmax(0,1fr)] md:w-[80%] md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 lg:w-[62%] lg:grid-cols-[13rem_minmax(0,1fr)]',
        shifted && 'md:ml-[20%] lg:ml-[30%]',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
    >
      <div className="w-full max-w-[11rem] sm:max-w-none">
        {project.image ? (
          <ProjectCover project={project as Project} className="aspect-square" sizes="208px" />
        ) : (
          <div
            role="img"
            aria-label={`Image placeholder for ${project.title}`}
            className="flex aspect-square w-full items-center justify-center rounded-[1rem] border-2 border-dashed border-foreground/15 text-center text-sm text-muted-foreground"
          >
            Image to come
          </div>
        )}
      </div>

      <div className="sm:pt-2">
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

/** Draft: a tighter journey. Each stop is an image + text unit, stepping left and right. */
export function CompactJourney({ stops }: { stops: Stop[] }) {
  // The path runs between image centers: about 8% across on the left, 38% when stepped right.
  const x = (i: number) => (i % 2 === 0 ? 8 : 38)

  return (
    <section id="journey" aria-labelledby="journey-title" className="site-container scroll-mt-24 pt-6">
      <h2 id="journey-title" className="sr-only">
        Selected projects, most recent first
      </h2>
      {stops.map((project, index) => (
        <Fragment key={project.slug}>
          <CompactStop project={project} index={index} />
          <JourneyConnector
            from={x(index)}
            to={index < stops.length - 1 ? x(index + 1) : 50}
            className="h-24 md:h-32"
          />
        </Fragment>
      ))}
    </section>
  )
}
