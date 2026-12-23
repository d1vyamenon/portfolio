import { Hero } from '@/components/hero'
import { Journey } from '@/components/journey'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { visibleProjects as projects, upcomingProjects } from '@/lib/projects'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        {/* Torus first, then the upcoming research project, then everything else, newest first */}
        <Journey stops={[projects[0], ...upcomingProjects, ...projects.slice(1)]} />
      </main>
      <SiteFooter />
    </>
  )
}
