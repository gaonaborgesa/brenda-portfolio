import LazyEmbed from './LazyEmbed'

/**
 * VideoEmbed — responsive 16:9 YouTube embed with lazy loading.
 *
 * Props:
 *   videoId   {string}  *required — YouTube video ID (the part after ?v=)
 *   title     {string}  *required — accessible iframe title
 *   className {string}  optional  — classes applied to the outer container
 */
export default function VideoEmbed({ videoId, title, className = '' }) {
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`

  return (
    // aspect-video = 16:9 ratio via Tailwind
    <div className={`aspect-video w-full overflow-hidden rounded-[var(--radius-card)] ${className}`}>
      <LazyEmbed
        src={embedUrl}
        title={title || 'YouTube video player'}
      />
    </div>
  )
}
