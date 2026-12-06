import Image from 'next/image'
import { existsSync } from 'node:fs'
import path from 'node:path'

import { Reveal } from '@/components/motion/reveal'
import { SectionHeader } from '@/components/section-header'
import { TestimonialDialog } from '@/components/testimonials/testimonial-dialog'
import { testimonials, type Testimonial } from '@/data/testimonials'

function hasPublicFile(publicPath: string) {
  return existsSync(path.join(process.cwd(), 'public', publicPath))
}

function Avatar({ testimonial }: { testimonial: Testimonial }) {
  if (hasPublicFile(testimonial.photo)) {
    return (
      <Image
        src={testimonial.photo}
        alt={`Photo of ${testimonial.name}`}
        width={56}
        height={56}
        className="size-14 shrink-0 rounded-full object-cover"
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className="flex size-14 shrink-0 items-center justify-center rounded-full border border-border bg-background font-display text-sm font-semibold text-primary"
    >
      {testimonial.initials}
    </span>
  )
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="flex h-full flex-col gap-6 rounded-sm border border-border bg-surface p-6 md:p-8">
      <figure className="flex flex-1 flex-col gap-6">
        <blockquote className="text-base leading-relaxed text-foreground md:text-lg">
          <p>{`“${testimonial.excerpt}”`}</p>
        </blockquote>
        <figcaption className="mt-auto flex items-center gap-4">
          <Avatar testimonial={testimonial} />
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-semibold">{testimonial.name}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">{testimonial.role}</span>
          </div>
        </figcaption>
      </figure>
      <TestimonialDialog testimonial={testimonial} />
    </article>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section-space border-t border-border">
      <div className="page-container flex flex-col gap-12 md:gap-14">
        <SectionHeader
          headingId="testimonials-heading"
          eyebrow="Testimonials"
          title="What clients and collaborators say"
        />
        <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <li key={testimonial.id}>
              <Reveal delay={(index % 2) * 0.1} className="h-full">
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
