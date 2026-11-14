import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

/** Centres content at the site's max width with responsive side padding. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[1120px] px-[clamp(18px,4vw,40px)]', className)} {...props} />
}
