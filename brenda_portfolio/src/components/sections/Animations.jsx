import { animations } from '../../data/projects'
import Section from '../layout/Section'
import ProjectCard from '../ui/ProjectCard'
import VideoEmbed from '../ui/VideoEmbed'

export default function Animations() {
  return (
    <Section id="animations" title="Animations">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {animations.map((anim) => (
          <ProjectCard
            key={anim.id}
            title={anim.title}
            description={anim.description}
          >
            <VideoEmbed
              videoId={anim.youtubeId}
              title={anim.title}
              className="rounded-none h-full"
            />
          </ProjectCard>
        ))}
      </div>
    </Section>
  )
}
