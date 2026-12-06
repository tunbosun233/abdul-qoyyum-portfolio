export const site = {
  name: 'Abdul Qoyyum',
  alternateName: 'Abdul Tech Guy',
  role: 'Full-Stack Developer',
  location: 'Nigeria',
  remoteAvailability: 'Open to remote opportunities worldwide',
  description:
    'Abdul Qoyyum is a full-stack developer building websites, web applications and e-commerce stores with React, Next.js, TypeScript and Node.js.',
  email: 'ogunmubo06@gmail.com',
  // Leave empty to hide the link until the URL is supplied.
  linkedinUrl: '',
  githubUrl: '',
  // Set to a path such as '/images/profile/abdul-profile.webp' once the file is in public/images/profile.
  profilePhoto: '/p.png',
  // Place the file at public/documents/abdul-qoyyum-resume.pdf.
  resumeUrl: '/mycv.pdf',
  calendlyUrl: 'https://calendly.com/ogunmubo06/website-strategy-call',
  web3FormsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '',
}

function getSiteUrl(): string | undefined {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  if (!configuredUrl) {
    return process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : undefined
  }

  const url = new URL(configuredUrl)

  if (process.env.NODE_ENV === 'production' && url.protocol !== 'https:') {
    throw new Error('NEXT_PUBLIC_SITE_URL must use HTTPS in production.')
  }

  return url.origin
}

export const siteUrl = getSiteUrl()

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#contact', label: 'Contact' },
] as const
