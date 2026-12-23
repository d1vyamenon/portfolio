import { Fragment, type CSSProperties } from 'react'
import { LoopVideo } from '@/components/loop-video'
import Image from 'next/image'
import { ArrowUpRight, ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Block, ImageSlot } from '@/lib/projects'
import { withBase } from '@/lib/base-path'
import { PrototypeEmbed } from '@/components/prototype-embed'

/** Renders text with **double-asterisk** spans in bold. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-foreground">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

const shapes: Record<NonNullable<ImageSlot['shape']>, string> = {
  wide: 'aspect-[16/7]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
  tall: 'aspect-[9/16]',
}

/** A real image when `src` is set; otherwise a labeled placeholder box showing where one goes. */
function ImageBox({ slot }: { slot: ImageSlot }) {
  const natural = Boolean(slot.src && slot.width && slot.height && !slot.shape)
  const shape = natural ? '' : shapes[slot.shape ?? 'landscape']

  const media = slot.src ? (
    <Image
      src={withBase(slot.src)}
      alt={slot.alt ?? slot.label}
      width={slot.width ?? 1600}
      height={slot.height ?? 1200}
      className={cn(
        'h-auto w-full rounded-[1rem]',
        natural && !slot.bare ? 'border border-foreground/10 bg-card' : !natural && 'object-cover',
        shape,
      )}
      sizes="(min-width: 1024px) 896px, 100vw"
    />
  ) : (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center gap-2 rounded-[1rem] border-2 border-dashed border-foreground/15 bg-card p-4 text-center text-muted-foreground',
        shape,
      )}
    >
      <ImageIcon className="size-6 opacity-60" aria-hidden="true" />
      <span className="text-sm font-medium text-pretty">{slot.label}</span>
    </div>
  )

  if (!slot.caption && !slot.narrow && !slot.centered && !slot.medium) return media
  return (
    <figure className={cn(slot.narrow && 'mx-auto max-w-md', slot.medium && 'mx-auto max-w-xl', slot.centered && 'mx-auto max-w-5xl')}>
      {media}
      {slot.caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">{slot.caption}</figcaption>
      ) : null}
    </figure>
  )
}

