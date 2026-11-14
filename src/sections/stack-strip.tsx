import { Badge } from '@/components/ui/badge'
import type { StackContent } from '@/types'

export function StackStrip({ content }: { content: StackContent }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 border-y border-border py-7">
      <span className="mr-2 text-sm text-muted-foreground">{content.label}</span>
      <ul className="contents">
        {content.items.map((item) => (
          <li key={item}>
            <Badge variant="outline">{item}</Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}
