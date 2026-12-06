import type { IconType } from 'react-icons'
import { LuDatabase } from 'react-icons/lu'
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiWoocommerce,
  SiWordpress,
} from 'react-icons/si'

type Technology = { name: string; icon: IconType }

const technologies: Technology[] = [
  { name: 'HTML', icon: SiHtml5 },
  { name: 'CSS', icon: SiCss },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Bootstrap', icon: SiBootstrap },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Express.js', icon: SiExpress },
  { name: 'SQL', icon: LuDatabase },
  { name: 'WordPress', icon: SiWordpress },
  { name: 'WooCommerce', icon: SiWoocommerce },
]

function TechnologyTiles() {
  return (
    <>
      {technologies.map(({ name, icon: Icon }) => (
        <li
          key={name}
          title={name}
          className="flex size-16 shrink-0 items-center justify-center rounded-sm border border-border bg-surface md:size-20"
        >
          <Icon aria-hidden="true" className="size-8 text-foreground md:size-9" />
          <span className="sr-only">{name}</span>
        </li>
      ))}
    </>
  )
}

// The second copy makes the -50% keyframe loop seamless. It is hidden from assistive technology
// and removed under reduced motion, where the first copy becomes a scrollable row instead.
export function TechMarquee() {
  return (
    <div
      role="region"
      aria-label="Technologies I work with"
      tabIndex={0}
      className="group marquee-fade overflow-hidden rounded-sm motion-reduce:overflow-x-auto"
    >
      <div className="flex w-max animate-marquee-left group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        <ul className="flex shrink-0 gap-4 pr-4">
          <TechnologyTiles />
        </ul>
        <ul aria-hidden="true" className="flex shrink-0 gap-4 pr-4 motion-reduce:hidden">
          <TechnologyTiles />
        </ul>
      </div>
    </div>
  )
}
