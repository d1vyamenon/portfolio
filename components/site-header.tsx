'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/lib/site'
import { withBase } from '@/lib/base-path'
import { CaseStudiesMenu } from '@/components/case-studies-menu'

const links = [
  { href: '/playground', label: 'Playground', match: (p: string) => p.startsWith('/playground'), hideOnPhone: false },
  { href: '/about', label: 'About', match: (p: string) => p.startsWith('/about'), hideOnPhone: false },
  { href: '/#contact', label: 'Contact', match: () => false, hideOnPhone: true },
]

/**
 * A full-width bar that blends into the page. It stays at the top while scrolling
 * and picks up a soft backdrop and hairline once the page moves under it.
 * With `bannerId`, it matches that maroon banner until the banner scrolls away.
 */
export function SiteHeader({ bannerId }: { bannerId?: string }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [onBanner, setOnBanner] = useState(Boolean(bannerId))

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (bannerId) {
        const banner = document.getElementById(bannerId)
        const header = document.getElementById('site-header')
        const headerHeight = header?.offsetHeight ?? 80
        setOnBanner(Boolean(banner && banner.getBoundingClientRect().bottom > headerHeight))
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [bannerId])

  return (
    <header
      id="site-header"
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300',
        onBanner
          ? 'border-transparent bg-primary'
          : scrolled
            ? 'border-border bg-background/90 backdrop-blur-md'
            : 'border-transparent bg-background',
      )}
    >
      <div className="site-container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href="/" className={cn(
            'shrink-0 font-serif text-xl transition-colors duration-300 md:text-2xl',
            onBanner ? 'text-primary-foreground' : 'text-accent',
          )}
        >
          <span className="sm:hidden">{site.shortName}</span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="relative flex items-center gap-4 sm:gap-8">
          <ul className="flex items-center gap-4 sm:gap-8">
            <li>
              <CaseStudiesMenu onBanner={onBanner} active={pathname.startsWith('/work')} />
            </li>
            {links.map((link) => {
              const active = link.match(pathname)
              return (
                <li key={link.label} className={cn(link.hideOnPhone && 'hidden sm:block')}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative py-2 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:transition-transform after:duration-300',
                      onBanner ? 'after:bg-primary-foreground' : 'after:bg-accent',
                      active
                        ? cn(onBanner ? 'text-primary-foreground' : 'text-foreground', 'after:scale-x-100')
                        : cn(
                            onBanner
                              ? 'text-primary-foreground/80 hover:text-primary-foreground'
                              : 'text-muted-foreground hover:text-foreground',
                            'after:scale-x-0 hover:after:scale-x-100',
                          ),
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <a
            href={withBase(site.resume)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'hidden items-center gap-1 rounded-full border px-4 py-1.5 text-[0.95rem] font-medium transition-colors sm:inline-flex',
              onBanner
                ? 'border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary'
                : 'border-accent text-accent hover:bg-accent hover:text-accent-foreground',
            )}
          >
            Resume
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}
