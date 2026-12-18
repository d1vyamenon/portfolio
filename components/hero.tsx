import Image from 'next/image'
import { Camera } from 'lucide-react'
import { HeroTrail } from '@/components/hero-trail'
import { site } from '@/lib/site'
import { withBase } from '@/lib/base-path'

// A soft, hand-drawn-feeling blob instead of a hard rectangle.
const blob = 'rounded-[46%_54%_42%_58%/52%_44%_56%_48%]'

function HeroPhoto() {
  return (
    // Shown above the text on small screens so the trail can run straight down from the button.
    <div className="relative order-first mx-auto w-full max-w-[16rem] sm:max-w-xs lg:order-none lg:max-w-md lg:self-center">
      {/* Offset outline behind the photo for a bit of depth */}
      <div aria-hidden="true" className={`absolute inset-0 translate-x-3 translate-y-3 border-2 border-accent/30 ${blob}`} />
      {site.photo ? (
        <Image
          src={withBase(site.photo)}
          alt={`Portrait of ${site.name}`}
          width={900}
          height={1100}
          priority
          className={`relative aspect-[4/5] h-auto w-full object-cover ${blob}`}
          sizes="(min-width: 1024px) 448px, 384px"
        />
      ) : (
        <div
          className={`relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-foreground/15 bg-card text-muted-foreground ${blob}`}
        >
          <Camera className="size-7 opacity-60" aria-hidden="true" />
          <span className="text-sm font-medium">Photo of Divya</span>
        </div>
      )}
    </div>
  )
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="site-container pt-8 md:pt-12">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="mb-6 text-sm font-medium tracking-[0.12em] text-accent uppercase">
            Product Designer &amp; UX Researcher
          </p>
          <h1
            id="hero-title"
            className="font-serif text-6xl leading-[0.95] font-normal tracking-tight text-balance text-accent sm:text-7xl md:text-8xl xl:text-9xl"
          >
            Hi, I’m Divya!
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-snug text-balance md:text-2xl">
            Bridging human cognition and intuitive interaction.
          </p>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
            I apply HCI principles and thoughtful UI design to make complex technology feel second nature.
          </p>
          {/* How I design + what I'm looking for, condensed from the About page */}
          <div className="mt-8 max-w-xl space-y-3 border-t border-foreground/15 pt-6 text-base leading-relaxed text-pretty text-foreground/85 md:text-lg">
            <p>
              I design <strong className="font-semibold text-foreground">for the user first</strong>,{' '}
              <strong className="font-semibold text-foreground">for good</strong> and{' '}
              <strong className="font-semibold text-foreground">for everyone</strong>: people at the center, no
              manipulative patterns, and experiences that adapt to differences in ability.
            </p>
            <p>
              I’m looking for <strong className="font-semibold text-foreground">product design</strong> and{' '}
              <strong className="font-semibold text-foreground">UX research</strong> roles, especially in healthcare,
              where I can dig into the problems no one knew existed.
            </p>
          </div>
          <p className="mt-9 text-lg font-medium text-accent md:text-xl">
            View my journey
            {/* The dotted trail starts right here, just after the word "journey". */}
            <span id="view-journey" aria-hidden="true" className="ml-1.5 inline-block h-[0.55em] w-px align-baseline" />
          </p>
        </div>

        <HeroPhoto />
      </div>

      <div className="mt-10">
        <HeroTrail anchorId="view-journey" />
      </div>
    </section>
  )
}
