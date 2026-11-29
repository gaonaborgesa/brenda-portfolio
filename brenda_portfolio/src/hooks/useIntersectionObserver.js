import { useEffect, useRef, useState } from 'react'

/**
 * useIntersectionObserver
 * Returns [ref, isVisible] — attach ref to any element and isVisible will
 * flip true once it enters the viewport. Used to lazy-load heavy embeds.
 *
 * @param {IntersectionObserverInit} options - Standard IntersectionObserver options
 * @param {boolean} triggerOnce - If true (default), stays true after first intersection
 */
export function useIntersectionObserver(
  options = {},
  triggerOnce = true
) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        if (triggerOnce) observer.disconnect()
      } else if (!triggerOnce) {
        setIsVisible(false)
      }
    }, { threshold: 0.1, ...options })

    observer.observe(element)
    return () => observer.disconnect()
  }, [options, triggerOnce])

  return [ref, isVisible]
}
