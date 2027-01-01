import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Find the nearest scrollable ancestor. The authenticated app shell scrolls
 * an inner <main> (.mobile-main), public pages scroll the window — so
 * ScrollTrigger must be told which element actually scrolls.
 */
function findScroller(el: HTMLElement): HTMLElement | Window {
  let node: HTMLElement | null = el.parentElement
  while (node) {
    const oy = getComputedStyle(node).overflowY
    if ((oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight + 4) return node
    node = node.parentElement
  }
  return window
}

/**
 * ScrollReveal — GSAP ScrollTrigger fade-up reveal (plays once when the
 * element enters the viewport of its scroller).
 *
 * Content is never hidden via CSS: the starting state is applied by GSAP
 * only, and prefers-reduced-motion disables the animation entirely, so
 * the page always shows content even if GSAP fails to load.
 */
export default function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const scroller = findScroller(el)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, scroller, start: 'top 88%', once: true, invalidateOnRefresh: true },
        },
      )
    }, el)
    // Positions shift as async Firebase data arrives — recalc once after mount.
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(raf)
      ctx.revert()
    }
  }, [delay, y])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
