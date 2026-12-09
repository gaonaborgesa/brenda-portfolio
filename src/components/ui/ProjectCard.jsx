import { useState, useRef, useLayoutEffect } from 'react'
import LazyEmbed from './LazyEmbed'
import VideoEmbed from './VideoEmbed'

/**
 * ProjectCard — used by Models, Rigs, and Animations sections
 *
 * Media priority:
 *   1. sketchfabId — interactive Sketchfab viewer (coming soon)
 *   2. youtubeId   — YouTube embed via VideoEmbed
 *   3. imageSrc    — static image from public/assets/
 *
 * Props:
 *   title        {string}  *required
 *   description  {string}  *required
 *   sketchfabId  {string}  optional — Sketchfab model ID
 *   youtubeId    {string}  optional — YouTube video ID
 *   imageSrc     {string}  optional — path relative to /public (e.g. '/assets/folderX/x.jpg')
 *   imageAlt     {string}  optional — alt text for imageSrc (otherwise, -> title)
 *   className    {string}  optional — extra classes on the card
 */
export default function ProjectCard({
  title,
  description,
  sketchfabId,
  youtubeId,
  imageSrc,
  imageAlt,
  className = '',
}) {
  const [expanded, setExpanded] = useState(false)
  const [isClamped, setIsClamped] = useState(false)
  const descRef = useRef(null)

  useLayoutEffect(() => {
    const el = descRef.current
    if (!el) return
    // Remove the clamp temporarily so scrollHeight reflects the full text height,
    // then restore it and compare to know whether truncation is actually happening.
    el.classList.remove('line-clamp-4')
    const fullHeight = el.scrollHeight
    el.classList.add('line-clamp-4')
    setIsClamped(fullHeight > el.clientHeight)
  }, [description])

  function renderMedia() {
    if (sketchfabId) {
      return (
        <LazyEmbed
          src={`https://sketchfab.com/models/${sketchfabId}/embed?autostart=0&ui_theme=dark&dnt=1`}
          title={`Interactive 3D viewer: ${title}`}
          className="w-full h-full"
        />
      )
    }
    if (youtubeId) {
      return (
        <VideoEmbed
          videoId={youtubeId}
          title={title}
          className="rounded-none h-full"
        />
      )
    }
    if (imageSrc) {
      return (
        <img
          src={imageSrc}
          alt={imageAlt || title}
          className="w-full h-full object-cover"
        />
      )
    }
    // Placeholder if no media is available
    return (
      <div className="w-full h-full flex items-center justify-center">
        <span className="text-text-secondary text-sm"> Media coming soon </span>
      </div>
    )
  }

  return (
    <article
      className={`
        bg-bg-card border border-border rounded-[var(--radius-card)]
        overflow-hidden flex flex-col
        transition-transform duration-300 hover:-translate-y-1
        ${className}
      `}
    >
      {/* Media slot */}
      <div className="w-full aspect-video bg-bg-secondary overflow-hidden">
        {renderMedia()}
      </div>

      {/* Text content */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="text-text-primary font-semibold text-lg leading-snug">
          {title}
        </h3>
        <div>
          <p
            ref={descRef}
            className={`text-text-secondary text-sm leading-relaxed ${!expanded ? 'line-clamp-4' : ''}`}
          >
            {description}
          </p>
          {(isClamped || expanded) && (
            <button
              onClick={() => setExpanded(prev => !prev)}
              aria-expanded={expanded}
              className="mt-1 text-accent text-xs font-medium hover:underline focus-visible:outline-none focus-visible:underline"
            >
              {expanded ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
