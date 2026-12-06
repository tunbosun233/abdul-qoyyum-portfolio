import { ButtonLink } from '@/components/button-link'
import { Reveal } from '@/components/motion/reveal'
import { aboutStory } from '@/data/content'

export function AboutStory() {
  return (
    <section aria-labelledby="about-page-heading" className="page-container pt-12 pb-20 sm:pt-16 md:pt-24 md:pb-28">
      <Reveal className="flex max-w-3xl flex-col gap-10">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">About Me</p>
          <h1
            id="about-page-heading"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl"
          >
            {aboutStory.title}
          </h1>
        </div>

        <div className="flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground">
          {aboutStory.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink href="/#projects" className="w-full sm:w-auto">
            View My Projects
          </ButtonLink>
          <ButtonLink href="/#contact" variant="outline" className="w-full sm:w-auto">
            Get in Touch
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
