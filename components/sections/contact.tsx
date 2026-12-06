import { ContactForm } from '@/components/contact/contact-form'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeader } from '@/components/section-header'
import { site } from '@/data/site'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-space border-t border-border">
      <div className="page-container grid gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
        <Reveal className="flex flex-col items-center gap-8 text-center md:items-start md:text-left">
          <SectionHeader
            headingId="contact-heading"
            eyebrow="Contact"
            title="Let's talk."
            description="Have a role or project in mind? I'd like to hear about it."
          />

          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="text-sm text-muted-foreground">Email</span>
            <a
              href={`mailto:${site.email}`}
              className="w-fit text-lg font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-primary"
            >
              {site.email}
            </a>
          </div>

          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="text-sm text-muted-foreground">Strategy call</span>
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-lg font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-primary"
            >
              Book a website strategy call
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
