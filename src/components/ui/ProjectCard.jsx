import { useState } from 'react'

/**
 * ProjectCard — reusable card wrapper used by Models, Rigs, and Animations sections.
 *
 * Props:
 *   title    {string}    *required — project title
 *   description {string} *required — short description text
 *   children {ReactNode} *required — the media content slot (embed, video, etc.)
 *   className {string}   optional  — extra classes on the card
 */
export default function ProjectCard({ title, description, children, className = '' }) {
  const [expanded, setExpanded] = useState(false)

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
        {children}
      </div>

      {/* Text content */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="text-text-primary font-semibold text-lg leading-snug">
          {title}
        </h3>
        <div>
          <p
            className={`text-text-secondary text-sm leading-relaxed ${!expanded ? 'line-clamp-4' : ''}`}
          >
            {description}
          </p>
          <button
            onClick={() => setExpanded(prev => !prev)}
            aria-expanded={expanded}
            className="mt-1 text-accent text-xs font-medium hover:underline focus-visible:outline-none focus-visible:underline"
          >
            {expanded ? 'Show less' : 'Show more'}
          </button>
        </div>
      </div>
    </article>
  )
}
