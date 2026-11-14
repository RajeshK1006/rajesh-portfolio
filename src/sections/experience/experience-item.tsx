import { StatusBadge } from '@/components/common/status-badge'
import type { Job } from '@/types'

export function ExperienceItem({ job }: { job: Job }) {
  return (
    <li className="flex flex-col gap-2 py-6 sm:flex-row sm:gap-8">
      <div className="flex shrink-0 flex-row items-center gap-3 sm:w-[180px] sm:flex-col sm:items-start sm:gap-1.5">
        <span className="text-sm text-muted-foreground">{job.period}</span>
        {job.current && <StatusBadge size="sm">Now</StatusBadge>}
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <h3 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-lg font-semibold">{job.role}</span>
          <span className="font-normal text-muted-foreground">{job.company}</span>
        </h3>
        <p className="max-w-[64ch] text-body">{job.description}</p>
      </div>
    </li>
  )
}
