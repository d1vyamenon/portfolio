'use client'

import { useEffect, useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'

// Run before paint in the browser, as a plain effect during prerender.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function jumpToTop() {
  const html = document.documentElement
  const previous = html.style.scrollBehavior
  html.style.scrollBehavior = 'auto' // skip the smooth-scroll animation for page changes
  window.scrollTo(0, 0)
  html.style.scrollBehavior = previous
}

/** Every page opens at the top: after moving between pages, and after a refresh. */
export function ScrollToTop() {
  const pathname = usePathname()

  // Stop the browser from restoring the old scroll position on refresh.
  useIsoLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  useIsoLayoutEffect(() => {
    if (window.location.hash) return // a link to a section (like #journey) should still land on it
    jumpToTop()
    // Images and fonts can shift the layout just after load, so settle once more on the next frame.
    const id = requestAnimationFrame(jumpToTop)
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}
