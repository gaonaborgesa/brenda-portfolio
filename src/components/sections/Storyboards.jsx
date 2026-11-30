import { useState } from 'react'
import { storyboards } from '../../data/projects'
import Section from '../layout/Section'
import StoryboardLightbox from '../ui/StoryboardLightbox'
import VideoEmbed from '../ui/VideoEmbed'

export default function Storyboards() {
  // Track which project's lightbox is open and which panel index to start at
  const [lightboxState, setLightboxState] = useState({
    open: false,
    projectId: null,
    startIndex: 0,
  })

  const openLightbox = (projectId, panelIndex) => {
    setLightboxState({ open: true, projectId, startIndex: panelIndex })
  }

  const closeLightbox = () => {
    setLightboxState((prev) => ({ ...prev, open: false }))
  }

  // Get the currently open project's panels (for the lightbox)
  const activePanels =
    storyboards.find((sb) => sb.id === lightboxState.projectId)?.panels ?? []

  return (
    <Section id="storyboards" title="Storyboards">
      <div className="flex flex-col gap-14">
        {storyboards.map((sb) => (
          <div key={sb.id}>
            {/* Project heading */}
            <div className="mb-5">
              <h3 className="text-text-primary font-semibold text-xl">{sb.title}</h3>
              <p className="mt-1.5 text-text-secondary text-sm leading-relaxed max-w-2xl">
                {sb.description}
              </p>
            </div>

            {/* Panel thumbnail grid — click to open lightbox */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {sb.panels.map((panel, index) => (
                <button
                  key={panel.src}
                  onClick={() => openLightbox(sb.id, index)}
                  className="
                    group relative aspect-[4/3] overflow-hidden
                    rounded-lg border border-border
                    hover:border-accent focus-visible:border-accent
                    transition-colors cursor-pointer
                  "
                  aria-label={`Open panel ${index + 1}: ${panel.alt}`}
                >
                  <img
                    src={panel.src}
                    alt={panel.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Panel number overlay */}
                  <span className="
                    absolute bottom-1.5 right-1.5
                    bg-black/60 text-white text-xs px-1.5 py-0.5 rounded
                    opacity-0 group-hover:opacity-100 transition-opacity
                  ">
                    {index + 1} / {sb.panels.length}
                  </span>
                </button>
              ))}
            </div>

            {/* Optional animatic video */}
            {sb.animaticVideoId && (
              <div className="mt-6">
                <p className="text-text-secondary text-xs font-semibold uppercase tracking-widest mb-3">
                  Animatic (Optional video play-through)
                </p>
                <div className="max-w-2xl">
                  <VideoEmbed
                    videoId={sb.animaticVideoId}
                    title={`Animatic for ${sb.title}`}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Single lightbox instance — controlled by state above */}
      <StoryboardLightbox
        panels={activePanels}
        open={lightboxState.open}
        onClose={closeLightbox}
        startIndex={lightboxState.startIndex}
      />
    </Section>
  )
}
