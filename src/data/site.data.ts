import type { SiteConfig } from '@/types'

/**
 * Your personal details. These are used across the whole site
 * (nav, hero card, contact section, footer).
 *
 * TODO before deploying:
 *  - email: your real email address
 *  - socials: your GitHub and Medium URLs
 *  - add /public/resume.pdf and (optionally) /public/profile.jpg
 */
export const site: SiteConfig = {
  name: 'Rajesh K',
  firstName: 'Rajesh',
  role: 'Software Engineer',
  company: 'TVS Next',
  city: 'Chennai',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  email: 'rajesh.kofficialmail@gmail.com',
  resumeUrl: '/Resume.pdf',
  photoUrl: '/profile.png',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rajesh-k-sde', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/RajeshK1006', icon: 'github' },
    { label: 'Medium', href: 'https://medium.com/@your-username', icon: 'medium' },
  ],
}
