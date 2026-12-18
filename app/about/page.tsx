import type { Metadata } from 'next'
import Image from 'next/image'
import { Camera } from 'lucide-react'
import { JourneyConnector } from '@/components/journey-connector'
import { LoopVideo } from '@/components/loop-video'
import { PhotoCarousel } from '@/components/photo-carousel'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { cn } from '@/lib/utils'
import { withBase } from '@/lib/base-path'

export const metadata: Metadata = {
  title: 'About',
  description: 'About Divya Menon: her background in cognitive science and HCI, and life besides design.',
}

// ---------------------------------------------------------------------------
// Edit everything about this page here.
// Photos: drop files in /public/about and set `src` (e.g. '/about/bouldering.jpg').
// Anything with `placeholder: true` shows as a soft "fill me in" note until you edit it.
// ---------------------------------------------------------------------------

const portrait = {
  src: '/about/divya-bench.jpg',
  label: 'Divya sitting on a wooden bench under a covered wooden shelter, looking off to the side',
}

type Hobby = {
  title: string
  photo: { src: string; label: string }
  video?: { src: string; poster: string; label: string }
  /** Several photos that crossfade every 15 seconds. Shown instead of the photo when set. */
  slideshow?: { src: string; alt: string }[]
  tilt: string
  offset: string
}

const hobbies: Hobby[] = [
  {
    title: 'Bouldering',
    photo: { src: '', label: 'You on the wall' },
    // Optional looping clip (silent, ~30s). Shown instead of the photo when set.
    video: { src: '/about/bouldering.mp4', poster: '/about/bouldering-poster.jpg', label: 'Divya climbing a bouldering route' },
    tilt: '-rotate-3', offset: 'sm:mt-0',
  },
  {
    title: 'Crafting',
    photo: { src: '', label: 'Jewelry or accessories you made' },
    slideshow: [
      {
        src: '/about/crafting-paper-flower.jpg',
        alt: 'A hand holding a flower made from curled strips of printed packaging on a twisted silver wire stem',
      },
      {
        src: '/about/crafting-wire-sculpture.jpg',
        alt: 'A hand holding a swirling twisted-wire sculpture with small blue beads, in sunlight on a white cushion',
      },
    ],
    tilt: 'rotate-2', offset: 'sm:mt-10',
  },
  {
    title: 'Bharatanatyam',
    photo: { src: '', label: 'You dancing' },
    video: {
      src: '/about/bharatanatyam.mp4',
      poster: '/about/bharatanatyam-poster.jpg',
      label: 'Divya performing Bharatanatyam on stage in a red, orange and blue costume',
    },
    tilt: '-rotate-2', offset: 'sm:mt-3',
  },
]

// ---------------------------------------------------------------------------

function Photo({ src, label, className }: { src: string; label: string; className?: string }) {
  if (src) {
    return (
      <Image
        src={withBase(src)}
        alt={label}
        width={900}
        height={1100}
        className={cn('h-full w-full object-cover', className)}
        sizes="(min-width: 1024px) 400px, 90vw"
      />
    )
  }
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-foreground/15 bg-card p-4 text-center text-muted-foreground',
        className,
      )}
    >
      <Camera className="size-6 opacity-60" aria-hidden="true" />
      <span className="text-sm font-medium text-pretty">{label}</span>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-container pb-12">
        {/* Intro */}
        <section
          aria-labelledby="about-title"
          className="grid items-center gap-12 pt-12 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20"
        >
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[46%_54%_42%_58%/52%_44%_56%_48%] border-2 border-accent/30"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[46%_54%_42%_58%/52%_44%_56%_48%]">
              <Photo src={portrait.src} label={portrait.label} className="rounded-[inherit]" />
            </div>
          </div>

          <div>
            <h1 id="about-title" className="font-serif text-5xl leading-[1] tracking-tight text-balance md:text-7xl">
              Nice to meet you!
            </h1>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-pretty">
              <p>
                My name is Divya and I’m a Master of Human-Computer Interaction student at Carnegie Mellon University.
                Before coming to CMU, I completed my B.S. in Cognitive Science at UC San Diego and my A.S. in Health
                Sciences at Houston Community College.
              </p>
              <p>
                Along the way, I’ve worked on many sides of the design process, from developing brand identities and
                running usability tests to product design, interface design and full-scale enterprise research.
              </p>
              <p>
                Now I want to take what science taught me about asking questions, testing assumptions and following the
                evidence, and apply it to design.
              </p>
            </div>
          </div>
        </section>

        {/* A dotted trail from under the photo down to the next section (starts high enough to hint at scrolling) */}
        <JourneyConnector from={26} to={10} variant="loop" className="relative z-0 mt-6 h-28 md:h-40 lg:-mt-10" />

        {/* Besides design: text on the left, the polaroids beside it on large screens */}
        <section
          aria-labelledby="outside-title"
          className="mt-6 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14"
        >
          <div>
            <h2 id="outside-title" className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-5xl">
              Besides Design
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-pretty">
              After a long day of work and classes, I love to work out as a way to destress. Ironically, this often
              includes going climbing, more specifically bouldering, and spending over an hour trying (and often failing)
              at topping a route. When I’m not tearing up my hands trying to climb little plastic rocks, I enjoy crafting
              jewelry and various accessories! I’m also a trained Bharatanatyam (Indian classical) dancer, and I often
              re-learn excerpts of past dances as a way to avoid getting rusty. Currently, I’m trying to expand into other
              dance genres and have been dabbling in hip-hop and jazz!
            </p>
          </div>
          <ul className="grid gap-12 sm:flex sm:justify-center sm:gap-0">
            {hobbies.map((h) => (
              <li key={h.title} className={cn('relative transition-transform hover:z-10 sm:w-[36%] sm:[&:not(:first-child)]:-ml-[5%] sm:hover:-translate-y-1', h.offset)}>
                <figure
                  className={cn(
                    'rounded-[0.875rem] bg-[#fbf8f3] p-2.5 pb-3 shadow-[0_14px_36px_-18px_rgba(36,24,26,0.4)]',
                    h.tilt,
                  )}
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-[0.6rem]">
                    {h.video ? (
                      <LoopVideo {...h.video} className="rounded-[0.6rem]" />
                    ) : h.slideshow ? (
                      <PhotoCarousel photos={h.slideshow} interval={15} className="rounded-[0.6rem]" />
                    ) : (
                      <Photo src={h.photo.src} label={h.photo.label} className="rounded-[0.6rem]" />
                    )}
                  </div>
                  <figcaption className="pt-3 text-center font-serif text-xl italic">{h.title}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter showContact={false} />
    </>
  )
}
