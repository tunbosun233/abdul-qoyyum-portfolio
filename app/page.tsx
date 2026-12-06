import type { Metadata } from 'next'

import { About } from '@/components/sections/about'
import { BusinessValue } from '@/components/sections/business-value'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { Testimonials } from '@/components/sections/testimonials'
import { siteUrl } from '@/data/site'

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: '/' } } : {}),
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <BusinessValue />
      <Testimonials />
      <Contact />
    </>
  )
}
