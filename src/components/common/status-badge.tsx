import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  children: React.ReactNode
  size?: 'sm' | 'md'
  className?: string
}

/** Green pill with a dot. Used for "Open to roles" and the "Now" job marker. */
export function StatusBadge({ children, size = 'md', className }: StatusBadgeProps) {
  return (
    <Badge variant="success" className={cn(size === 'sm' && 'gap-1.5 px-2.5 py-0.5 text-[13px]', className)}>
      <span aria-hidden className={cn('rounded-full bg-success', size === 'sm' ? 'size-1.5' : 'size-2')} />
      {children}
    </Badge>
  )
}
