import type { IconType } from 'react-icons'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6'

import { socialLinks, type SocialNetwork } from '@/data/social'

const iconByNetwork: Record<SocialNetwork, IconType> = {
  youtube: FaYoutube,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  facebook: FaFacebookF,
  instagram: FaInstagram,
}

export function SocialLinks() {
  const configuredLinks = socialLinks.filter(
    (socialLink): socialLink is typeof socialLink & { href: string } => Boolean(socialLink.href?.trim()),
  )

  if (configuredLinks.length === 0) {
    return null
  }

  return (
    <ul aria-label="Social media" className="flex items-center gap-3">
      {configuredLinks.map(({ network, label, href }) => {
        const Icon = iconByNetwork[network]

        return (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-primary"
            >
              <Icon aria-hidden="true" className="size-4" />
              <span className="sr-only">{label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
