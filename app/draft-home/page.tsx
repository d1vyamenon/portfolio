import type { Metadata } from 'next'
import { CompactHero } from '@/components/draft/compact-hero'
import { CompactJourney } from '@/components/draft/compact-journey'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { projects } from '@/lib/projects'

// A draft of a more condensed homepage. Not linked from anywhere and kept out of search results.
export const metadata: Metadata = {
  title: 'Homepage draft',
  robots: { index: false, follow: false },
}

// Placeholder for the upcoming research project, so the draft shows two research stops.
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

export default function DraftHomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <CompactHero />
        <CompactJourney stops={[upcoming, ...projects]} />
      </main>
      <SiteFooter />
    </>
  )
}
