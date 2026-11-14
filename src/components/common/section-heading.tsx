import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  id?: string
  title: string
  description?: string
  /** Heading level for the title. Sections use h2. */
  as?: 'h1' | 'h2'
  className?: string
}

/** Large display heading with an optional description aligned to the right. */
export function SectionHeading({ id, title, description, as: Tag = 'h2', className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-10 flex flex-wrap items-end justify-between gap-4', className)}>
      <Tag id={id} className="font-display text-[clamp(34px,4vw,52px)] leading-[1.05] font-bold tracking-[-0.025em]">
        {title}
      </Tag>
      {description && <p className="max-w-[380px] text-muted-foreground">{description}</p>}
    </div>
  )
}
