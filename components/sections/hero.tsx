import { ButtonLink } from '@/components/button-link'
import { ImageFrame } from '@/components/image-frame'
import { Reveal } from '@/components/motion/reveal'
import { hero } from '@/data/content'
import { site } from '@/data/site'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="pt-12 pb-16 sm:pt-16 md:pt-24 md:pb-28">
      <div className="page-container grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <Reveal className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">{site.role}</p>
          <h1
            id="hero-heading"
            className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            {hero.headline}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{hero.subline}</p>
          <div className="flex w-full flex-col gap-3 pt-2 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
            <ButtonLink href="#projects" className="w-full sm:w-auto">
              View My Projects
            </ButtonLink>
            <ButtonLink href={site.resumeUrl} download variant="outline" className="w-full sm:w-auto">
              Download Resume
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto w-full max-w-64 sm:max-w-80 lg:mx-0 lg:ml-auto lg:max-w-sm">
          <ImageFrame
            src={site.profilePhoto}
            alt={`Portrait of ${site.name}`}
            placeholderLabel="Profile photo"
            sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 256px"
            priority
            className="aspect-[4/5] w-full"
          />
        </Reveal>
      </div>
    </section>
  )
}
