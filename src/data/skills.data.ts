import type { Certification, Education, SectionMeta, SkillGroup, Writing } from '@/types'

export const skillsSection: SectionMeta = {
  id: 'skills',
  title: 'Skills and background',
}

// export const skillGroups: SkillGroup[] = [
//   {
//     title: 'Backend',
//     items: ['C#', 'ASP.NET Core Web API (.NET 6, 7)', 'LINQ', 'Windows Services', 'xUnit', 'Moq'],
//   },
//   {
//     title: 'Database',
//     items: ['SQL Server', 'T-SQL', 'Stored procedures', 'Query tuning', 'Execution plans'],
//   },
//   {
//     title: 'Frontend',
//     items: ['React', 'Angular', 'WinForms', 'DevExpress', 'HTML', 'CSS'],
//   },
//   {
//     title: 'Cloud and tools',
//     items: ['IIS', 'Docker', 'AWS EC2', 'Git', 'Vercel', 'Python for data work'],
//   },
// ]
export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
    items: ['C#', 'ASP.NET Core Web API (.NET 6 to 8)', 'LINQ', 'Windows Services', 'Next.js API routes'],
  },
  {
    title: 'Database',
    items: ['SQL Server', 'T-SQL', 'Stored procedures', 'Query tuning', 'Execution plans', 'Postgres', 'Drizzle ORM'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Angular', 'WinForms', 'DevExpress'],
  },
  {
    title: 'AI engineering',
    items: ['Claude Code', 'GitHub Copilot', 'OpenCode', 'LLM API integration', 'RAG', 'LangChain', 'Qdrant'],
  },
  {
    title: 'Testing',
    items: ['xUnit', 'Moq', 'Playwright'],
  },
  {
    title: 'Cloud and tools',
    items: ['IIS', 'Docker', 'AWS EC2', 'Git', 'Vercel', 'Clerk', 'Python for data work'],
  },
]

export const education: Education[] = [
  {
    degree: 'MSc Applied Data Science',
    school: 'SRM IST',
    details: '2023 to 2025, distinction, CGPA 9.21',
  },
  {
    degree: 'BSc Mathematics',
    school: 'Gurunanak College',
    details: '2020 to 2023, distinction, CGPA 8.67',
  },
]

export const certifications: Certification[] = [
  { name: 'AWS Cloud Foundations' },
  { name: 'AWS Machine Learning Foundations' },
]

export const writing: Writing = {
  summary: 'Eight technical articles published on Medium.',
  linkLabel: 'Read on Medium',
  href: 'https://medium.com/@sanjaykumar.kedu',
}
