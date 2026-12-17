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
    const o = small ? 10 : 18 // how far the loop sits outside the box
    const amp = small ? 4 : 7 // how much it wiggles
    const r = 36 // corner radius
    const cx = w / 2

    // Walk clockwise around a rounded rectangle, starting just right of the top center,
    // and push each point in or out a little so the line wobbles like it was drawn by hand.
    const L = { x: -o, y: -o, w: w + 2 * o, h: h + 2 * o }
    const straight = [L.w - 2 * r, L.h - 2 * r]
    const arc = (Math.PI / 2) * r
    const perimeter = 2 * straight[0] + 2 * straight[1] + 4 * arc
    const at = (d: number) => {
      // position and outward normal at distance d from the top-left end of the top edge
      d = ((d % perimeter) + perimeter) % perimeter
      const segs: [number, (t: number) => [number, number, number, number]][] = [
        [straight[0], (t) => [L.x + r + t, L.y, 0, -1]],
        [arc, (t) => { const a = -Math.PI / 2 + t / r; return [L.x + L.w - r + r * Math.cos(a), L.y + r + r * Math.sin(a), Math.cos(a), Math.sin(a)] }],
        [straight[1], (t) => [L.x + L.w, L.y + r + t, 1, 0]],
        [arc, (t) => { const a = t / r; return [L.x + L.w - r + r * Math.cos(a), L.y + L.h - r + r * Math.sin(a), Math.cos(a), Math.sin(a)] }],
        [straight[0], (t) => [L.x + L.w - r - t, L.y + L.h, 0, 1]],
        [arc, (t) => { const a = Math.PI / 2 + t / r; return [L.x + r + r * Math.cos(a), L.y + L.h - r + r * Math.sin(a), Math.cos(a), Math.sin(a)] }],
        [straight[1], (t) => [L.x, L.y + L.h - r - t, -1, 0]],
        [arc, (t) => { const a = Math.PI + t / r; return [L.x + r + r * Math.cos(a), L.y + r + r * Math.sin(a), Math.cos(a), Math.sin(a)] }],
      ]
      for (const [len, f] of segs) {
        if (d <= len) return f(d)
        d -= len
      }
      return segs[0][1](0)
    }
    const startD = cx + o - r + 70 // a little right of top center
    const total = perimeter + 40 // once around, then overlap the start to close the loop
    const pts: string[] = []
    for (let s = 0; s <= total; s += 6) {
      const [x, y, nx, ny] = at(startD + s)
      const wob = amp * (0.65 * Math.sin(s / 55) + 0.35 * Math.sin(s / 23 + 1.3))
      pts.push(`${(x + nx * wob).toFixed(1)} ${(y + ny * wob).toFixed(1)}`)
    }
    const [fx, fy] = pts[0].split(' ').map(Number)
    path = [`M ${cx} ${-lead}`, `C ${cx} ${-lead * 0.45}, ${fx - 50} ${fy - 4}, ${fx} ${fy}`, `L ${pts.slice(1).join(' L ')}`].join(' ')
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
