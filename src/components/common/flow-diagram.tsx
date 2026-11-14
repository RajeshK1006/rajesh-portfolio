import { cn } from '@/lib/utils'

interface FlowDiagramProps {
  steps: string[]
  /** Tailwind border colour class for the chips, e.g. "border-[#d9dcf7]" */
  chipBorderClassName?: string
  className?: string
}

/** A row of chips joined by arrows: "Request → Check → Provider". Wraps on small screens. */
export function FlowDiagram({ steps, chipBorderClassName, className }: FlowDiagramProps) {
  return (
    <div aria-hidden className={cn('flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2', className)}>
      {steps.map((step, i) => (
        // Each arrow travels with the chip after it, so a wrapped line never ends on an arrow
        <span key={step} className="inline-flex items-center gap-1.5">
          {i > 0 && (
            <svg width="16" height="10" viewBox="0 0 18 10" className="shrink-0 text-[#8a90a0]">
              <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
          <span
            className={cn(
              'rounded-xl border bg-white px-3 py-2 text-[13px] font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(27,29,36,0.06)] sm:text-sm',
              chipBorderClassName,
            )}
          >
            {step}
          </span>
        </span>
      ))}
    </div>
  )
}
