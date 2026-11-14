import { ArrowUp } from 'lucide-react'

import { Container } from '@/components/layout/container'

interface FooterProps {
  siteName: string
  city: string
  note: string
  backToTop: string
}

export function Footer({ siteName, city, note, backToTop }: FooterProps) {
  return (
    <footer>
      <Container className="flex flex-wrap items-center justify-between gap-3 pt-10 pb-12 text-sm text-muted-foreground">
        <p>
          {siteName}, {city}. {note}
        </p>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-brand"
        >
          {backToTop}
          <ArrowUp className="size-3.5" aria-hidden />
        </a>
      </Container>
    </footer>
  )
}
