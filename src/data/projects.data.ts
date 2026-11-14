import type { Project, SectionMeta } from '@/types'

export const workSection: SectionMeta = {
  id: 'work',
  title: 'Selected work',
  description: 'Side projects and client work, from database internals to a live website.',
}

/**
 * Project cards, in display order.
 * To add a project: copy one object, give it a unique id, and pick a tint:
 * 'indigo' | 'mint' | 'peach' | 'sky'.
 */
export const projects: Project[] = [
  {
    id: 'procvault',
    title: 'ProcVault',
    status: 'In progress',
    description:
      'Version history for SQL Server stored procedures. Legacy procs often get edited straight in SSMS with no record of what changed. ProcVault tracks every change, commits it to git and emails the team when production changes.',
    tags: ['C#', '.NET', 'SQL Server', 'Git'],
    flow: ['ALTER PROC', 'Detected', 'Git commit', 'Prod alert'],
    link: { label: 'View on GitHub', href: 'https://github.com/your-username/procvault' },
    tint: 'indigo',
  },
  {
    id: 'llm-gateway',
    title: 'LLM gateway',
    status: 'Building',
    description:
      "Sits between a company's apps and AI providers. It checks keys and team budgets, forwards requests and logs usage, so engineering leads can see who spends what.",
    tags: ['Next.js', 'Postgres', 'Redis', 'Vercel'],
    flow: ['Request', 'Budget check', 'Provider', 'Dashboard'],
    link: { label: 'View on GitHub', href: 'https://github.com/your-username/llm-gateway' },
    tint: 'mint',
  },
  {
    id: 'body-life-gym',
    title: 'Body Life Gym',
    status: 'Live',
    description:
      "A website for a real gym, built as a freelance client project in 2025. I took it from the owner's brief to a React build on Vercel, and the client signed it off.",
    tags: ['React', 'CSS', 'Vercel'],
    flow: ['Brief', 'React build', 'Deploy', 'Sign-off'],
    link: { label: 'Visit live site', href: 'https://body-life.vercel.app' },
    tint: 'peach',
  },
  {
    id: 'semantic-search',
    title: 'Semantic search backend',
    status: 'Shipped 2024',
    description:
      'Backend for a platform that finds documents by meaning rather than keywords, built during my CuriousBees internship and deployed as Docker microservices on AWS EC2.',
    tags: ['Python', 'Docker', 'AWS EC2'],
    flow: ['Query', 'Embeddings', 'Vector search', 'Results'],
    link: { label: 'View on GitHub', href: 'https://github.com/your-username/semantic-search' },
    tint: 'sky',
  },
]
