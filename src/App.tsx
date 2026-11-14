import { Container } from '@/components/layout/container'
import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { SkipLink } from '@/components/layout/skip-link'
import {
  certifications,
  contact,
  contactSection,
  education,
  experienceSection,
  footer,
  hero,
  jobs,
  navItems,
  projects,
  site,
  skillGroups,
  skillsSection,
  stack,
  workSection,
  writing,
} from '@/data'
import { Contact, Experience, Hero, Skills, StackStrip, Work } from '@/sections'

/**
 * The page, top to bottom. To reorder sections, move them here.
 * To add a section: create its data file in /src/data, a component in /src/sections,
 * wrap it in <Section>, then place it below.
 */
export default function App() {
  return (
    <>
      <SkipLink />
      <Navbar siteName={site.name} items={navItems} />

      <main id="main">
        <Container>
          <Hero content={hero} site={site} />
          <StackStrip content={stack} />
          <Work meta={workSection} projects={projects} />
          <Experience meta={experienceSection} jobs={jobs} />
          <Skills
            meta={skillsSection}
            groups={skillGroups}
            education={education}
            certifications={certifications}
            writing={writing}
          />
          <Contact meta={contactSection} content={contact} site={site} />
        </Container>
      </main>

      <Footer siteName={site.name} city={site.city} note={footer.note} backToTop={footer.backToTop} />
    </>
  )
}
