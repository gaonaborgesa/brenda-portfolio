import { rigs } from '../../data/projects'
import Section from '../layout/Section'
import LazyEmbed from '../ui/LazyEmbed'
import VideoEmbed from '../ui/VideoEmbed'

export default function Rigs() {
  return (
    <Section id="rigs" title="3D Rigs">
      <div className="flex flex-col gap-10">
        {rigs.map((rig) => (
          <article
            key={rig.id}
            className="bg-bg-card border border-border rounded-[var(--radius-card)] overflow-hidden"
          >
            {/* Two-panel media layout: viewer left, breakdown video right */}
            <div className="grid grid-cols-1 md:grid-cols-2">

              {/* Sketchfab interactive viewer */}
              <div className="aspect-video bg-bg-secondary">
                <LazyEmbed
                  src={`https://sketchfab.com/models/${rig.sketchfabId}/embed?autostart=0&ui_theme=dark&dnt=1`}
                  title={`Interactive 3D rig viewer: ${rig.title}`}
                  className="w-full h-full"
                />
              </div>

              {/* Rigging breakdown video */}
              <div className="aspect-video bg-bg-secondary">
                <VideoEmbed
                  videoId={rig.breakdownVideoId}
                  title={`Rigging breakdown for ${rig.title}`}
                  className="rounded-none h-full"
                />
              </div>

            </div>

            {/* Text content */}
            <div className="p-5 border-t border-border">
              <div className="flex flex-col sm:flex-row sm:items-start sm:gap-6">
                <div className="flex-1">
                  <h3 className="text-text-primary font-semibold text-lg leading-snug">
                    {rig.title}
                  </h3>
                  <p className="mt-2 text-text-secondary text-sm leading-relaxed">
                    {rig.description}
                  </p>
                </div>
                {/* Labels */}
                {/* <div className="mt-3 sm:mt-0 flex gap-2 flex-shrink-0">
                  <span className="px-2.5 py-1 text-xs border border-border text-text-secondary rounded-full">
                    Interactive Mesh
                  </span>
                  <span className="px-2.5 py-1 text-xs border border-accent/40 text-accent rounded-full">
                    Rig Breakdown
                  </span>
                </div> */}
              </div>
            </div>

          </article>
        ))}
      </div>
    </Section>
  )
}
