import { ButtonLink } from '@/components/button-link'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeader } from '@/components/section-header'
import { about } from '@/data/content'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-space border-t border-border">
      <div className="page-container grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-16">
        <Reveal className="flex flex-col items-center gap-8 text-center md:items-start md:text-left">
          <SectionHeader headingId="about-heading" eyebrow="About Me" title={about.title} />
          <ButtonLink href="/about" variant="outline" className="w-full sm:w-auto">
            Read My Story
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5 text-center text-lg leading-relaxed text-muted-foreground md:text-left">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
