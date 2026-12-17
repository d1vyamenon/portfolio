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
    // A soft oval around the whole block, a little wider than it.
    const a = w / 2 + (small ? 6 : 14)
    const b = h / 2 + (small ? 14 : 26)
    const n = 2.6 // 2 = true ellipse; a touch higher keeps the corners roomy
    const pt = (t: number, scale: number): [number, number] => {
      const c = Math.cos(t)
      const s = Math.sin(t)
      return [cx + scale * a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + scale * b * Math.sign(s) * Math.abs(s) ** (2 / n)]
    }
    // Clockwise, starting right of top center, a bit more than once around and easing inward
    // so the end tucks inside the start.
    const t0 = -Math.PI / 2 + 0.22
    const turns = 2 * Math.PI + 0.5
    const pts: [number, number][] = []
    for (let i = 0; i <= 260; i++) {
      const f = i / 260
      pts.push(pt(t0 + f * turns, 1.02 - 0.05 * f))
    }
    const [fx, fy] = pts[0]
    // The incoming trail dips down, makes a small curl, then joins the oval.
    const r = small ? 20 : 30
    const jx = (cx + fx) / 2
    const jy = fy - 6
    path = [
      `M ${cx} ${-lead}`,
      `C ${cx} ${-lead * 0.45}, ${jx - 50} ${jy}, ${jx} ${jy}`,
      `C ${jx + 1.1 * r} ${jy}, ${jx + 0.9 * r} ${jy - 1.1 * r}, ${jx + 0.2 * r} ${jy - r}`,
      `C ${jx - 0.5 * r} ${jy - 0.9 * r}, ${jx - 0.3 * r} ${jy + 0.15 * r}, ${jx + 0.6 * r} ${jy + 0.2 * r}`,
      `C ${jx + 1.2 * r} ${jy + 0.3 * r}, ${fx - 30} ${fy}, ${fx} ${fy}`,
      `L ${pts.slice(1).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')}`,
    ].join(' ')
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
