'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Rich } from '@/components/case-study-blocks'
import { withBase } from '@/lib/base-path'
import type { PlaygroundItem, PlaygroundMedia } from '@/lib/playground'

/**
 * Playground cards in a grid. Each card opens a pop-up (a native <dialog>, so focus,
 * Escape and screen readers work as expected) with the short version of the project.
 * The open pop-up is reflected in the address (#id), so a link can open straight to it.
 */
export function PlaygroundGallery({ items }: { items: PlaygroundItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const item = items.find((i) => i.id === openId) ?? null

  const open = useCallback((id: string) => {
    setOpenId(id)
    if (window.location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`)
  }, [])

  const close = useCallback(() => dialogRef.current?.close(), [])

  // Show the dialog once its content is ready.
  useEffect(() => {
    const dialog = dialogRef.current
    if (item && dialog && !dialog.open) dialog.showModal()
  }, [item])

  // Open from the address on load (e.g. /playground/#logo-design).
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (items.some((i) => i.id === id)) setOpenId(id)
  }, [items])

  return (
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
                className="transition duration-300 group-hover:-translate-y-1 group-hover:rotate-0 group-focus-visible:rotate-0 group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-background"
                caption={
                  <h2 className="font-serif text-xl italic transition-colors group-hover:text-accent">{entry.title}</h2>
                }
              >
                <div
                  className={`flex aspect-[4/3] items-center justify-center ${entry.media?.type === 'image' && entry.media.fit === 'cover' ? '' : 'p-4'}`}
                >
                  {entry.media?.type === 'image' ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={withBase(entry.media.src)}
                      alt=""
                      width={entry.media.width}
                      height={entry.media.height}
                      loading="lazy"
                      className={
                        entry.media.fit === 'cover'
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

      <dialog
        ref={dialogRef}
        aria-labelledby="playground-dialog-title"
        onClose={() => {
          setOpenId(null)
          if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search)
        }}
        // Clicking the dimmed backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        className="m-auto w-[min(60rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[1.75rem] border-0 bg-background p-0 text-foreground shadow-[0_30px_80px_-30px_rgba(36,24,26,0.6)] backdrop:bg-foreground/45 backdrop:backdrop-blur-[2px]"
      >
        {item ? (
          <div className="relative grid items-start gap-10 p-7 sm:p-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:gap-12 md:p-12">
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 z-10 flex size-11 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>

            {/* The work, in a polaroid */}
            <Polaroid tilt="-rotate-[1.5deg]" className="mx-auto w-full max-w-md">
              {item.media ? (
                <Media media={item.media} />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center text-sm text-muted-foreground">
                  Image coming soon
                </div>
              )}
            </Polaroid>

            <div className="md:pt-2">
              {/* Title and company, in the same pairing as the case study banners */}
              <h2 id="playground-dialog-title" className="pr-10 font-serif text-4xl leading-[1.05] tracking-tight md:text-[2.75rem]">
                {item.title}
              </h2>
              <p className="mt-3 text-sm font-semibold tracking-[0.14em] text-accent uppercase">{item.org}</p>
              <div className="mt-5 space-y-1 text-[0.95rem] text-muted-foreground">
                <p>
                  {item.role} · <span className="whitespace-nowrap">{item.timeframe}</span>
                </p>
                <p>{item.skills.join(' · ')}</p>
              </div>
              <p className="mt-5 leading-relaxed text-pretty text-foreground/80">
                <Rich text={item.description} />
              </p>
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
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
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
}: {
  tilt: string
  className?: string
  caption?: ReactNode
  children: ReactNode
}) {
  return (
    <figure
      className={`rounded-[0.875rem] bg-[#fbf8f3] p-2.5 pb-3 shadow-[0_14px_36px_-18px_rgba(36,24,26,0.4)] ${tilt} ${className}`}
    >
      <div className="overflow-hidden rounded-[0.6rem] bg-card">{children}</div>
      {caption ? <figcaption className="pt-3 pb-0.5 text-center">{caption}</figcaption> : null}
    </figure>
  )
}

function Media({ media }: { media: PlaygroundMedia }) {
  if (media.type === 'video') {
    return (
      <video
        src={withBase(media.src)}
        poster={media.poster ? withBase(media.poster) : undefined}
        controls
        playsInline
        aria-label={media.label}
        className="block w-full"
      />
    )
  }
  return (
    <div className={media.fit === 'cover' ? '' : 'flex aspect-[4/3] items-center justify-center p-6'}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase(media.src)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        className={media.fit === 'cover' ? 'block w-full object-cover' : 'max-h-full w-auto max-w-full object-contain'}
      />
    </div>
  )
}
