import { Download } from 'lucide-react'

import { StatusBadge } from '@/components/common/status-badge'
import { Button } from '@/components/ui/button'
import { ProfileCard } from '@/sections/hero/profile-card'
import type { HeroContent, SiteConfig } from '@/types'

interface HeroProps {
  content: HeroContent
  site: SiteConfig
}

export function Hero({ content, site }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="flex flex-wrap items-end gap-12 pt-[clamp(72px,11vw,140px)] pb-[clamp(56px,8vw,96px)]"
    >
      <div className="flex flex-[1_1_560px] animate-enter flex-col gap-7">
        <StatusBadge>{content.availability}</StatusBadge>

        <h1
          id="hero-heading"
          className="max-w-[13ch] font-display text-[clamp(44px,6.4vw,84px)] leading-[1.02] font-bold tracking-[-0.03em]"
        >
          {content.headline}
        </h1>

        <p className="max-w-[560px] text-[clamp(18px,1.6vw,20px)] text-muted-foreground">{content.intro}</p>

        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${site.email}`}>{content.primaryCta}</a>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer">
              <Download />
              {content.resumeCta}
            </a>
          </Button>
        </div>
      </div>

      <ProfileCard
        site={site}
        glance={content.glance}
        className="w-full flex-[0_1_340px] animate-enter [animation-delay:150ms] max-md:flex-auto"
      />
    </section>
  )
}
