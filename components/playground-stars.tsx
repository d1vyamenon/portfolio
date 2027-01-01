'use client'

import type { CSSProperties } from 'react'
import { withBase } from '@/lib/base-path'
import type { PlaygroundItem } from '@/lib/playground'

// Small seeded random, so each star is a little different but the same on every visit.
function rng(seed: number) {
  let t = seed * 9301 + 49297
  return () => {
    t = (t * 9301 + 49297) % 233280
    return t / 233280
  }
}
const f = (n: number) => n.toFixed(2)

/** A five-point star with uneven points and slightly bowed edges, like one drawn with a marker (24×24 box). */
function handStar(seed: number) {
  const r = rng(seed)
  const pts: [number, number][] = []
  for (let k = 0; k < 10; k++) {
    const outer = k % 2 === 0
    const rad = outer ? 10.6 + r() * 1.1 : 4.3 + r() * 0.8
    const a = ((-90 + k * 36 + (r() - 0.5) * 7) * Math.PI) / 180
    pts.push([12 + rad * Math.cos(a), 12.6 + rad * Math.sin(a)])
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let k = 1; k <= 10; k++) {
    const [x0, y0] = pts[k - 1]
    const [x1, y1] = pts[k % 10]
    const bow = (r() - 0.5) * 1.4
    const mx = (x0 + x1) / 2 - (y1 - y0) * bow * 0.12
    const my = (y0 + y1) / 2 + (x1 - x0) * bow * 0.12
    d += ` Q${f(mx)} ${f(my)} ${f(x1)} ${f(y1)}`
  }
  return d + 'Z'
}

/** Loose, uneven pen strokes circling the star (100×100 box), like the dashes in a sketch. */
function handOrbit(seed: number) {
  const r = rng(seed + 7)
  const strokes: { d: string; w: number }[] = []
  let a = r() * 30
  while (a < 360 - 14) {
    const len = 8 + r() * 20
    const rad0 = 44 + (r() - 0.5) * 5
    const rad1 = 44 + (r() - 0.5) * 5
    const p = (ang: number, rad: number) => {
      const t = (ang * Math.PI) / 180
      return [50 + rad * Math.cos(t), 50 + rad * Math.sin(t)]
    }
    const [x0, y0] = p(a, rad0)
    const [x1, y1] = p(a + len, rad1)
    const [cx, cy] = p(a + len / 2, (rad0 + rad1) / 2 + 1.5 + r() * 2)
    strokes.push({ d: `M${f(x0)} ${f(y0)} Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`, w: 1.5 + r() * 1.3 })
    a += len + 12 + r() * 22
  }
  return strokes
}

/** SVG filters that make clean vector shapes wobble a little, like ink on paper. Used by every Playground star. */
export function HandDrawnFilters() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <filter id="pg-wobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="1.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="pg-wobble-lg" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="8" />
          <feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}

/**
 * Where each star sits on wide screens (percent of the field), how it's turned, and where its title goes.
 * Titles sit beside their star, like labels on a constellation map. Small screens stack the stars instead.
 */
const SPOTS: { x: number; y: number; tilt: number; bob: number; title: string; peek: string }[] = [
  // Top left, title tucked under its right side
  { x: 27, y: 15, tilt: -8, bob: 0, title: 'md:left-[86%] md:bottom-[2%] md:-rotate-[4deg] md:text-left', peek: 'md:-right-[18%] md:-top-[12%] rotate-[9deg]' },
  // Middle right, title angled up along its upper left
  { x: 71, y: 49, tilt: 10, bob: 1.6, title: 'md:right-[90%] md:top-[10%] md:origin-bottom-right md:-rotate-[16deg] md:text-right', peek: 'md:-right-[20%] md:-top-[14%] rotate-[8deg]' },
  // Bottom left, title beneath it
  { x: 35, y: 84, tilt: -3, bob: 0.8, title: 'md:left-[88%] md:bottom-[6%] md:rotate-[3deg] md:text-left', peek: 'md:-left-[22%] md:-top-[10%] -rotate-[9deg]' },
]

