import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
import { HeroTrail } from '@/components/hero-trail'
import { site } from '@/lib/site'
import { withBase } from '@/lib/base-path'

const blob = 'rounded-[46%_54%_42%_58%/52%_44%_56%_48%]'

/** Draft: the same hero with tighter spacing, a smaller photo and a shorter trail. */
export function CompactHero() {
  return (
    <section aria-labelledby="hero-title" className="site-container pt-10 md:pt-14">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="mb-5 flex items-center gap-3 text-sm font-medium tracking-[0.12em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            Product Designer &amp; UX Researcher
          </p>
          <h1
            id="hero-title"
            className="font-serif text-6xl leading-[0.95] font-normal tracking-tight text-balance sm:text-7xl md:text-8xl"
          >
            {'Hi, I’m '}
            <span className="text-accent italic">Divya</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-snug text-balance md:text-2xl">
            Bridging human cognition and intuitive interaction.
          </p>
          <p className="mt-2 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            I apply HCI principles and thoughtful UI design to make complex technology feel second nature.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              id="view-journey"
              href="#journey"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              View my journey
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-foreground/20 px-6 py-3 font-medium transition-colors hover:border-foreground/40"
            >
              About me
            </Link>
          </div>
        </div>

        <div className="relative order-first mx-auto w-full max-w-[13rem] sm:max-w-[16rem] lg:order-none lg:max-w-sm">
          <div aria-hidden="true" className={`absolute inset-0 translate-x-3 translate-y-3 border-2 border-accent/30 ${blob}`} />
          <Image
            src={withBase(site.photo)}
            alt={`Portrait of ${site.name}`}
            width={900}
            height={1100}
            priority
            className={`relative aspect-[4/5] h-auto w-full object-cover ${blob}`}
            sizes="(min-width: 1024px) 384px, 256px"
          />
        </div>
      </div>

      <div className="mt-6">
        <HeroTrail anchorId="view-journey" className="h-32 md:h-44" end={0.08} />
      </div>
    </section>
  )
}
