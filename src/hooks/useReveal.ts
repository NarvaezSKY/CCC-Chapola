import { useCallback, useRef, useState } from 'react'

type Options = {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

/**
 * Small hook that toggles an `is-visible` class when the element enters the viewport.
 * Used to drive CSS scroll-reveal animations.
 */
export function useReveal<T extends HTMLElement>(options: Options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -40px 0px', once = true } = options
  const [visible, setVisible] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const visibleRef = useRef(false)

  const ref = useCallback((node: T | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect()
      observerRef.current = null
    }
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      visibleRef.current = true
      return
    }

    // Keep already-revealed content visible when it remounts (e.g. switching tabs back).
    if (once && visibleRef.current) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          visibleRef.current = true
          if (once) observer.unobserve(node)
        } else if (!once) {
          setVisible(false)
          visibleRef.current = false
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    observerRef.current = observer
  }, [threshold, rootMargin, once])

  return { ref, visible }
}
