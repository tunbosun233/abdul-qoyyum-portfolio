import { Reveal } from '@/components/motion/reveal'
import { SectionHeader } from '@/components/section-header'
import { ProjectCard } from '@/components/sections/project-card'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-space border-t border-border">
      <div className="page-container flex flex-col gap-12 md:gap-14">
        <SectionHeader
          headingId="projects-heading"
          eyebrow="Projects"
          title="Selected Projects"
          description="A few websites and digital products I've worked on."
        />

        <ul className="mx-auto grid w-full max-w-2xl gap-14 md:max-w-none md:grid-cols-2 md:gap-x-8 md:gap-y-14 lg:gap-x-10 lg:gap-y-16">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={(index % 2) * 0.1}>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
