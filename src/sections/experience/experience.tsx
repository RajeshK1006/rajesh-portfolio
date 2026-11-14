import { Section } from '@/components/layout/section'
import { Card } from '@/components/ui/card'
import { ExperienceItem } from '@/sections/experience/experience-item'
import type { Job, SectionMeta } from '@/types'

interface ExperienceProps {
  meta: SectionMeta
  jobs: Job[]
}

export function Experience({ meta, jobs }: ExperienceProps) {
  return (
    <Section meta={meta}>
      <Card className="px-[clamp(20px,3vw,36px)] py-2">
        <ol className="divide-y divide-border">
          {jobs.map((job) => (
            <ExperienceItem key={job.id} job={job} />
          ))}
        </ol>
      </Card>
    </Section>
  )
}
