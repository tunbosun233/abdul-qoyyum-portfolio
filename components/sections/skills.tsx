import { Reveal } from '@/components/motion/reveal'
import { SectionHeader } from '@/components/section-header'
import { TechMarquee } from '@/components/skills/tech-marquee'
import { capabilities } from '@/data/content'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-space border-t border-border">
      <div className="page-container flex flex-col gap-12 md:gap-14">
        <SectionHeader headingId="skills-heading" eyebrow="Skills" title="Technical Skills" />

        <Reveal>
          <TechMarquee />
        </Reveal>

        <Reveal delay={0.1}>
          <ul aria-label="Other capabilities" className="flex flex-wrap justify-center gap-3 md:justify-start">
            {capabilities.map((capability) => (
              <li key={capability} className="rounded-sm border border-border px-4 py-2 text-sm text-muted-foreground">
                {capability}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
