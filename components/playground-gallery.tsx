'use client'

import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Rich } from '@/components/case-study-blocks'
import { JourneyConnector } from '@/components/journey-connector'
import { withBase } from '@/lib/base-path'
import type { PlaygroundImage, PlaygroundItem, PlaygroundMedia } from '@/lib/playground'

/**
 * Playground cards (polaroids) that each open a scrollable pop-up: an abridged case study with the
 * final work, an overview and the process. The pop-up is a native <dialog>, so focus, Escape and
 * screen readers work as expected, and the open one is reflected in the address (#id).
 */
export function PlaygroundGallery({ items, titleFont = '' }: { items: PlaygroundItem[]; titleFont?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const item = items.find((i) => i.id === openId) ?? null

  const open = useCallback((id: string) => {
    setOpenId(id)
    if (window.location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`)
  }, [])

  const close = useCallback(() => dialogRef.current?.close(), [])

  // Show the dialog once its content is ready, starting at the top.
  useEffect(() => {
    const dialog = dialogRef.current
    if (item && dialog && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    }
  }, [item])

  // Cards are the default; ?cards=polaroid shows the earlier polaroid layout for comparison.
  const [plain, setPlain] = useState(true)
  useEffect(() => {
    setPlain(new URLSearchParams(window.location.search).get('cards') !== 'polaroid')
  }, [])

  // Open from the address on load (e.g. /playground/#virtual-maze).
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (items.some((i) => i.id === id)) setOpenId(id)
  }, [items])

  return (
    <>
      {plain ? (
        /* Plain cards: an even grid, each a rounded image with the title and company beneath. */
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((entry, i) => (
            <li key={entry.id}>
              <button
                type="button"
                onClick={() => open(entry.id)}
                aria-haspopup="dialog"
                className="group block w-full text-left focus-visible:outline-none"
              >
                <div className={`transition duration-300 group-hover:-translate-y-1 ${i % 2 ? 'group-hover:rotate-[0.8deg]' : 'group-hover:-rotate-[0.8deg]'}`}>
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.25rem] bg-card group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-background">
                  {entry.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={withBase(entry.cover.src)}
                      alt=""
                      width={entry.cover.width}
                      height={entry.cover.height}
                      loading="lazy"
                      className={
                        entry.cover.fit === 'contain'
                          ? 'max-h-full w-auto max-w-full object-contain p-6 transition duration-500 group-hover:scale-[1.03]'
                          : 'h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]'
                      }
                    />
                  ) : entry.placeholder ? (
                    <span className="text-sm text-muted-foreground">Coming soon</span>
                  ) : null}
                </div>
                </div>
                <h2 className={`${titleFont} mt-4 text-3xl leading-tight font-normal transition-colors group-hover:text-accent`}>
                  {entry.title}
                </h2>
                <p className="mt-1 text-[0.95rem] text-muted-foreground">
                  {entry.org} · {entry.timeframe}
                </p>
              </button>
            </li>
          ))}
        </ul>
      ) : (
      <>
      {/* Polaroid-style cards, like the photos on the About page: gentle alternating tilts that straighten on hover. */}
      {/* Wrapping rows, centered, so a short last row sits in the middle. */}
      {/* Cards overlap slightly, like photos laid out on a table; the hovered one comes to the front. */}
      <ul className="flex flex-wrap justify-center gap-y-10 sm:gap-y-6">
        {items.map((entry, i) => (
          <li
            key={entry.id}
            className={`relative w-full transition-[z-index] hover:z-10 focus-within:z-10 sm:-mx-[1.5%] sm:w-[53%] lg:w-[36%] ${OFFSETS[i % OFFSETS.length]}`}
          >
            <button
              type="button"
              onClick={() => open(entry.id)}
              aria-haspopup="dialog"
              className="group block w-full text-left focus-visible:outline-none"
            >
              <Polaroid
                tilt={TILTS[i % TILTS.length]}
                bare={wraps(entry.cover)}
                className="transition duration-300 group-hover:-translate-y-1 group-hover:rotate-0 group-focus-visible:rotate-0 group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-background"
                caption={
                  <h2 className="font-serif text-xl italic transition-colors group-hover:text-accent">{entry.title}</h2>
                }
              >
                <div
                  className={
                    wraps(entry.cover)
                      ? ''
                      : `flex aspect-[4/3] items-center justify-center ${entry.cover?.fit === 'cover' ? '' : 'p-4'}`
                  }
                >
                  {entry.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={withBase(entry.cover.src)}
                      alt=""
                      width={entry.cover.width}
                      height={entry.cover.height}
                      loading="lazy"
                      className={
                        wraps(entry.cover)
                          ? 'block h-auto w-full'
                          : entry.cover.fit === 'cover'
                          ? 'h-full w-full object-cover'
                          : 'max-h-full w-auto max-w-full object-contain'
                      }
                    />
                  ) : entry.placeholder ? (
                    <span className="text-sm text-muted-foreground">Coming soon</span>
                  ) : null}
                </div>
              </Polaroid>
            </button>
          </li>
        ))}
      </ul>
      </>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="playground-dialog-title"
        onClose={(e) => {
          // The close event arrives a moment later; ignore it if another card has opened since.
          if (e.currentTarget.open) return
          setOpenId(null)
          if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search)
        }}
        // Clicking the dimmed backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        className="m-auto w-[min(58rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] border-0 bg-background p-0 text-foreground shadow-[0_30px_80px_-30px_rgba(36,24,26,0.6)] backdrop:bg-foreground/45 backdrop:backdrop-blur-[2px]"
      >
        {item ? <Story item={item} onClose={close} /> : null}
      </dialog>
    </>
  )
}

/** The abridged case study inside the pop-up. */
function Story({ item, onClose }: { item: PlaygroundItem; onClose: () => void }) {
  return (
    <article className="overflow-x-clip">
      {/* Close button stays in reach while scrolling */}
      <div className="pointer-events-none sticky top-0 z-20 flex justify-end p-3 sm:p-4">
        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto flex size-11 items-center justify-center rounded-full bg-background/90 text-foreground/70 shadow-sm backdrop-blur transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>
      </div>

      <div className="-mt-14 px-6 pb-12 sm:-mt-16 sm:px-10 md:px-14 md:pb-16">
        {/* Title on one line; below it, the company (like the case study banners) with the details aligned to it */}
        <header className="pt-6 md:pt-10">
          <h2
            id="playground-dialog-title"
            className="pr-12 font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl md:whitespace-nowrap"
          >
            {item.title}
          </h2>
          <div className="mt-3 flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-10">
            <p className="shrink-0 pt-0.5 text-sm font-semibold tracking-[0.14em] text-accent uppercase">{item.org}</p>
            <div className="min-w-0 space-y-0.5 text-[0.95rem] leading-6 text-muted-foreground md:text-right">
              <p>
                {item.role} · <span className="whitespace-nowrap">{item.timeframe}</span>
              </p>
              <p>{item.skills.join(' · ')}</p>
            </div>
          </div>
        </header>

        {/* The final work, with little stars scattered around it */}
        <div className="mt-10">
          {item.hero?.type === 'images' ? (
            <Sparkled className="mx-auto w-fit">
              <div className="flex flex-wrap items-start justify-center gap-8">
                {item.hero.images.map((img) => (
                  <Framed key={img.src} image={img} className="w-[min(16rem,100%)]">
                    <Photo image={img} />
                  </Framed>
                ))}
              </div>
            </Sparkled>
          ) : (
            <Sparkled
              className={item.hero?.type === 'image' && wraps(item.hero) && item.hero.fit === 'contain' ? 'mx-auto max-w-xl' : ''}
            >
              <Framed image={item.hero?.type === 'image' ? item.hero : undefined}>
                {item.hero ? <Hero media={item.hero} /> : <Empty>Final work coming soon</Empty>}
              </Framed>
            </Sparkled>
          )}
        </div>

        {/* Overview */}
        <div className="mt-10 max-w-3xl space-y-4 text-lg leading-relaxed text-pretty text-foreground/80">
          {item.overview.map((para, i) => (
            <p key={i}>
              <Rich text={para} />
            </p>
          ))}
        </div>
        {item.link ? (
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-primary-foreground transition-colors hover:bg-foreground"
          >
            {item.link.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}

        {/* Process: each step's images side by side, joined by a dotted trail */}
        {item.process?.length ? (
          <section aria-label="Process" className="mt-14">
            <h3 className="font-serif text-3xl tracking-tight md:text-4xl">Process</h3>
            {item.process.map((step, s) => (
              <Fragment key={step.title}>
                {s > 0 ? (
                  <JourneyConnector
                    from={s % 2 ? 30 : 70}
                    to={s % 2 ? 70 : 30}
                    variant="small-loop"
                    className="my-3 h-16 md:h-20"
                  />
                ) : null}
                <div className={s === 0 ? 'mt-6' : ''}>
                  <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">{step.title}</p>
                  {step.text ? (
                    <p className="mt-2 max-w-3xl leading-relaxed text-pretty text-foreground/80">
                      <Rich text={step.text} />
                    </p>
                  ) : null}
                  {step.video ? (
                    <Framed doodle={s} className="mx-auto mt-8 max-w-2xl">
                      <video
                        src={withBase(step.video.src)}
                        poster={step.video.poster ? withBase(step.video.poster) : undefined}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={step.video.label}
                        className="block aspect-video w-full bg-black"
                      />
                    </Framed>
                  ) : null}
                  {step.images.length ? (
                  <div
                    className={`mt-8 grid gap-10 px-1 sm:gap-12 ${step.images.length > 1 ? 'sm:grid-cols-2' : 'mx-auto max-w-md'}`}
                  >
                    {step.images.map((img, i) => (
                      <Framed
                        key={img.src}
                        image={img}
                        doodle={s * 2 + i}
                        // Tall images (phone screens, sketch pages) stay a comfortable size.
                        className={`self-start ${wraps(img) && img.height > img.width * 1.15 ? 'mx-auto w-full max-w-[20rem]' : ''}`}
                      >
                        <Photo image={img} />
                      </Framed>
                    ))}
                  </div>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </section>
        ) : null}
      </div>
    </article>
  )
}

/** Images are wrapped directly by the polaroid unless they opt out with `bare: false`. */
function wraps(image?: { bare?: boolean }) {
  return image ? image.bare !== false : false
}

/** Small vertical offsets, cycling across the grid, so overlapping cards don't line up too neatly. */
const OFFSETS = ['lg:mt-0', 'lg:mt-10', 'lg:mt-4']

/** Card tilts, cycling across the grid. */
const TILTS = ['-rotate-[1.5deg]', 'rotate-[1.25deg]', '-rotate-[0.75deg]']

/** An off-white polaroid frame with a beige photo area, matching the About page. */
function Polaroid({
  tilt,
  className = '',
  caption,
  children,
  bare = false,
}: {
  tilt: string
  className?: string
  caption?: ReactNode
  children: ReactNode
  /** No beige backing behind the picture. */
  bare?: boolean
}) {
  return (
    <figure
      className={`rounded-[0.875rem] bg-[#fbf8f3] p-2.5 pb-3 shadow-[0_14px_36px_-18px_rgba(36,24,26,0.4)] ${tilt} ${className}`}
    >
      <div className={`overflow-hidden rounded-[0.6rem] ${bare ? '' : 'bg-card'}`}>{children}</div>
      {caption ? <figcaption className="pt-3 pb-0.5 text-center">{caption}</figcaption> : null}
    </figure>
  )
}

const STAR = 'M12.2 1.6 14.9 8.6 22.6 8.9 16.5 13.6 18.8 21.5 12 16.9 5.1 21.2 7.6 13.5 1.5 8.6 9.3 8.5Z'

/** Little maroon stars scattered around the final work: [position, size px, tilt deg, twinkle delay s]. */
const SPARKLES: [string, number, number, number][] = [
  ['-top-7 -left-6', 36, -12, 0],
  ['-top-9 left-7', 20, 18, 1.1],
  ['top-[18%] -right-6', 24, 10, 2.2],
  ['-bottom-8 -right-5', 38, 8, 0.6],
  ['-bottom-4 right-11', 18, -20, 1.7],
  ['bottom-[22%] -left-6', 22, -6, 2.8],
]

function Sparkled({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      {children}
      {SPARKLES.map(([pos, size, tilt, delay], k) => (
        <svg
          key={k}
          viewBox="0 0 24 24"
          width={size}
          height={size}
          aria-hidden="true"
          className={`star pointer-events-none absolute fill-accent ${pos}`}
          style={{ '--tilt': `${tilt}deg`, '--delay': `${delay}s` } as CSSProperties}
        >
          <path d={STAR} />
        </svg>
      ))}
    </div>
  )
}

/** Small hand-drawn maroon doodles (40×40 box) tucked at the corners of process images. */
const DOODLES: Record<string, string> = {
  burst: 'M9 15 L15 19 M20 5 L20 13 M31 15 L25 19',
  squiggle: 'M3 22 q4 -9 8.5 0 t8.5 0 t8.5 0 t8.5 0',
  spiral: 'M21 21 c2 -3 6 -1 5 3 c-1 5 -9 5 -10 -1 c-1 -8 11 -11 15 -3 c4 9 -5 16 -14 13',
  heart: 'M20 33 C9 25 5 16 11 12 C15 9.5 18.5 12 20 15.5 C21.5 12 25 9.5 29 12 C35 16 31 25 20 33Z',
  arrow: 'M5 33 C9 20 21 25 20 15 C19.5 9 13 10 16 15.5 C19 21 30 17 33 8 M27.5 8.5 L33.5 7 L35 13',
  zigzag: 'M3 25 l5.5 -8 l5.5 8 l5.5 -8 l5.5 8 l5.5 -8 l5.5 8',
  scribble: 'M21 6 C31 6 37 14 35 22 C33 32 14 36 8 28 C2 20 10 8 23 9.5',
}
const DOODLE_SPOTS: [keyof typeof DOODLES, string, number][] = [
  ['burst', '-top-10 -left-7', -20],
  ['squiggle', '-bottom-9 -right-6', -8],
  ['spiral', '-top-9 -right-7', 0],
  ['heart', '-bottom-9 -left-7', -12],
  ['arrow', '-top-11 right-[12%]', 6],
  ['zigzag', '-bottom-8 left-[10%]', 4],
  ['scribble', '-top-9 -left-7', 10],
]

function Doodle({ index }: { index: number }) {
  const [name, pos, tilt] = DOODLE_SPOTS[index % DOODLE_SPOTS.length]
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`pointer-events-none absolute size-14 overflow-visible stroke-accent ${pos}`}
      style={{ rotate: `${tilt}deg` }}
      fill="none"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={DOODLES[name]} />
    </svg>
  )
}

/** An image or video in the pop-up: rounded, softly shadowed (no frame), with an optional doodle at a corner. */
function Framed({
  image,
  doodle,
  className = '',
  children,
}: {
  image?: PlaygroundImage
  doodle?: number
  className?: string
  children: ReactNode
}) {
  // Cut-out pictures with clear backgrounds (like the logos) sit straight on the page, without a shadow.
  const cutout = image ? wraps(image) && image.src.endsWith('-clear.png') : false
  return (
    <figure className={`relative ${className}`}>
      <div
        className={
          cutout
            ? ''
            : `overflow-hidden rounded-[0.9rem] shadow-[0_14px_36px_-18px_rgba(36,24,26,0.45)] ${image && !wraps(image) ? 'bg-card' : ''}`
        }
      >
        {children}
      </div>
      {doodle !== undefined ? <Doodle index={doodle} /> : null}
    </figure>
  )
}

function Empty({ children }: { children: ReactNode }) {
  return <div className="flex aspect-video items-center justify-center text-sm text-muted-foreground">{children}</div>
}

/** A process image in a 4:3 window: photos fill it, logos and screens sit whole inside it. */
function Photo({ image }: { image: PlaygroundImage }) {
  if (wraps(image)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={withBase(image.src)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className="block h-auto w-full"
      />
    )
  }
  const cover = image.fit === 'cover'
  return (
    <div className={`flex aspect-[4/3] items-center justify-center ${cover ? '' : 'p-4'}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase(image.src)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className={cover ? 'h-full w-full object-cover' : 'max-h-full w-auto max-w-full object-contain'}
      />
    </div>
  )
}

/** The final work: a video with controls, or an image shown whole. */
function Hero({ media }: { media: PlaygroundMedia }) {
  if (media.type === 'images') return null // shown as separate polaroids above
  if (media.type === 'video') {
    return (
      <video
        src={withBase(media.src)}
        poster={media.poster ? withBase(media.poster) : undefined}
        controls
        playsInline
        preload="metadata"
        aria-label={media.label}
        className="block aspect-video w-full bg-black"
      />
    )
  }
  if (wraps(media)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={withBase(media.src)} alt={media.alt} width={media.width} height={media.height} className="block h-auto w-full" />
    )
  }
  return (
    <div className="flex max-h-[34rem] items-center justify-center p-6 md:p-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase(media.src)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        className="max-h-[30rem] w-auto max-w-full object-contain"
      />
    </div>
  )
}
