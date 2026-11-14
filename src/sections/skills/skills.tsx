import { Section } from '@/components/layout/section'
import { Card } from '@/components/ui/card'
import type { Certification, Education, SectionMeta, SkillGroup, Writing } from '@/types'

interface SkillsProps {
  meta: SectionMeta
  groups: SkillGroup[]
  education: Education[]
  certifications: Certification[]
  writing: Writing
}

function InfoCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Card className="flex flex-col gap-1 rounded-[20px] p-6">
      <h3 className="mb-1 text-sm font-normal text-muted-foreground">{label}</h3>
      {children}
    </Card>
  )
}

export function Skills({ meta, groups, education, certifications, writing }: SkillsProps) {
  return (
    <Section meta={meta}>
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            <h3 className="text-[15px] font-semibold text-brand">{group.title}</h3>
            <p className="leading-[1.7] text-body">{group.items.join(', ')}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        <InfoCard label="Education">
          {education.map((item, i) => (
            <div key={item.degree} className={i > 0 ? 'mt-2.5' : undefined}>
              <p className="font-semibold">
                {item.degree}, {item.school}
              </p>
              <p className="text-body">{item.details}</p>
            </div>
          ))}
        </InfoCard>

        <InfoCard label="Certifications and writing">
          <ul>
            {certifications.map((cert) => (
              <li key={cert.name} className="font-semibold">
                {cert.href ? (
                  <a href={cert.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                    {cert.name}
                  </a>
                ) : (
                  cert.name
                )}
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-body">{writing.summary}</p>
          <a
            href={writing.href}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start font-semibold underline underline-offset-4 transition-colors hover:text-brand"
          >
            {writing.linkLabel}
          </a>
        </InfoCard>
      </div>
    </Section>
  )
}
