'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Rich } from '@/components/case-study-blocks'
import { withBase } from '@/lib/base-path'
import type { PlaygroundItem, PlaygroundMedia } from '@/lib/playground'

/**
 * Playground cards in a two-column grid. Each card opens a pop-up (a native <dialog>, so focus,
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
      <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {items.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => open(entry.id)}
              aria-haspopup="dialog"
              className="group block w-full text-left focus-visible:outline-none"
            >
              <div className="overflow-hidden rounded-[1.25rem] border border-foreground/10 bg-card transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-24px_rgba(36,24,26,0.45)] group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-background">
                <div className="flex aspect-[16/10] items-center justify-center p-8">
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
                          ? 'h-full w-full rounded-[0.75rem] object-cover'
                          : 'max-h-full w-auto max-w-full object-contain'
                      }
                    />
                  ) : null}
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h2 className="font-serif text-3xl leading-tight tracking-tight group-hover:text-accent">
                    {entry.title}
                  </h2>
                  <p className="mt-1.5 text-muted-foreground">{entry.org}</p>
                </div>
                <span className="mt-2 shrink-0 text-sm font-medium text-accent">
                  Take a look <span aria-hidden="true">→</span>
                </span>
              </div>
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
        className="m-auto w-[min(64rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[1.75rem] border-2 border-accent bg-background p-0 text-foreground shadow-[0_30px_80px_-30px_rgba(36,24,26,0.6)] backdrop:bg-foreground/45 backdrop:backdrop-blur-[2px]"
      >
        {item ? (
          <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-12 md:p-12">
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>

            {item.media ? <Media media={item.media} /> : null}

            <div className={item.media ? '' : 'md:col-span-2'}>
              <h2 id="playground-dialog-title" className="pr-10 font-serif text-4xl leading-tight tracking-tight text-accent">
                {item.title}
              </h2>
              <dl className="mt-5 space-y-3 text-[0.95rem]">
                <Detail label="Context" value={item.org} />
                <Detail label="Role" value={item.role} />
                <Detail label="Time frame" value={item.timeframe} />
                <Detail label="Skills" value={item.skills.join(', ')} />
              </dl>
              <p className="mt-6 border-t border-foreground/15 pt-6 leading-relaxed text-pretty text-foreground/85">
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

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
      <dt className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase leading-6">{label}</dt>
      <dd className="leading-6">{value}</dd>
    </div>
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
        className="w-full self-start rounded-[1rem] bg-card"
      />
    )
  }
  return (
    <div className="flex items-center justify-center self-start rounded-[1rem] bg-card p-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase(media.src)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        className={media.fit === 'cover' ? 'w-full rounded-[0.6rem] object-cover' : 'max-h-[60vh] w-auto max-w-full object-contain'}
      />
    </div>
  )
}
