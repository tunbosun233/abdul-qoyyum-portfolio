import type { Metadata } from 'next'

import { AboutStory } from '@/components/about/about-story'
import { site, siteUrl } from '@/data/site'

const aboutDescription =
  'The story behind Abdul Qoyyum, a full-stack developer building websites and web apps that help businesses grow.'

export const metadata: Metadata = {
  title: 'About',
  description: aboutDescription,
  ...(siteUrl ? { alternates: { canonical: '/about' } } : {}),
  openGraph: {
    title: `About | ${site.name}`,
    description: aboutDescription,
    siteName: site.name,
    type: 'website',
    ...(siteUrl
      ? { url: `${siteUrl}/about`, images: [{ url: '/p.png', alt: `Portrait of ${site.name}` }] }
      : {}),
  },
}

export default function AboutPage() {
  return <AboutStory />
}
