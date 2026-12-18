'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { JourneyConnector, type ConnectorStyle } from '@/components/journey-connector'
import { ProjectCover } from '@/components/project-cover'
import { cn } from '@/lib/utils'
import { useInView } from '@/hooks/use-in-view'
import type { Project } from '@/lib/projects'

type Kind = NonNullable<Project['kind']>
type Stop = Pick<Project, 'slug' | 'title' | 'org' | 'role' | 'timeline' | 'summary' | 'skills'> &
  Partial<Pick<Project, 'image' | 'imageAlt' | 'imageStyle' | 'logoName' | 'cover' | 'band' | 'overview' | 'sections' | 'year' | 'stamp' | 'tags'>> & {
    kind?: Kind
    /** A stop with no case study yet: shown, but not linked. */
    comingSoon?: boolean
  }

const KIND_LABEL: Record<Kind, string> = { design: 'Product Design', research: 'UX Research', brand: 'Brand Design' }

/** Shape marker for each kind: a filled dot for product design, a hollow diamond for research, a square for brand. */
function KindMark({ kind, className }: { kind: Kind; className?: string }) {
  if (kind === 'research')
    return <span aria-hidden="true" className={cn('inline-block size-2.5 rotate-45 border-[1.5px] border-accent', className)} />
  if (kind === 'brand') return <span aria-hidden="true" className={cn('inline-block size-2.5 bg-accent', className)} />
  return <span aria-hidden="true" className={cn('inline-block size-2.5 rounded-full bg-accent', className)} />
}

function JourneyStop({ project, index }: { project: Stop; index: number }) {
  const { ref, inView } = useInView<HTMLElement>(0.2)
  const kind: Kind = project.kind ?? 'design'
  const imageFirst = index % 2 === 0
  const href = `/work/${project.slug}`

  return (
    <article
      ref={ref}
      aria-labelledby={`${project.slug}-title`}
      className={cn(
        'grid items-center gap-8 transition-all duration-700 ease-out motion-reduce:transition-none md:grid-cols-2 md:gap-12 lg:gap-20',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
      )}
    >
      <div className={cn('mx-auto w-full max-w-[34rem]', !imageFirst && 'md:order-2')}>
        {project.image ? (
          <ProjectCover
            project={project as Project}
            className={cn('aspect-[16/10]', project.imageStyle === 'tile' && 'p-[13%]')}
            sizes="(min-width: 1440px) 640px, (min-width: 768px) 45vw, 100vw"
          />
        ) : (
          <div
            role="img"
            aria-label={`Image placeholder for ${project.title}`}
            className="flex aspect-[16/10] w-full items-center justify-center rounded-[1.5rem] border-2 border-dashed border-foreground/15 text-center text-sm text-muted-foreground"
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
        <h3 id={`${project.slug}-title`} className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-balance [text-box:trim-both_cap_alphabetic] md:text-6xl">
          {project.title}
        </h3>
        <p className="mt-3.5 text-base text-muted-foreground md:text-lg">
          {project.role}
          <span aria-hidden="true">{' · '}</span>
          {project.timeline}
        </p>
        <p className="mt-5 leading-relaxed text-pretty text-foreground/80 md:text-lg">{project.summary}</p>
        {project.comingSoon ? (
          <p className="mt-7 text-sm font-medium text-muted-foreground">Case study coming soon</p>
        ) : (
          <Link
            href={href}
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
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

// Some stretches of the path stay plain; others get a loop or a wave.
const FLOURISHES: ConnectorStyle[] = ['loop', 'plain', 'small-loop', 'early-loop', 'plain', 'loop', 'plain']

/** The homepage journey: projects alternate sides, linked by a dotted path, newest first. */
export function Journey({ stops }: { stops: Stop[] }) {
  const x = (i: number) => (i % 2 === 0 ? 25 : 75)

  return (
    <section id="journey" aria-labelledby="journey-title" className="site-container scroll-mt-24 pt-8">
      <h2 id="journey-title" className="sr-only">
        Selected projects, most recent first
      </h2>
      {stops.map((project, index) => (
        <Fragment key={project.slug}>
          <JourneyStop project={project} index={index} />
          <JourneyConnector
            from={x(index)}
            to={index < stops.length - 1 ? x(index + 1) : 50}
            variant={FLOURISHES[index % FLOURISHES.length]}
            className="h-24 md:h-32"
          />
        </Fragment>
      ))}
    </section>
  )
}
