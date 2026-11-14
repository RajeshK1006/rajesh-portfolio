import { Section } from '@/components/layout/section'
import { ProjectCard } from '@/sections/work/project-card'
import type { Project, SectionMeta } from '@/types'

interface WorkProps {
  meta: SectionMeta
  projects: Project[]
}

export function Work({ meta, projects }: WorkProps) {
  return (
    <Section meta={meta}>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
