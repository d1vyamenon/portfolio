'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { useInView } from '@/hooks/use-in-view'

export type ConnectorStyle = 'plain' | 'loop' | 'double-loop' | 'wave'

type JourneyConnectorProps = {
  /** Start and end, as a percentage of the width. */
  from: number
  to: number
  /** Plain curve, or one with a flourish partway along. */
  variant?: ConnectorStyle
  className?: string
}

/** Builds the dotted path between two projects, in pixels so loops stay round at any width. */
function buildPath(W: number, H: number, from: number, to: number, variant: ConnectorStyle) {
  const x0 = (from / 100) * W
  const x1 = (to / 100) * W
  const dir = x1 >= x0 ? 1 : -1
  const mx = (x0 + x1) / 2
  const my = H / 2
  const k = Math.min(1, H / 128) // shrink flourishes on short connectors
  const start = `M ${x0} 0`
  const toMid = `C ${x0} ${H * 0.4}, ${mx - dir * 90 * k} ${my}, ${mx} ${my}`
  const fromMid = (ox: number) => `C ${ox + dir * 90 * k} ${my}, ${x1} ${H * 0.6}, ${x1} ${H}`

  // A loop that rises above the line and comes back down across itself.
  const loop = (cx: number, r: number) =>
    [
      `C ${cx + dir * 1.1 * r} ${my}, ${cx + dir * 0.9 * r} ${my - 1.1 * r}, ${cx + dir * 0.2 * r} ${my - r}`,
      `C ${cx - dir * 0.5 * r} ${my - 0.9 * r}, ${cx - dir * 0.3 * r} ${my + 0.15 * r}, ${cx + dir * 0.6 * r} ${my + 0.2 * r}`,
    ].join(' ')

  switch (variant) {
    case 'loop':
      return [start, toMid, loop(mx, 52 * k), fromMid(mx + dir * 0.6 * 52 * k)].join(' ')
    case 'double-loop': {
      const r = 36 * k
      const step = dir * r * 0.6
      return [start, toMid, loop(mx, r), loop(mx + step, r * 0.85), fromMid(mx + step + dir * 0.6 * r * 0.85)].join(' ')
    }
    case 'wave': {
      // A few soft waves along the middle of the run.
      const span = Math.abs(x1 - x0) * 0.5
      const n = 3
      const seg = (dir * span) / n
      const a = 18 * k
      let d = `${start} C ${x0} ${H * 0.4}, ${mx - dir * span * 0.7} ${my}, ${mx - dir * span / 2} ${my}`
      for (let i = 0; i < n; i++) {
        const sx = mx - (dir * span) / 2 + seg * i
        const sign = i % 2 === 0 ? -1 : 1
        d += ` C ${sx + seg * 0.3} ${my + sign * a}, ${sx + seg * 0.7} ${my + sign * a}, ${sx + seg} ${my}`
      }
      return `${d} ${fromMid(mx + (dir * span) / 2)}`
    }
    default:
      return `${start} C ${x0} ${H * 0.55}, ${x1} ${H * 0.45}, ${x1} ${H}`
  }
}

export function JourneyConnector({ from, to, variant = 'plain', className }: JourneyConnectorProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4)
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

  const path = size ? buildPath(size.w, size.h, from, to, variant) : ''

  return (
    <div
      ref={(node) => {
        boxRef.current = node
        ref.current = node
      }}
      aria-hidden="true"
      className={cn('relative h-32 w-full md:h-44', className)}
    >
      {size ? (
        <svg
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="absolute inset-0 overflow-visible"
        >
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x={-80} y={-80} width={size.w + 160} height={size.h + 160}>
              <path
                d={path}
                pathLength={1}
                fill="none"
                stroke="white"
                strokeWidth={14}
                strokeDasharray="1 1"
                strokeDashoffset={inView ? 0 : 1}
                className="transition-[stroke-dashoffset] duration-[1600ms] ease-out motion-reduce:transition-none"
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
    </div>
  )
}
