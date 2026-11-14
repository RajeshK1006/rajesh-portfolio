import { CopyEmailButton } from '@/components/common/copy-email-button'
import { SocialIcon } from '@/components/icons/brand-icons'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'
import type { ContactContent, SectionMeta, SiteConfig } from '@/types'

interface ContactProps {
  meta: SectionMeta
  content: ContactContent
  site: SiteConfig
}

export function Contact({ meta, content, site }: ContactProps) {
  const links = site.socials.filter((s) => s.icon !== 'medium')

  return (
    <Section meta={meta} customHeading>
      <div className="flex flex-col items-start gap-5.5 rounded-[32px] bg-brand-soft p-[clamp(28px,6vw,80px)]">
        <h2
          id={`${meta.id}-heading`}
          className="max-w-[14ch] font-display text-[clamp(36px,5.4vw,72px)] leading-[1.02] font-bold tracking-[-0.03em]"
        >
          {content.heading}
        </h2>
        <p className="max-w-[520px] text-lg text-[#3e4357]">{content.text}</p>

        <div className="flex w-full flex-wrap gap-3 max-sm:flex-col">
          <Button asChild size="lg" className="max-sm:w-full">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </Button>
          <CopyEmailButton email={site.email} variant="soft" size="lg" className="max-sm:w-full" />
          {links.map((link) => (
            <Button key={link.href} asChild size="lg" variant="soft" className="max-sm:w-full">
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <SocialIcon name={link.icon} />
                {link.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </Section>
  )
}
