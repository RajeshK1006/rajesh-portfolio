import { useRef, useState } from 'react'
import { Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import type { NavItem } from '@/types'

interface MobileNavProps {
  items: NavItem[]
  siteName: string
}

/** Menu button and drop-down panel shown below the md breakpoint. */
export function MobileNav({ items, siteName }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  // Section to scroll to once the menu has fully closed (its scroll lock would cancel an earlier scroll)
  const pendingTarget = useRef<string | null>(null)
  const links = [...items, { id: 'contact', label: 'Contact' }]

  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    pendingTarget.current = id
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="top"
        className="p-2 pt-3"
        onCloseAutoFocus={(event) => {
          const id = pendingTarget.current
          if (!id) return
          event.preventDefault()
          pendingTarget.current = null
          const target = document.getElementById(id)
          if (!target) return
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          history.replaceState(null, '', `#${id}`)
          target.focus({ preventScroll: true })
        }}
      >
        <SheetTitle className="px-4 pt-1">{siteName}</SheetTitle>
        <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
        <nav aria-label="Sections" className="flex flex-col pb-1">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => goTo(event, item.id)}
              className="flex min-h-12 items-center rounded-xl px-4 font-medium transition-colors hover:bg-background"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
