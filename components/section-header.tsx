type SectionHeaderProps = {
  eyebrow: string
  title: string
  description?: string
  headingId: string
}

export function SectionHeader({ eyebrow, title, description, headingId }: SectionHeaderProps) {
  return (
    <div className="flex max-w-2xl flex-col items-center gap-4 text-center md:items-start md:text-left">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      <h2 id={headingId} className="font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {description ? <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p> : null}
    </div>
  )
}
