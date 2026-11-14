import { SocialIcon } from '@/components/icons/brand-icons'
import { cn } from '@/lib/utils'
import type { SocialLink } from '@/types'

interface SocialLinksProps {
  links: SocialLink[]
  className?: string
}

/** Round icon buttons for social profiles. Opens each in a new tab. */
export function SocialLinks({ links, className }: SocialLinksProps) {
  return (
    <ul className={cn('flex gap-1', className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-brand-soft hover:text-brand"
          >
            <SocialIcon name={link.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
