import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { playground } from '@/lib/playground'
import { withBase } from '@/lib/base-path'

export const metadata: Metadata = {
  title: 'Playground',
  description: 'Projects outside of design case studies: things Divya builds, makes and experiments with.',
}

export default function PlaygroundPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-container pt-12 pb-8 md:pt-20">
        <header className="max-w-3xl">
          <h1 className="font-serif text-6xl leading-[0.95] tracking-tight text-accent md:text-8xl">Playground</h1>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-foreground/80 md:text-xl">
            Things I build, make and tinker with outside of design case studies.
          </p>
        </header>

        {playground.length ? (
          <ul className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {playground.map((item) => (
              <li key={item.title} className="border-t border-foreground/15 pt-6">
                {item.image ? (
                  <Image
                    src={withBase(item.image)}
                    alt={item.imageAlt ?? ''}
                    width={1200}
                    height={800}
                    className="mb-6 aspect-[3/2] w-full rounded-[1rem] object-cover"
                    sizes="(min-width: 768px) 45vw, 100vw"
                  />
                ) : null}
                <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  {item.kind} · {item.year}
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">{item.title}</h2>
                <p className="mt-3 leading-relaxed text-pretty text-foreground/80">{item.description}</p>
                {item.link ? (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-medium text-accent hover:text-foreground"
                  >
                    {item.link.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-14 border-t border-foreground/15 pt-6 text-muted-foreground">New projects are on their way.</p>
        )}
      </main>
      <SiteFooter showContact={false} />
    </>
  )
}
