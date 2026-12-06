import { Reveal } from '@/components/motion/reveal'
import { SectionHeader } from '@/components/section-header'
import { businessValue } from '@/data/content'

export function BusinessValue() {
  return (
    <section id="perspective" aria-labelledby="perspective-heading" className="section-space border-t border-border">
      <div className="page-container grid gap-10 md:grid-cols-2 md:items-start md:gap-16">
        <Reveal className="flex flex-col gap-6">
          <SectionHeader headingId="perspective-heading" eyebrow="Perspective" title={businessValue.title} />
          <p className="text-lg leading-relaxed text-muted-foreground">{businessValue.text}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="flex flex-col">
            {businessValue.points.map((point) => (
              <li key={point} className="border-t border-border py-5 text-lg font-medium last:border-b">
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
