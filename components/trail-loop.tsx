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
    const o = w < 640 ? 12 : 20 // how far the loop sits outside the box
    const r = 28 // corner radius of the loop
    const cx = w / 2
    path = [
      `M ${cx} ${-lead}`,
      // down to the top edge, then all the way around the box clockwise
      `C ${cx} ${-lead * 0.5}, ${cx + 40} ${-o - 6}, ${cx + 80} ${-o}`,
      `H ${w + o - r}`,
      `Q ${w + o} ${-o}, ${w + o} ${-o + r}`,
      `V ${h + o - r}`,
      `Q ${w + o} ${h + o}, ${w + o - r} ${h + o}`,
      `H ${-o + r}`,
      `Q ${-o} ${h + o}, ${-o} ${h + o - r}`,
      `V ${-o + r}`,
      `Q ${-o} ${-o}, ${-o + r} ${-o}`,
      // and back across the top, crossing the incoming trail to close the loop
      `H ${cx + 40}`,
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
