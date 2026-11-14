import type { SVGProps } from 'react'
import { Mail } from 'lucide-react'

import type { SocialIconName } from '@/types'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
    </svg>
  )
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22" />
    </svg>
  )
}

export function MediumIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="7" cy="12" r="5" />
      <ellipse cx="16" cy="12" rx="2.5" ry="5" />
      <path d="M21 7.5v9" />
    </svg>
  )
}

export function MailIcon(props: IconProps) {
  return <Mail aria-hidden width={18} height={18} {...(props as object)} />
}

const icons: Record<SocialIconName, (props: IconProps) => React.JSX.Element> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  medium: MediumIcon,
  mail: MailIcon,
}

/** Renders the icon for a SocialLink's `icon` name. */
export function SocialIcon({ name, ...props }: IconProps & { name: SocialIconName }) {
  const Icon = icons[name]
  return <Icon {...props} />
}
