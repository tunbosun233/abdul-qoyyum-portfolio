import { ImageFrame } from '@/components/image-frame'
import type { Project } from '@/data/projects'

const linkClassName =
  'inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-primary'

export function ProjectCard({ project }: { project: Project }) {
  const { name, category, summary, role, contribution, liveUrl, githubUrl, technologies, screenshot } = project
  const hasLinks = Boolean(liveUrl || githubUrl)

  return (
    <article className="flex h-full min-w-0 flex-col gap-5">
      <ImageFrame
        src={screenshot}
        alt={`Screenshot of the ${name} website`}
        placeholderLabel="Screenshot to be added"
        sizes="(min-width: 1280px) 540px, (min-width: 1024px) calc((100vw - 120px) / 2), (min-width: 768px) calc((100vw - 112px) / 2), (min-width: 672px) 672px, 100vw"
        className="aspect-[16/10]"
      />

      <div className="flex flex-1 flex-col gap-2">
        <p className="text-sm font-medium text-primary">{category}</p>
        <h3 className="font-display text-xl font-semibold tracking-tight break-words sm:text-2xl">{name}</h3>
        <p className="leading-relaxed break-words text-muted-foreground">{summary}</p>
        {role ? <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Role:</span> {role}</p> : null}
        {contribution ? (
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Contribution:</span> {contribution}
          </p>
        ) : null}
      </div>

      {technologies && technologies.length > 0 ? (
        <ul aria-label="Technologies used" className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {technologies.map((technology) => (
            <li key={technology} className="rounded-sm border border-border px-2.5 py-1">
              {technology}
            </li>
          ))}
        </ul>
      ) : null}

      {hasLinks ? (
        <div className="flex flex-wrap gap-6 text-sm">
          {liveUrl ? (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={linkClassName}>
              Visit live site<span className="sr-only"> for {name}</span>
            </a>
          ) : null}
          {githubUrl ? (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={linkClassName}>
              GitHub<span className="sr-only"> for {name}</span>
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}
