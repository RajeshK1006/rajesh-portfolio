import * as React from 'react'
import { Slot } from 'radix-ui'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium [&>svg]:size-3 [&>svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'border border-border bg-card text-muted-foreground px-2.5 py-1 text-[13px]',
        outline: 'border border-border bg-card text-foreground px-3.5 py-1.5 text-sm',
        success: 'bg-success-soft text-success-foreground px-3.5 py-1.5 text-sm',
        tag: 'rounded-md bg-white/70 text-muted-foreground px-2.5 py-0.5 text-[13px]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span'

  return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
