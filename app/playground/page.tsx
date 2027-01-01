import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { Gochi_Hand } from 'next/font/google'
import { PlaygroundGallery } from '@/components/playground-gallery'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { playground } from '@/lib/playground'

// A hand-drawn marker face, used only for the Playground title.
const marker = Gochi_Hand({ subsets: ['latin'], weight: '400' })

export const metadata: Metadata = {
  title: 'Playground',
  description: 'Work by Divya Menon that explores her other interests or doesn’t quite fit her main case studies.',
}

// Stars scattered around the title: [left %, top %, size px, tilt deg, delay s]. Positions are relative to the title box.
// In the left-aligned (plain cards) preview, the left-hand stars move above the word so they stay on the page.
const PLAIN_LEFT: Record<number, [number, number]> = { 0: [1, -52], 1: [12, -44], 2: [-3, -14] }

const STARS: [number, number, number, number, number][] = [
  [-17, -16, 46, -12, 0],
  [-6, -20, 26, 18, 1.2],
  [-12, 38, 26, -4, 2.1],
  [101, 30, 26, 10, 0.6],
  [96, 68, 28, -20, 1.7],
  [106, 58, 48, 8, 2.6],
]

function Star({ size, style, plain }: { size: number; style: CSSProperties; plain?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={`star absolute fill-accent ${plain ? '[html[data-cards=plain]_&]:left-[var(--pl)]! [html[data-cards=plain]_&]:top-[var(--pt)]!' : ''}`}
      style={style}
    >
      {/* A slightly uneven, hand-drawn five-point star */}
      <path d="M12.2 1.6 14.9 8.6 22.6 8.9 16.5 13.6 18.8 21.5 12 16.9 5.1 21.2 7.6 13.5 1.5 8.6 9.3 8.5Z" />
    </svg>
  )
}

export default function PlaygroundPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-container pt-14 pb-12 md:pt-20">
        <header className="mx-auto max-w-3xl text-center [html[data-cards=plain]_&]:mx-0 [html[data-cards=plain]_&]:text-left">
          <h1 className={`${marker.className} relative inline-block text-7xl leading-none text-accent md:text-8xl`}>
            Playground
            {STARS.map(([left, top, size, tilt, delay], i) => (
              <Star
                key={i}
                size={size}
                plain={i in PLAIN_LEFT}
                style={
                  {
                    left: `${left}%`,
                    top: `${top}%`,
                    '--tilt': `${tilt}deg`,
                    '--delay': `${delay}s`,
                    ...(i in PLAIN_LEFT ? { '--pl': `${PLAIN_LEFT[i][0]}%`, '--pt': `${PLAIN_LEFT[i][1]}%` } : {}),
                  } as CSSProperties
                }
              />
            ))}
          </h1>
          <p className="mt-10 text-lg leading-relaxed text-pretty md:text-xl">
            Welcome to my playground! This is a space where you can find some of my work that explores my other interests
            or doesn’t quite fit the vibe of my current case studies. Feel free to take a look around!
          </p>
        </header>

        <div className="mt-16 md:mt-20">
          <PlaygroundGallery items={playground} />
        </div>
      </main>
      <SiteFooter showContact={false} />
    </>
  )
}
