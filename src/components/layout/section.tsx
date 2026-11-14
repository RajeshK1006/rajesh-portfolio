import type { ReactNode } from 'react'

import { Reveal } from '@/components/common/reveal'
import { SectionHeading } from '@/components/common/section-heading'
import { cn } from '@/lib/utils'
import type { SectionMeta } from '@/types'

interface SectionProps {
  meta: SectionMeta
  children: ReactNode
  /**
   * Set when the section draws its own heading. That heading must use
   * id={`${meta.id}-heading`} so the section stays labelled.
   */
  customHeading?: boolean
  className?: string
}

/**
 * Standard page section: anchor id, heading from the data file, and content
 * that fades in on scroll. Use it for any new section you add.
 */
export function Section({ meta, children, customHeading, className }: SectionProps) {
  const headingId = `${meta.id}-heading`

  return (
    <section
      id={meta.id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={cn('pt-[clamp(72px,10vw,120px)] outline-none', className)}
    >
      {!customHeading && <SectionHeading id={headingId} title={meta.title} description={meta.description} />}
      <Reveal>{children}</Reveal>
    </section>
  )
}
