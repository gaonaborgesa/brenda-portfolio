import { skills } from '../../data/projects'
import Section from '../layout/Section'

export default function Skills() {
  return (
    <Section id="skills" title="Skills & Tools ---- **CHECK**">
      <div className="flex flex-col gap-8">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-widest mb-3">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="
                    px-3 py-1.5 text-sm text-text-secondary
                    border border-border rounded-full
                    hover:border-accent hover:text-text-primary
                    transition-colors cursor-default
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
