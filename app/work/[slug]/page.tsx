import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CaseStudyBlock, Rich } from '@/components/case-study-blocks'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getProject, projects } from '@/lib/projects'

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
  return { title: project.band.subtitle ? `${project.band.title}: ${project.band.subtitle}` : project.band.title, description: project.summary }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  // `projects` is newest first, so "earlier" is one step further along the journey.
  const index = projects.findIndex((p) => p.slug === project.slug)
  const newer = projects[index - 1]
  const older = projects[index + 1]

  const details: { label: string; values: string[] }[] = [
    { label: 'Time Frame', values: [project.timeline] },
    { label: 'Role', values: [project.role] },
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
            <div className="site-container pt-10 pb-12 md:pt-16 md:pb-16">
              <h1 id="case-title">
                <span className="block font-serif text-6xl leading-[0.95] tracking-tight text-balance md:text-8xl xl:text-9xl">
                  {project.band.title}
                </span>
                {project.band.subtitle ? (
                  <span className="mt-4 block font-sans text-2xl leading-tight font-medium text-balance text-primary-foreground/85 md:text-4xl">
                    {project.band.subtitle}
                  </span>
                ) : null}
              </h1>

              {project.draftNote ? (
                <p className="mt-6 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium">
                  {project.draftNote}
                </p>
              ) : null}

              {/* Project facts: one row of four short columns */}
              <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/20 pt-8 md:mt-16 md:grid-cols-4">
                {details.map((d) => (
                  <div key={d.label}>
                    <dt className="text-xs font-semibold tracking-[0.14em] text-primary-foreground/70 uppercase">{d.label}</dt>
                    <dd className="mt-3">
                      <ul className="space-y-1 leading-snug">
                        {d.values.map((v) => (
                          <li key={v}>{v}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Overview: label on the left, the story on the right */}
              <div className="mt-10 grid gap-4 border-t border-white/20 pt-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-8">
                <h2 className="font-serif text-3xl md:text-4xl">Overview</h2>
                <div className="space-y-4 text-lg leading-relaxed text-pretty text-primary-foreground/85 [&_strong]:text-primary-foreground">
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
                    {section.blocks.map((block, i) => (
                      <CaseStudyBlock key={i} block={block} />
                    ))}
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
