'use client'

import type React from 'react'

import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Rich } from '@/components/case-study-blocks'
import { JourneyConnector } from '@/components/journey-connector'
import { withBase } from '@/lib/base-path'
import { StarField } from '@/components/playground-stars'
import type { PlaygroundImage, PlaygroundItem, PlaygroundMedia } from '@/lib/playground'

/**
 * Playground cards (polaroids) that each open a scrollable pop-up: an abridged case study with the
 * final work, an overview and the process. The pop-up is a native <dialog>, so focus, Escape and
 * screen readers work as expected, and the open one is reflected in the address (#id).
 */
// Star "stickers" on the plain cards: [corner, size px, tilt deg, twinkle delay s], cycling per card.
const STICKERS: ['left' | 'right', number, number, number][] = [
  ['right', 44, 12, 0],
  ['right', 36, -14, 1.4],
  ['right', 40, -8, 0.7],
]

function StarSticker({ corner, size, tilt, delay }: { corner: 'left' | 'right'; size: number; tilt: number; delay: number }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-4 z-10 transition-transform duration-500 ease-out group-hover:scale-125 group-hover:rotate-[72deg] ${corner === 'right' ? '-right-3' : '-left-3'}`}
    >
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className="star fill-accent drop-shadow-[0_2px_3px_rgba(36,24,26,0.25)]"
        style={{ '--tilt': `${tilt}deg`, '--delay': `${delay}s` } as React.CSSProperties}
      >
        <path d="M12.2 1.6 14.9 8.6 22.6 8.9 16.5 13.6 18.8 21.5 12 16.9 5.1 21.2 7.6 13.5 1.5 8.6 9.3 8.5Z" />
      </svg>
    </span>
  )
}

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

  // Draft comparison: the star field is the default; ?cards=plain or ?cards=polaroid shows the earlier layouts.
  const [mode, setMode] = useState<'stars' | 'plain' | 'polaroid'>('stars')
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get('cards')
    if (m === 'plain' || m === 'polaroid') setMode(m)
  }, [])
  const plain = mode === 'plain'

  // Open from the address on load (e.g. /playground/#virtual-maze).
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (items.some((i) => i.id === id)) setOpenId(id)
  }, [items])

  return (
    <>
      {mode === 'stars' ? (
        <StarField items={items} titleFont={titleFont} onOpen={open} />
      ) : plain ? (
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
                <div className={`relative transition duration-300 group-hover:-translate-y-1 ${i % 2 ? 'group-hover:rotate-[0.8deg]' : 'group-hover:-rotate-[0.8deg]'}`}>
                <StarSticker
                  corner={STICKERS[i % STICKERS.length][0]}
                  size={STICKERS[i % STICKERS.length][1]}
                  tilt={STICKERS[i % STICKERS.length][2]}
                  delay={STICKERS[i % STICKERS.length][3]}
                />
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
        className="pop m-auto w-[min(58rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] border-x-0 border-b-0 border-t-[10px] border-solid border-accent bg-[#fbf8f3] p-0 text-foreground shadow-[0_30px_80px_-30px_rgba(36,24,26,0.6)] backdrop:bg-accent/40 backdrop:backdrop-blur-[3px]"
      >
        {item ? <Story item={item} onClose={close} /> : null}
      </dialog>
    </>
  )
}

/** The abridged case study inside the pop-up. */
function Story({ item, onClose }: { item: PlaygroundItem; onClose: () => void }) {
  return (
    <article>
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
            {/* Maroon highlighter stroke behind the title */}
            <span className="bg-[linear-gradient(transparent_60%,rgba(110,31,44,0.16)_60%,rgba(110,31,44,0.16)_92%,transparent_92%)] box-decoration-clone px-1">
              {item.title}
            </span>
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

        {/* The final work */}
        <div className="mt-9">
          {item.hero?.type === 'images' ? (
            <div className="flex flex-wrap items-start justify-center gap-8 px-2">
              {item.hero.images.map((img, i) => (
                <Polaroid key={img.src} tilt={TILTS[i % TILTS.length]} className="w-[min(18rem,100%)]">
                  <Photo image={img} />
                </Polaroid>
              ))}
            </div>
          ) : (
          <Polaroid
            tilt="-rotate-[0.6deg]"
            bare={item.hero?.type === 'image' && wraps(item.hero)}
            className={item.hero?.type === 'image' && wraps(item.hero) && item.hero.fit === 'contain' ? 'mx-auto max-w-xl' : ''}
          >
            {item.hero ? <Hero media={item.hero} /> : <Empty>Final work coming soon</Empty>}
          </Polaroid>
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
                    <Polaroid tilt={TILTS[s % TILTS.length]} className="mx-auto mt-6 max-w-2xl">
                      <video
                        src={withBase(step.video.src)}
                        poster={step.video.poster ? withBase(step.video.poster) : undefined}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={step.video.label}
                        className="block aspect-video w-full bg-black"
                      />
                    </Polaroid>
                  ) : null}
                  {step.images.length ? (
                  <div
                    className={`mt-6 grid gap-6 px-1 sm:gap-8 ${step.images.length > 1 ? 'sm:grid-cols-2' : 'mx-auto max-w-md'}`}
                  >
                    {step.images.map((img, i) => (
                      <Polaroid
                        key={img.src}
                        tilt={TILTS[(s + i) % TILTS.length]}
                        bare={wraps(img)}
                        // Tall images (phone screens, sketch pages) stay a comfortable size.
                        className={`self-start ${wraps(img) && img.height > img.width * 1.15 ? 'mx-auto w-full max-w-[20rem]' : ''}`}
                      >
                        <Photo image={img} />
                      </Polaroid>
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
