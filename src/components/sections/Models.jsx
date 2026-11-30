import { models } from '../../data/projects'
import Section from '../layout/Section'
import ProjectCard from '../ui/ProjectCard'
import LazyEmbed from '../ui/LazyEmbed'

export default function Models() {
  return (
    <Section id="models" title="3D Models">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model) => (
          <ProjectCard
            key={model.id}
            title={model.title}
            description={model.description}
          >
            <LazyEmbed
              src={`https://sketchfab.com/models/${model.sketchfabId}/embed?autostart=0&ui_theme=dark&dnt=1`}
              title={`Interactive 3D viewer: ${model.title}`}
              className="w-full h-full"
            />
          </ProjectCard>
        ))}
      </div>
    </Section>
  )
}
