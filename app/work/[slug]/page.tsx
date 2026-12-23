import { Fragment } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CaseStudyBlock, Rich } from '@/components/case-study-blocks'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getProject, projects, visibleProjects, type Block } from '@/lib/projects'

/** Groups runs of consecutive 'media-notes' blocks; everything else stays on its own. */
function groupBlocks(blocks: Block[]): Block[][] {
  const groups: Block[][] = []
  for (const block of blocks) {
    const last = groups[groups.length - 1]
    if (block.type === 'media-notes' && last && last[0].type === 'media-notes') last.push(block)
    else groups.push([block])
  }
  return groups
}

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.band.subtitle ? `${project.band.title}: ${project.band.subtitle}` : project.band.title,
    description: project.summary,
    // Hidden case studies stay out of search results.
    ...(project.hidden ? { robots: { index: false, follow: false } } : {}),
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  // `projects` is newest first, so "earlier" is one step further along the journey.
  // Hidden case studies are left out of the chain (and get no links of their own).
  const index = visibleProjects.findIndex((p) => p.slug === project.slug)
  const newer = index >= 0 ? visibleProjects[index - 1] : undefined
  const older = index >= 0 ? visibleProjects[index + 1] : undefined

  const details: { label: string; values: string[] }[] = [
    { label: 'Role', values: [project.role] },
    { label: 'Time Frame', values: [project.timeline] },
    { label: 'Skills', values: project.skills },
    ...(project.tools ? [{ label: 'Tools', values: project.tools }] : []),
  ]

  return (
    <>
      <SiteHeader bannerId="case-banner" />
      <main>
        <article aria-labelledby="case-title">
          {/* Header band: big title, then overview beside Time Frame / Role / Skills / Tools */}
          <header id="case-banner" className="bg-primary text-primary-foreground">
            <div className="site-container pt-8 pb-12 md:pt-10 md:pb-14">
              {/* Title on the left, project facts on the right behind a thin divider */}
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-0">
                <div className="lg:pr-14">
                  <h1 id="case-title">
                    <span className="block font-serif text-5xl leading-[0.98] tracking-tight text-balance [text-box:trim-both_cap_alphabetic] md:text-7xl">
                      {project.band.title}
                    </span>
                    {project.band.subtitle ? (
                      <span className="mt-6 block font-sans text-lg leading-snug font-semibold tracking-[0.14em] text-balance text-primary-foreground/85 uppercase md:text-2xl">
                        {project.band.subtitle}
                      </span>
                    ) : null}
                  </h1>

                  {project.draftNote ? (
                    <p className="mt-6 text-sm font-medium text-primary-foreground/80">{project.draftNote}</p>
                  ) : null}
                </div>

                <dl className="space-y-6 border-t border-white/25 pt-8 lg:border-t-0 lg:border-l lg:py-2 lg:pt-2 lg:pl-14">
                  {details.map((d) => (
                    <div key={d.label}>
                      <dt className="text-sm font-semibold tracking-[0.14em] text-primary-foreground/70 uppercase">{d.label}</dt>
                      <dd className="mt-1.5 text-lg leading-snug text-pretty">{d.values.join(', ')}</dd>
                    </div>
                  ))}
                  {project.team?.length ? (
                    <div>
                      <dt className="text-sm font-semibold tracking-[0.14em] text-primary-foreground/70 uppercase">Team</dt>
                      <dd className="mt-1.5 text-lg leading-snug text-pretty">
                        {project.team.map((member, i) => (
                          <span key={member.name}>
                            {member.href ? (
                              <a
                                href={member.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-primary-foreground/40 underline-offset-4 transition-colors hover:decoration-primary-foreground"
                              >
                                {member.name}
                                <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                              </a>
                            ) : (
                              member.name
                            )}
                            {i < project.team!.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              {/* Overview: heading, then the story underneath */}
              <div className="mt-8 md:mt-10">
                <h2 className="font-serif text-3xl md:text-4xl">Overview</h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed text-pretty text-primary-foreground/85 [&_strong]:text-primary-foreground">
                  {(Array.isArray(project.overview) ? project.overview : [project.overview]).map((para) => (
                    <p key={para}>
                      <Rich text={para} />
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </header>

          {/* Body: one readable column with the Framer-style section headings */}
          <div className="site-container">
            <div className="py-16 md:py-24">
              {project.sections.map((section) => (
                <section key={section.heading} className="mt-20 first:mt-0">
                  <h2 className="font-serif text-4xl font-semibold tracking-tight text-balance text-accent md:text-5xl">
                    {section.heading}
                  </h2>
                  <div className="mt-8 space-y-8">
                    {groupBlocks(section.blocks).map((group, i) =>
                      group.length > 1 ? (
                        // Consecutive image + notes rows share a minimum height, so the note sets sit at an
                        // even rhythm without the short rows stretching to match the tallest one.
                        <div key={i} className="grid gap-10 lg:gap-8">
                          {group.map((block, j) => (
                            <Fragment key={j}>
                              {j > 0 ? (
                                // A short rule between the note sets, in the notes column only
                                <div
                                  aria-hidden="true"
                                  className={
                                    block.type === 'media-notes' && block.reverse
                                      ? 'grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14'
                                      : 'grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14'
                                  }
                                >
                                  {block.type === 'media-notes' && block.reverse ? (
                                    <div className="h-px w-16 bg-foreground/25" />
                                  ) : (
                                    <>
                                      <div className="hidden lg:block" />
                                      <div className="h-px w-16 bg-foreground/25" />
                                    </>
                                  )}
                                </div>
                              ) : null}
                              <div className="lg:min-h-40 lg:[&>*]:h-full">
                                <CaseStudyBlock block={block} />
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      ) : (
                        <CaseStudyBlock key={i} block={group[0]} />
                      ),
                    )}
                  </div>
                </section>
              ))}

            </div>

            <nav aria-label="More projects" className="grid gap-8 border-t border-foreground/15 pt-8 sm:grid-cols-2">
              {newer ? (
                <Link href={`/work/${newer.slug}`} className="group">
                  <span className="flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">
                    <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                    Newer project
                  </span>
                  <span className="mt-2 block font-serif text-3xl tracking-tight transition-colors group-hover:text-accent">{newer.title}</span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {older ? (
                <Link
                  href={`/work/${older.slug}`}
                  className="group text-right"
                >
                  <span className="flex items-center justify-end gap-1.5 text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">
                    Earlier project
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 block font-serif text-3xl tracking-tight transition-colors group-hover:text-accent">{older.title}</span>
                </Link>
              ) : null}
            </nav>
          </div>
        </article>
      </main>
      <SiteFooter showContact={false} />
    </>
  )
}
