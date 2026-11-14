import { Check, Copy } from 'lucide-react'
import type { VariantProps } from 'class-variance-authority'

import { Button, type buttonVariants } from '@/components/ui/button'
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard'

interface CopyEmailButtonProps extends VariantProps<typeof buttonVariants> {
  email: string
  className?: string
}

const labels = { idle: 'Copy email', copied: 'Copied', failed: 'Copy failed' } as const

/** Copies the email address and shows "Copied" for two seconds. */
export function CopyEmailButton({ email, variant = 'ghost', size = 'sm', className }: CopyEmailButtonProps) {
  const { status, copy } = useCopyToClipboard()

  return (
    <>
      <Button type="button" variant={variant} size={size} className={className} onClick={() => copy(email)}>
        {status === 'copied' ? <Check /> : <Copy />}
        {labels[status]}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === 'copied' && 'Email address copied'}
        {status === 'failed' && `Could not copy. The address is ${email}`}
      </span>
    </>
  )
}
