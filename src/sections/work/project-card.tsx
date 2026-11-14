import { ArrowRight } from 'lucide-react'

import { FlowDiagram } from '@/components/common/flow-diagram'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Project, ProjectTint } from '@/types'

/** Soft background, border and dot-grid colours for each tint. Add a tint here to use it in projects.data.ts. */
const tints: Record<ProjectTint, { card: string; stage: string; chip: string }> = {
  indigo: { card: 'bg-[#eceefc]', stage: 'border-[#d9dcf7] [--dot:#d9dcf7]', chip: 'border-[#d9dcf7]' },
  mint: { card: 'bg-[#e7f4ee]', stage: 'border-[#cfe8db] [--dot:#cfe8db]', chip: 'border-[#cfe8db]' },
  peach: { card: 'bg-[#fcefe7]', stage: 'border-[#f3dacb] [--dot:#f3dacb]', chip: 'border-[#f3dacb]' },
  sky: { card: 'bg-[#eaf2fa]', stage: 'border-[#d2e2f2] [--dot:#d2e2f2]', chip: 'border-[#d2e2f2]' },
}

export function ProjectCard({ project }: { project: Project }) {
  const tint = tints[project.tint]
  const external = project.link.href.startsWith('http')

  return (
    <article
      className={cn(
        'group flex flex-col gap-3 rounded-[28px] p-3 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1',
        tint.card,
      )}
    >
      <div
        className={cn(
          'flex min-h-[180px] items-center justify-center rounded-[20px] border p-5 sm:min-h-[200px] sm:p-6',
          '[background-image:radial-gradient(var(--dot)_1px,transparent_1px)] [background-size:16px_16px]',
          tint.stage,
        )}
      >
        <FlowDiagram steps={project.flow} chipBorderClassName={tint.chip} />
      </div>

      <div className="flex flex-col gap-3 px-2 pt-2 pb-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-[26px] leading-tight font-bold tracking-[-0.015em]">{project.title}</h3>
          <Badge>{project.status}</Badge>
        </div>

        <p className="max-w-[60ch] text-body">{project.description}</p>

        <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="tag">{tag}</Badge>
            </li>
          ))}
        </ul>

        <a
          href={project.link.href}
          {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
          className="mt-1.5 inline-flex min-h-11 items-center gap-1.5 self-start font-semibold transition-colors hover:text-brand"
        >
          {project.link.label}
          <span className="sr-only"> for {project.title}</span>
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden
          />
        </a>
      </div>
    </article>
  )
}
