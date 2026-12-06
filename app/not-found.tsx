import type { Metadata } from 'next'

import { ButtonLink } from '@/components/button-link'

export const metadata: Metadata = {
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="pt-24 pb-28">
      <div className="page-container flex flex-col items-start gap-6">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">404</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-balance">
          This page could not be found.
        </h1>
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </div>
  )
}