export function StarField({
  items,
  titleFont,
  onOpen,
}: {
  items: PlaygroundItem[]
  titleFont: string
  onOpen: (id: string) => void
}) {
  return (
    <>
    <HandDrawnFilters />
    <ul className="flex flex-col gap-28 md:relative md:block md:h-[76rem]">
      {items.map((entry, i) => {
        const spot = SPOTS[i % SPOTS.length]
        return (
          <li
            key={entry.id}
            className={`w-fit md:absolute md:top-(--y) md:left-(--x) md:-translate-x-1/2 md:-translate-y-1/2 ${
              i % 2 ? 'self-end mr-4' : 'self-start ml-4'
            }`}
            style={{ '--x': `${spot.x}%`, '--y': `${spot.y}%` } as CSSProperties}
          >
            {/* Floats in on load, then drifts gently */}
            <div className="float-in" style={{ '--in': `${0.5 + i * 0.22}s` } as CSSProperties}>
            <div className="bob" style={{ '--bob': `${spot.bob}s` } as CSSProperties}>
              <button
                type="button"
                onClick={() => onOpen(entry.id)}
                aria-haspopup="dialog"
                className="group relative block size-[16rem] rounded-full focus-visible:outline-none md:size-[21rem]"
              >
                {/* A peek at the project: a little polaroid that slides out from behind the star on hover */}
                {entry.cover ? (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute max-md:-top-[8%] max-md:-right-[14%] w-[62%] scale-50 bg-[#fbf8f3] p-1.5 pb-5 opacity-0 shadow-[0_10px_24px_-10px_rgba(36,24,26,0.5)] transition duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 ${spot.peek}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBase(entry.cover.src)}
                      alt=""
                      width={entry.cover.width}
                      height={entry.cover.height}
                      loading="lazy"
                      className="block aspect-[4/3] w-full bg-card object-cover"
                    />
                  </span>
                ) : null}

                {/* Loose pen strokes circling the star; they spin faster on hover */}
                <svg viewBox="0 0 100 100" aria-hidden="true" className="orbit absolute inset-0 size-full overflow-visible">
                  <g filter="url(#pg-wobble-lg)" className="stroke-accent" fill="none" strokeLinecap="round">
                    {handOrbit(i + 1).map((st, k) => (
                      <path key={k} d={st.d} strokeWidth={st.w} />
                    ))}
                  </g>
                </svg>

                {/* The star itself: a marker-filled star with a loose pencil outline that doesn't quite line up; shakes on hover */}
                <span className="absolute inset-[13%]" style={{ rotate: `${spot.tilt}deg` }}>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="shake size-full overflow-visible drop-shadow-[0_6px_10px_rgba(110,31,44,0.22)] transition-[scale] duration-300 group-hover:scale-105"
                  >
                    <g filter="url(#pg-wobble)">
                      <path d={handStar(i + 11)} className="fill-accent stroke-accent" strokeWidth="0.9" strokeLinejoin="round" />
                      <path
                        d={handStar(i + 29)}
                        transform="translate(0.7 -0.5) rotate(3 12 12)"
                        fill="none"
                        className="stroke-accent"
                        strokeWidth="0.35"
                        strokeLinejoin="round"
                      />
                    </g>
                  </svg>
                </span>

                {/* Title, like a hand-written label */}
                <span
                  className={`${titleFont} absolute w-[15rem] text-center text-4xl leading-[0.95] text-accent max-md:top-full max-md:left-1/2 max-md:mt-3 max-md:-translate-x-1/2 md:w-[16rem] md:text-[2.9rem] ${spot.title}`}
                >
                  <span className="bg-[linear-gradient(transparent_62%,rgba(110,31,44,0.14)_62%)] box-decoration-clone bg-no-repeat transition-[background-size] duration-300 [background-size:0%_100%] group-hover:[background-size:100%_100%] group-focus-visible:[background-size:100%_100%]">
                    {entry.title}
                  </span>
                </span>
              </button>
            </div>
            </div>
          </li>
        )
      })}
    </ul>
    </>
  )
}
