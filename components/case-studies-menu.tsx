'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { projects, upcomingProjects } from '@/lib/projects'

type Item = { slug: string; title: string; org: string; comingSoon?: boolean }

// Newest first, with the upcoming research project after Torus, like the homepage.
const all: (Item & { kind?: string })[] = [projects[0], ...upcomingProjects, ...projects.slice(1)]

const GROUPS: { id: string; label: string; items: Item[] }[] = [
  { id: 'research', label: 'UX Research', items: all.filter((p) => p.kind === 'research') },
  { id: 'design', label: 'Design', items: all.filter((p) => p.kind !== 'research') },
]

/**
 * "Case studies" in the header: a two-panel menu. The left side lists the categories;
 * pointing at (or focusing) one shows its projects on the right.
 */
export function CaseStudiesMenu({ onBanner, active }: { onBanner: boolean; active: boolean }) {
  const [open, setOpen] = useState(false)
  const [group, setGroup] = useState(GROUPS[0].id)
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const panelId = useId()

  // Close on navigation, outside clicks and Escape.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Open on hover for mouse users, with a short grace period when leaving.
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    closeTimer.current = setTimeout(() => setOpen(false), 180)
  }

  const current = GROUPS.find((g) => g.id === group) ?? GROUPS[0]

  return (
    <div ref={rootRef} className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'relative inline-flex items-center gap-1 py-2 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:transition-transform after:duration-300',
          onBanner ? 'after:bg-primary-foreground' : 'after:bg-accent',
          active || open
            ? cn(onBanner ? 'text-primary-foreground' : 'text-foreground', 'after:scale-x-100')
            : cn(
                onBanner ? 'text-primary-foreground/80 hover:text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                'after:scale-x-0 hover:after:scale-x-100',
              ),
        )}
      >
        <span className="sm:hidden">Work</span>
        <span className="hidden sm:inline">Case studies</span>
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-4 top-[4.25rem] z-50 sm:absolute sm:inset-x-auto sm:top-full sm:-left-6 sm:mt-3 sm:w-[min(42rem,calc(100vw-3rem))]"
      >
        <div className="grid overflow-hidden rounded-[1rem] border border-foreground/10 bg-background text-foreground shadow-[0_24px_60px_-28px_rgba(36,24,26,0.45)] sm:grid-cols-[13rem_minmax(0,1fr)]">
          {/* Left: categories */}
          <ul className="border-b border-foreground/10 p-2 sm:border-r sm:border-b-0">
            {GROUPS.map((g) => {
              const selected = g.id === current.id
              return (
                <li key={g.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setGroup(g.id)}
                    onPointerEnter={() => setGroup(g.id)}
                    onFocus={() => setGroup(g.id)}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-[0.625rem] px-3 py-3 text-left font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                      selected ? 'text-accent' : 'text-foreground/80 hover:text-foreground',
                    )}
                  >
                    <span>
                      {g.label}
                      <span className="ml-1.5 text-sm font-normal text-muted-foreground">({g.items.length})</span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Right: that category's projects */}
          <div className="p-2">
            <p className="border-b border-foreground/10 px-3 pt-2 pb-3 text-xs font-semibold tracking-[0.12em] text-accent uppercase">
              {current.label}
            </p>
            <ul className="pt-1">
              {current.items.map((item) =>
                item.comingSoon ? (
                  <li key={item.slug} className="px-3 py-2.5">
                    <span className="block font-serif text-lg leading-snug text-foreground/60">{item.title}</span>
                    <span className="block text-sm text-muted-foreground">{item.org} · Case study coming soon</span>
                  </li>
                ) : (
                  <li key={item.slug}>
                    <Link
                      href={`/work/${item.slug}`}
                      className="group block rounded-[0.625rem] px-3 py-2.5 transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <span className="block font-serif text-lg leading-snug transition-colors group-hover:text-accent">
                        {item.title}
                      </span>
                      <span className="block text-sm text-muted-foreground">{item.org}</span>
                    </Link>
                  </li>
                ),
              )}
            </ul>
            <Link
              href="/#journey"
              className="mx-3 mt-2 mb-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-foreground"
            >
              See the whole journey
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
