'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { useInView } from '@/hooks/use-in-view'

type TrailLoopProps = {
  /** How far above the box the trail comes in from (the gap to the last project). */
  lead: number
  children: React.ReactNode
  className?: string
}

/**
 * The end of the journey: the dotted trail comes down from the last project and
 * loops once around this box before coming to rest.
 */
export function TrailLoop({ lead, children, className }: TrailLoopProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const boxRef = useRef<HTMLDivElement | null>(null)
  const maskId = useId()
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const measure = () => setSize({ w: box.offsetWidth, h: box.offsetHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  let path = ''
  if (size) {
    const { w, h } = size
    const small = w < 640
    const cx = w / 2
    const cy = h / 2
    // A rounded oval (a superellipse) that hugs the box, a little outside its edges.
    const a = w / 2 + (small ? 8 : 16)
    const b = h / 2 + (small ? 16 : 30)
    const n = 3 // 2 = ellipse; higher = boxier
    const pt = (t: number, scale: number) => {
      const c = Math.cos(t)
      const s = Math.sin(t)
      const x = cx + scale * a * Math.sign(c) * Math.abs(c) ** (2 / n)
      const y = cy + scale * b * Math.sign(s) * Math.abs(s) ** (2 / n)
      return `${x.toFixed(1)} ${y.toFixed(1)}`
    }
    // Start just right of top center and go clockwise a little more than once,
    // easing slightly inward so the end crosses inside the start like a drawn loop.
    const t0 = -Math.PI / 2 + 0.12
    const turns = 2 * Math.PI + 0.35
    const pts: string[] = []
    for (let i = 0; i <= 240; i++) {
      const f = i / 240
      pts.push(pt(t0 + f * turns, 1 - 0.035 * f))
    }
    const [fx, fy] = pts[0].split(' ').map(Number)
    path = [`M ${cx} ${-lead}`, `C ${cx} ${-lead * 0.4}, ${fx - 40} ${fy}, ${fx} ${fy}`, `L ${pts.slice(1).join(' L ')}`].join(' ')
  }

  return (
    <div
      ref={(node) => {
        boxRef.current = node
        ref.current = node
      }}
      className={cn('relative', className)}
    >
      {size ? (
        <svg
          aria-hidden="true"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x={-60}
              y={-lead - 20}
              width={size.w + 120}
              height={size.h + lead + 80}
            >
              <path
                d={path}
                pathLength={1}
                fill="none"
                stroke="white"
                strokeWidth={14}
                strokeDasharray="1 1"
                strokeDashoffset={inView ? 0 : 1}
                className="transition-[stroke-dashoffset] duration-[2600ms] ease-out motion-reduce:transition-none"
              />
            </mask>
          </defs>
          <path
            d={path}
            fill="none"
            mask={`url(#${maskId})`}
            className="stroke-muted-foreground/60"
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray="1 8"
          />
        </svg>
      ) : null}
      {children}
    </div>
  )
}
