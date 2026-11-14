import type { NavItem } from '@/types'

/**
 * Links in the top navigation, in order.
 * Each id must match a section id (see the other *.data.ts files).
 * The "Get in touch" button always points to #contact.
 */
export const navItems: NavItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
]
