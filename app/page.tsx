import { Hero } from '@/components/hero'
import { Journey } from '@/components/journey'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { projects } from '@/lib/projects'

// Upcoming research project: shown on the journey before its case study is ready.
const upcoming = {
  slug: 'ai-emotional-support',
  title: 'AI & Emotional Support',
  org: 'Carnegie Mellon · Team project',
  kind: 'research' as const,
  role: 'UX Researcher',
  timeline: 'Fall 2026',
  summary:
    'Researching how people turn to AI versus traditional therapeutic support during emotional distress, and how AI could act as a bridge toward professional care.',
  skills: [],
  comingSoon: true,
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Journey stops={[upcoming, ...projects]} />
      </main>
      <SiteFooter />
    </>
  )
}
