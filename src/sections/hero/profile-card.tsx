import { CopyEmailButton } from '@/components/common/copy-email-button'
import { SocialLinks } from '@/components/common/social-links'
import { Card } from '@/components/ui/card'
import { useLocalTime } from '@/hooks/use-local-time'
import type { GlanceItem, SiteConfig } from '@/types'

interface ProfileCardProps {
  site: SiteConfig
  glance: GlanceItem[]
  className?: string
}

function Avatar({ name, photoUrl }: { name: string; photoUrl: string }) {
  if (photoUrl) {
    return <img src={photoUrl} alt={`Photo of ${name}`} className="size-14 rounded-full object-cover" width={56} height={56} />
  }
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
  return (
    <div
      role="img"
      aria-label={name}
      className="flex size-14 items-center justify-center rounded-full bg-brand-soft font-display text-lg font-bold text-brand"
    >
      {initials}
    </div>
  )
}

/** The "at a glance" card beside the hero headline. */
export function ProfileCard({ site, glance, className }: ProfileCardProps) {
  const time = useLocalTime(site.timeZone)

  return (
    <Card className={className} aria-label="At a glance">
      <div className="p-2">
        <div className="flex items-center gap-3.5 p-3.5">
          <Avatar name={site.name} photoUrl={site.photoUrl} />
          <div className="flex flex-col leading-snug">
            <span className="font-semibold">{site.name}</span>
            <span className="text-sm text-muted-foreground">
              {site.role}, {site.company}
            </span>
          </div>
        </div>

        <dl className="divide-y divide-border rounded-[18px] bg-background">
          {glance.map((item) => (
            <div key={item.label} className="flex justify-between gap-3 px-4 py-3.5 text-[15px]">
              <dt className="shrink-0 whitespace-nowrap text-muted-foreground">{item.label}</dt>
              <dd className="text-right font-medium">
                {item.value}
                {item.withClock && (
                  <>
                    , <time className="tabular-nums">{time}</time> {site.timeZoneLabel}
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex items-center justify-between gap-2 pt-2.5 pr-1 pb-1 pl-1.5">
          <CopyEmailButton email={site.email} />
          <SocialLinks links={site.socials.filter((s) => s.icon !== 'medium')} />
        </div>
      </div>
    </Card>
  )
}
