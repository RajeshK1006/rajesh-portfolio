/**
 * Shared shapes for everything in /src/data.
 * If you add a field here, TypeScript will point to every data file that needs it.
 */

export type SocialIconName = 'linkedin' | 'github' | 'medium' | 'mail'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIconName
}

export interface SiteConfig {
  name: string
  firstName: string
  role: string
  company: string
  city: string
  /** IANA time zone used for the live clock, e.g. "Asia/Kolkata" */
  timeZone: string
  timeZoneLabel: string
  email: string
  /** Path inside /public, e.g. "/resume.pdf" */
  resumeUrl: string
  /** Path inside /public, e.g. "/profile.jpg". Leave empty to show initials. */
  photoUrl: string
  socials: SocialLink[]
}

export interface NavItem {
  /** Must match the id of a section on the page */
  id: string
  label: string
}

export interface SectionMeta {
  id: string
  title: string
  description?: string
}

export interface GlanceItem {
  label: string
  value: string
  /** Shows the live local time after the value */
  withClock?: boolean
}

export interface HeroContent {
  availability: string
  headline: string
  intro: string
  primaryCta: string
  resumeCta: string
  glance: GlanceItem[]
}

export interface StackContent {
  label: string
  items: string[]
}

export type ProjectTint = 'indigo' | 'mint' | 'peach' | 'sky'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  status: string
  description: string
  tags: string[]
  /** Steps shown in the small diagram at the top of the card */
  flow: string[]
  link: ProjectLink
  tint: ProjectTint
}

export interface Job {
  id: string
  role: string
  company: string
  period: string
  description: string
  /** Shows the green "Now" badge */
  current?: boolean
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface Education {
  degree: string
  school: string
  details: string
}

export interface Certification {
  name: string
  href?: string
}

export interface Writing {
  summary: string
  linkLabel: string
  href: string
}

export interface ContactContent {
  heading: string
  text: string
}
