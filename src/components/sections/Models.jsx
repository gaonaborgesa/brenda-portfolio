import { models } from '../../data/projects'
import Section from '../layout/Section'
import ProjectCard from '../ui/ProjectCard'

export default function Models() {
  return (
    <Section id="models" title="3D Models">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model) => (
          <ProjectCard
            key={model.id}
            title={model.title}
            description={model.description}
            sketchfabId={model.sketchfabId}
            youtubeId={model.youtubeId}
            imageSrc={model.imageSrc}
            imageAlt={model.imageAlt}
          />
        ))}
      </div>
    </Section>
  )
}
