import { rigs } from '../../data/projects'
import Section from '../layout/Section'
import ProjectCard from '../ui/ProjectCard'

export default function Rigs() {
  return (
    <Section id="rigs" title="3D Rigs">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rigs.map((rig) => (
          <ProjectCard
            key={rig.id}
            title={rig.title}
            description={rig.description}
            sketchfabId={rig.sketchfabId}
            youtubeId={rig.youtubeId}
            imageSrc={rig.imageSrc}
            imageAlt={rig.imageAlt}
          />
        ))}
      </div>
    </Section>
  )
}
