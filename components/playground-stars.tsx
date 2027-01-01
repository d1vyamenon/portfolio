'use client'

import type { CSSProperties } from 'react'
import { withBase } from '@/lib/base-path'
import type { PlaygroundItem } from '@/lib/playground'

const STAR_PATH = 'M12.2 1.6 14.9 8.6 22.6 8.9 16.5 13.6 18.8 21.5 12 16.9 5.1 21.2 7.6 13.5 1.5 8.6 9.3 8.5Z'

/**
 * Where each star sits on wide screens (percent of the field), how it's turned, and where its title goes.
 * Titles sit beside their star, like labels on a constellation map. Small screens stack the stars instead.
 */
const SPOTS: { x: number; y: number; tilt: number; bob: number; title: string; peek: string }[] = [
  // Top left, title tucked under its right side
  { x: 25, y: 16, tilt: -8, bob: 0, title: 'md:left-[66%] md:-bottom-[4%] md:-rotate-[4deg]', peek: 'md:-right-[18%] md:-top-[12%] rotate-[9deg]' },
  // Middle right, title angled up along its upper left
  { x: 73, y: 49, tilt: 10, bob: 1.6, title: 'md:right-[84%] md:top-[4%] md:origin-bottom-right md:-rotate-[22deg]', peek: 'md:-right-[20%] md:-top-[14%] rotate-[8deg]' },
  // Bottom left, title beneath it
  { x: 36, y: 81, tilt: -3, bob: 0.8, title: 'md:left-[10%] md:-bottom-[10%] md:rotate-[3deg]', peek: 'md:-left-[22%] md:-top-[10%] -rotate-[9deg]' },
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
    <ul className="flex flex-col gap-20 md:relative md:block md:h-[56rem]">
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
                className="group relative block size-[13rem] rounded-full focus-visible:outline-none md:size-[15.5rem]"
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

                {/* Dashed orbit, hand-drawn-ish: uneven dashes with round ends; spins faster on hover */}
                <svg viewBox="0 0 100 100" aria-hidden="true" className="orbit absolute inset-0 size-full">
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    className="stroke-accent"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeDasharray="7 19 3 23 10 17"
                  />
                </svg>

                {/* The star itself; shakes on hover */}
                <span className="absolute inset-[17%]" style={{ rotate: `${spot.tilt}deg` }}>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="shake size-full fill-accent drop-shadow-[0_6px_10px_rgba(110,31,44,0.25)] transition-[scale] duration-300 group-hover:scale-105"
                  >
                    <path d={STAR_PATH} />
                  </svg>
                </span>

                {/* Title, like a hand-written label */}
                <span
                  className={`${titleFont} absolute text-center text-3xl leading-none whitespace-nowrap text-accent max-md:top-full max-md:left-1/2 max-md:mt-3 max-md:-translate-x-1/2 md:text-[2.6rem] ${spot.title}`}
                >
                  <span className="bg-[linear-gradient(transparent_62%,rgba(110,31,44,0.14)_62%)] bg-no-repeat transition-[background-size] duration-300 [background-size:0%_100%] group-hover:[background-size:100%_100%] group-focus-visible:[background-size:100%_100%]">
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
  )
}
