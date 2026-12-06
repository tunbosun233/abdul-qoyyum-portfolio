export type SocialNetwork = 'youtube' | 'linkedin' | 'x' | 'facebook' | 'instagram'

export type SocialLink = {
  network: SocialNetwork
  label: string
  /** Add a verified public profile URL to display this link. */
  href?: string
}

export const socialLinks: SocialLink[] = [
  { network: 'youtube', label: 'YouTube' },
  { network: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-qoyyum-761599266/' },
  { network: 'x', label: 'X', href: 'https://x.com/abdultechguy0' },
  { network: 'facebook', label: 'Facebook' },
  { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/abdultechguy/' },
]
