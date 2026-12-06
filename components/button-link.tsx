import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  download?: boolean
  className?: string
}

const baseClassName =
  'inline-flex h-12 items-center justify-center rounded-sm px-6 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-colors'

const variantClassNames = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline: 'border border-border text-foreground hover:border-primary hover:text-primary',
} as const

export function ButtonLink({ href, children, variant = 'primary', download, className }: ButtonLinkProps) {
  const classes = cn(baseClassName, variantClassNames[variant], className)
  const isExternal = /^https?:\/\//.test(href)

  if (download || isExternal) {
    return (
      <a
        href={href}
        className={classes}
        download={download ? true : undefined}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
