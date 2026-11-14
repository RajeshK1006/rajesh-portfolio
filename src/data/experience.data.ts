import type { Job, SectionMeta } from '@/types'

export const experienceSection: SectionMeta = {
  id: 'experience',
  title: 'Experience',
}

/** Newest first. Set current: true on the role you're in now. */
export const jobs: Job[] = [
  {
    id: 'tvs-next-se',
    role: 'Software Engineer',
    company: 'TVS Next',
    period: 'Apr 2026 to now',
    current: true,
    description:
      'One of two engineers running ERPs for two manufacturing clients: WinForms and DevExpress screens, Web APIs, SQL Server tuning, IIS deployments to UAT and production, production support and client demos.',
  },
  {
    id: 'tvs-next-trainee',
    role: 'Software Analyst Trainee',
    company: 'TVS Next',
    period: 'Sep 2025 to Mar 2026',
    description:
      'Trained in full-stack .NET MVC, Angular and IIS, then built features for the internal HRMS: .NET microservices behind an API gateway, Angular and SQL Server.',
  },
  {
    id: 'curiousbees',
    role: 'Backend Developer Intern',
    company: 'CuriousBees, SRM IST',
    period: 'Mar to Aug 2024',
    description:
      'Built the backend for a semantic search platform and deployed it as Docker microservices on AWS EC2.',
  },
  // {
  //   id: 'cognifyz',
  //   role: 'Data Analyst Intern',
  //   company: 'Cognifyz Technologies',
  //   period: '2024',
  //   // TODO: replace with one line on what you analysed and the tools you used
  //   description: '[One line on what you analysed and the tools you used]',
  // },
]
