import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

/**
 * LazyEmbed — defers setting the iframe src until the element enters the viewport.
 * Prevents heavy Sketchfab / YouTube iframes from blocking the initial page load.
 *
 * Props:
 *   src       {string}  *required — the iframe URL to load on intersection
 *   title     {string}  *required — accessible iframe title
 *   className {string}  optional  — classes applied to the iframe element
 */
export default function LazyEmbed({ src, title, className = '' }) {
  const [ref, isVisible] = useIntersectionObserver({ rootMargin: '200px' })

  return (
    <div ref={ref} className="relative w-full h-full min-h-[300px]">
      {/* Skeleton placeholder shown while the embed hasn't loaded yet */}
      {!isVisible && (
        <div className="absolute inset-0 bg-bg-secondary animate-pulse rounded-[var(--radius-card)] flex items-center justify-center">
          <span className="text-text-secondary text-sm">Loading 3D viewer…</span>
        </div>
      )}

      {isVisible && (
        <iframe
          src={src}
          title={title}
          className={`w-full h-full border-0 ${className}`}
          allow="autoplay; fullscreen; xr-spatial-tracking"
          allowFullScreen
          loading="lazy"
        />
      )}
    </div>
  )
}
