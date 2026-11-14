import { MobileNav } from '@/components/layout/mobile-nav'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { useActiveSection } from '@/hooks/use-active-section'
import { useScrolled } from '@/hooks/use-scrolled'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types'

interface NavbarProps {
  siteName: string
  items: NavItem[]
}

/** Floating pill nav. Highlights the section in view and firms up once you scroll. */
export function Navbar({ siteName, items }: NavbarProps) {
  const active = useActiveSection(items.map((i) => i.id))
  const scrolled = useScrolled()

  return (
    <div className="sticky top-4 z-40 mt-4">
      <Container>
        <header
          className={cn(
            'flex items-center justify-between gap-3 rounded-full border border-border py-2 pr-2 pl-5 backdrop-blur-md transition-[background-color,box-shadow] duration-300',
            scrolled ? 'bg-white/95 shadow-[0_8px_24px_rgba(27,29,36,0.07)]' : 'bg-white/80',
          )}
        >
          <a href="#top" className="font-display text-lg font-bold">
            {siteName}
          </a>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex gap-1 text-[15px] font-medium">
              {items.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'inline-flex h-10 items-center rounded-full px-3.5 transition-colors',
                        isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild>
              <a href="#contact">Get in touch</a>
            </Button>
            <MobileNav items={items} siteName={siteName} />
          </div>
        </header>
      </Container>
    </div>
  )
}
