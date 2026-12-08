'use client'

import { useEffect, useRef, useState } from 'react'

type PrototypeEmbedProps = {
  src: string
  title: string
  /** The desktop size the prototype was designed for; it's scaled down to fit the column. */
  designWidth?: number
  designHeight?: number
}

/**
 * Shows a desktop prototype at its intended size, scaled down to fit the available width,
 * so it looks like a miniature browser window instead of a cramped, scrolling frame.
 * It stays fully interactive (mouse and keyboard).
 */
export function PrototypeEmbed({ src, title, designWidth = 1440, designHeight = 900 }: PrototypeEmbedProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.6)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / designWidth)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [designWidth])

  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ height: designHeight * scale }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="absolute top-0 left-0 origin-top-left border-0"
        style={{ width: designWidth, height: designHeight, transform: `scale(${scale})` }}
      />
    </div>
  )
}