export function CaseStudyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p
          className={cn(
            'text-lg leading-relaxed text-pretty text-foreground/80',
            block.accent && '[&_strong]:text-accent',
          )}
        >
          <Rich text={block.text} />
        </p>
      )

    case 'list':
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-lg leading-relaxed text-foreground/80">
              <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
              <span className="text-pretty">
                <Rich text={item} />
              </span>
            </li>
          ))}
        </ul>
      )

    case 'stats':
      return (
        <figure>
          <dl className={cn('grid gap-x-8 gap-y-6', block.items.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
            {block.items.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4 sm:border-l sm:border-foreground/15 sm:pl-8 sm:first:border-l-0 sm:first:pl-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="contents">
                  <span className="shrink-0 font-serif text-4xl font-normal tracking-tight text-accent">{stat.value}</span>
                  <span className="text-sm leading-snug text-pretty text-muted-foreground">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          {block.caption ? <figcaption className="mt-3 text-sm text-muted-foreground">{block.caption}</figcaption> : null}
        </figure>
      )

    case 'flow':
      // Steps in order, with small arrows between them (pointing right on wide screens, down on phones).
      return (
        <figure>
          <ol className="flex flex-col gap-3 md:flex-row md:items-start md:gap-5">
            {block.items.map((item, i) => (
              <Fragment key={item}>
                {i > 0 ? (
                  <li aria-hidden="true" className="flex shrink-0 md:self-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6 rotate-90 text-accent md:rotate-0"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </li>
                ) : null}
                <li className="min-w-0 leading-snug font-medium text-pretty md:flex-1">
                  <span aria-hidden="true" className="mb-1 block font-serif text-lg text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </li>
              </Fragment>
            ))}
          </ol>
          {block.note ? <figcaption className="mt-5 text-sm text-muted-foreground italic">{block.note}</figcaption> : null}
        </figure>
      )

    case 'cards':
      if (block.steps) {
        // Ordered steps: small arrows centered between them (pointing right on wide screens, down on phones).
        return (
          <ol className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
            {block.items.map((card, i) => (
              <Fragment key={card.title}>
                {i > 0 ? (
                  <li aria-hidden="true" className="flex shrink-0 justify-start md:self-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6 rotate-90 text-accent md:rotate-0"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </li>
                ) : null}
                <li className="min-w-0 md:flex-1">
                  {/* Titles reserve two lines on wide screens so the descriptions start level. */}
                  <h3 className="font-serif text-2xl md:min-h-[2lh]">{card.title}</h3>
                  <p className="mt-3 leading-relaxed text-pretty text-foreground">
                    <Rich text={card.text} />
                  </p>
                </li>
              </Fragment>
            ))}
          </ol>
        )
      }
      return (
        <div className={cn('grid gap-x-10 gap-y-8', block.items.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
          {block.items.map((card) => (
            <div
              key={card.title}
              className={cn(
                'min-w-0 md:border-l md:border-foreground/15 md:pl-10 md:first:border-l-0 md:first:pl-0',
                block.items.length === 4 && 'md:[&:nth-child(odd)]:border-l-0 md:[&:nth-child(odd)]:pl-0',
              )}
            >
              <h3 className="font-serif text-2xl">{card.title}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-foreground">
                <Rich text={card.text} />
              </p>
            </div>
          ))}
        </div>
      )

    case 'callouts':
      return (
        <ul className={cn(!block.plain && 'border-t border-foreground/15', block.plain && 'space-y-1')}>
          {block.items.map((item, i) => (
            <li
              key={item}
              className={cn(
                'flex items-baseline gap-5 text-lg leading-snug text-pretty',
                block.plain ? 'py-2' : 'border-b border-foreground/15 py-4',
              )}
            >
              <span aria-hidden="true" className="w-7 shrink-0 font-serif text-lg text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>
                <Rich text={item} />
              </span>
            </li>
          ))}
        </ul>
      )

    case 'columns': {
      // On wide screens the columns share one row grid (subgrid), so the titles line up and
      // each bullet starts level with its neighbour in the other column.
      const rows = 1 + Math.max(...block.items.map((col) => col.items.length))
      return (
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 md:gap-y-0">
          {block.items.map((col) => (
            <div
              key={col.title}
              className="md:row-span-(--rows) md:grid md:grid-rows-subgrid md:border-l md:border-foreground/15 md:pl-10 md:first:border-l-0 md:first:pl-0"
              style={{ '--rows': rows } as CSSProperties}
            >
              <h3 className="font-serif text-2xl md:pb-4">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 md:contents">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-foreground/80 md:pb-2.5">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-pretty">
                      <Rich text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )
    }

    case 'image':
      return <ImageBox slot={block} />

    case 'gallery':
      // Real images with known sizes sit in one row at a shared height, each as wide as its shape needs.
      if (block.items.length <= 4 && block.items.every((s) => s.src && s.width && s.height && !s.shape)) {
        return (
          <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-start', block.narrow && 'mx-auto max-w-2xl', block.medium && 'mx-auto max-w-3xl')}>
            {block.items.map((slot, i) => (
              <div
                key={`${slot.label}-${i}`}
                className="min-w-0 sm:[flex:var(--ratio)_1_0%]"
                style={{ '--ratio': slot.width! / slot.height! } as CSSProperties}
              >
                <ImageBox slot={slot} />
              </div>
            ))}
          </div>
        )
      }
      return (
        <div
          className={cn(
            'grid gap-3',
            block.items.length === 2 && 'sm:grid-cols-2',
            block.items.length === 3 && 'sm:grid-cols-3',
            block.items.length >= 4 && 'sm:grid-cols-2',
          )}
        >
          {block.items.map((slot, i) => (
            <ImageBox key={`${slot.label}-${i}`} slot={slot} />
          ))}
        </div>
      )

    case 'tools':
      return (
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {block.items.map((tool) => (
            <div
              key={tool.name}
              className="lg:border-l lg:border-foreground/15 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="font-serif text-2xl leading-tight tracking-tight text-accent">{tool.name}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">{tool.detail}</dd>
            </div>
          ))}
        </dl>
      )

    case 'media-notes': {
      const narrow = Boolean(block.image?.narrow)
      const List = block.numbered ? 'ol' : 'ul'
      return (
        <div
          className={cn(
            'grid items-start gap-8',
            narrow
              ? block.reverse
                ? 'md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] [&>*:first-child]:md:order-2'
                : 'md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-14 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)]'
              : block.reverse
                ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 [&>*:first-child]:lg:order-2'
                : 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14',
          )}
        >
          {block.video ? (
            <div
              className="overflow-hidden rounded-[1rem] border border-foreground/10 bg-card"
              style={{ aspectRatio: `${block.video.width} / ${block.video.height}` }}
            >
              <LoopVideo src={block.video.src} poster={block.video.poster} label={block.video.label} />
            </div>
          ) : block.image ? (
            <ImageBox slot={{ ...block.image, narrow: false, caption: undefined }} />
          ) : null}
          <div>
            {block.title ? <h3 className="mb-4 font-serif text-2xl tracking-tight">{block.title}</h3> : null}
            <List className="space-y-3">
              {block.items.map((item, i) => (
                <li key={item} className="flex gap-3 text-lg leading-relaxed text-foreground/80">
                  {block.numbered ? (
                    <span
                      aria-hidden="true"
                      className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-primary-foreground"
                    >
                      {i + 1}
                    </span>
                  ) : (
                    <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                  )}
                  <span className="text-pretty">
                    <Rich text={item} />
                  </span>
                </li>
              ))}
            </List>
          </div>
        </div>
      )
    }

    case 'video':
      return (
        <figure>
          <div
            className="overflow-hidden rounded-[1rem] border border-foreground/10 bg-card"
            style={{ aspectRatio: `${block.width} / ${block.height}` }}
          >
            <LoopVideo src={block.src} poster={block.poster} label={block.label} />
          </div>
          {block.caption ? (
            <figcaption className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      )

    case 'subheading':
      return <h3 className="pt-4 font-serif text-3xl tracking-tight">{block.text}</h3>

    case 'findings':
      // Compact two-column list: criterion and reach on one line, then the issue in a sentence.
      return (
        <ul className="grid gap-x-10 border-y border-foreground/10 md:grid-cols-2">
          {block.items.map((f) => (
            <li
              key={f.code + f.title}
              className="border-t border-foreground/10 py-4 first:border-t-0 md:[&:nth-child(2)]:border-t-0"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-xs font-semibold tracking-[0.08em] text-accent uppercase">
                  WCAG {f.code}
                </span>
                <span className="text-xs text-muted-foreground">{f.pages}</span>
              </div>
              <h3 className="mt-2 font-serif text-xl leading-tight">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-foreground/80">
                <Rich text={f.text} />
              </p>
            </li>
          ))}
        </ul>
      )

    case 'prototype':
      return (
        <figure>
          {block.note ? (
            <figcaption className="mb-5 text-lg leading-relaxed text-pretty text-foreground/80"><Rich text={block.note} /></figcaption>
          ) : null}
          {/* The live prototype is a desktop page, so it's embedded on larger screens only. */}
          <div className="hidden overflow-hidden rounded-[1rem] border border-foreground/10 bg-card md:block">
            <PrototypeEmbed src={block.src} title={block.title} />
          </div>
          <div className="mt-4 flex md:justify-end">
            <a
              href={block.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              Open the prototype
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </figure>
      )

    case 'statement':
      if (block.quote) {
        // Set like a pull quote: centered and large.
        return (
          <figure className="mx-auto max-w-4xl py-6 text-center md:py-10">
            <blockquote className="font-serif text-3xl leading-snug tracking-tight text-balance text-foreground md:text-[2.75rem] md:leading-tight">
              {block.text}
            </blockquote>
            <span aria-hidden="true" className="mx-auto mt-8 block h-0.5 w-16 rounded-full bg-accent" />
            {block.label ? (
              <figcaption className="mt-6 text-xs font-semibold tracking-[0.14em] text-accent uppercase">{block.label}</figcaption>
            ) : null}
          </figure>
        )
      }
      return (
        <figure>
          {block.label ? (
            <figcaption className="mb-3 text-xs font-semibold tracking-[0.12em] text-accent uppercase">{block.label}</figcaption>
          ) : null}
          <p className="font-serif text-3xl leading-tight tracking-tight text-pretty text-foreground md:text-4xl">
            {block.text}
          </p>
        </figure>
      )

    case 'questions':
      return (
        <dl className="border-t border-foreground/15">
          {block.items.map((item) => (
            <div
              key={item.theme}
              className="grid gap-1 border-b border-foreground/15 py-5 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8"
            >
              <dt className="font-serif text-2xl leading-tight text-accent">{item.theme}</dt>
              <dd>
                <ul className="space-y-2.5">
                  {item.questions.map((q) => (
                    <li key={q} className="flex gap-3 leading-relaxed text-pretty text-foreground/80">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      )

    case 'themes':
      return (
        <div className="space-y-12">
          {block.items.map((item) => (
            <section key={item.title}>
              <h3 className="font-serif text-3xl leading-tight tracking-tight text-balance text-foreground md:text-4xl">
                {item.title}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-pretty text-foreground/80">
                <Rich text={item.text} />
              </p>
            </section>
          ))}
        </div>
      )

    case 'insights':
      return (
        <ol className="grid gap-x-12 border-y border-foreground/15 md:grid-cols-2">
          {block.items.map((item) => (
            <li
              key={item.title}
              className="border-t border-foreground/15 py-7 first:border-t-0 md:[&:nth-child(2)]:border-t-0"
            >
              <h3 className="font-serif text-2xl leading-snug tracking-tight text-balance text-accent md:text-[1.75rem]">
                {item.title}
              </h3>
              {item.evidence ? <p className="mt-3 leading-relaxed text-pretty text-foreground/80">{item.evidence}</p> : null}
              {item.quote ? (
                <blockquote className="mt-3">
                  <p className="leading-relaxed text-pretty text-foreground/80 italic">“{item.quote}”</p>
                  {item.source ? (
                    <footer className="mt-1.5 text-xs font-semibold tracking-[0.12em] text-accent uppercase">
                      {item.source}
                    </footer>
                  ) : null}
                </blockquote>
              ) : null}
            </li>
          ))}
        </ol>
      )

    case 'profiles':
      // Outlined "ID cards" for participant groups.
      return (
        <div className="grid gap-6 md:grid-cols-2">
          {block.items.map((profile) => (
            <div key={profile.title} className="rounded-[1.25rem] border border-foreground/20 p-6 md:p-7">
              <div className="flex items-center gap-4 border-b border-dashed border-foreground/20 pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">{profile.label}</p>
                  <h4 className="mt-1 font-serif text-2xl leading-tight">{profile.title}</h4>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5">
                {profile.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-snug text-pretty">
                    <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>
                      <Rich text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )

    case 'note':
      return <p className="text-sm text-muted-foreground italic">{block.text}</p>
  }
}
