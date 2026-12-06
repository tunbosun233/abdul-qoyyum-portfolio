export type Project = {
  slug: string
  name: string
  category: string
  summary: string
  role?: string
  contribution?: string
  /** Omit until the live link is supplied. */
  liveUrl?: string
  /** Omit until the repository link is supplied. */
  githubUrl?: string
  /** Only list technologies that have been confirmed for the project. */
  technologies?: string[]
  /** Screenshot of the live site in public/images/projects. Omit to show a placeholder. */
  screenshot?: string
}

export const projects: Project[] = [
  {
    slug: 'roxyez-academy',
    name: 'RoxyEZ Academy',
    category: 'E-commerce website',
    summary: 'Online apparel store for faith-driven entrepreneurs, with a full product catalogue.',
    liveUrl: 'https://roxyezacademy.com/',
    technologies: [],
    screenshot: '/images/projects/roxyez-academy.png',
  },
  {
    slug: 'phoenix-gates-global',
    name: 'Phoenix Gates Global',
    category: 'Agency website',
    summary: 'Agency website with course pages, a summit waitlist and free assessments.',
    liveUrl: 'https://phoenixgatesglobal.com/',
    technologies: [],
    screenshot: '/images/projects/phoenix-gates-global.png',
  },
  {
    slug: 'roxanna-ezenekwe',
    name: 'Roxanna Ezenekwe',
    category: 'Author and educator website',
    summary: 'Personal website for a mathematics educator and author, featuring her books and articles.',
    liveUrl: 'https://www.roxannaezenekwe600.com/',
    technologies: [],
    screenshot: '/images/projects/roxanna-ezenekwe.png',
  },
  {
    slug: 'amanda-dunu-joseph',
    name: 'Amanda Dunu-Joseph',
    category: 'Executive support website',
    summary: 'Portfolio for an executive support professional, covering services and case studies.',
    liveUrl: 'https://amanda-dunujoseph.netlify.app/',
    technologies: [],
    screenshot: '/images/projects/amanda-dunujoseph.png',
  },
  {
    slug: 'abigail-ede',
    name: 'Abigail Ede',
    category: 'Virtual assistant portfolio',
    summary: 'Portfolio for a virtual executive assistant, covering services, tools and testimonials.',
    liveUrl: 'https://abigailade.netlify.app/',
    technologies: [],
    screenshot: '/images/projects/abigail-ede.png',
  },
  {
    slug: 'abdul-basit-portfolio',
    name: 'Abdul Basit Portfolio',
    category: 'Portfolio website',
    summary: 'Portfolio for an STR manager and guest experience specialist.',
    liveUrl: 'https://abdulbasit-portfolio-wrbr.vercel.app/',
    technologies: [],
    screenshot: '/images/projects/abdul-basit-portfolio.png',
  },
  {
    slug: 'premium-skincare-website',
    name: 'Premium Skincare Website',
    category: 'E-commerce website',
    summary: 'Product showcase for a luxury skincare brand, with featured products and ingredients.',
    liveUrl: 'https://skincare-website-eight.vercel.app/',
    technologies: [],
    screenshot: '/images/projects/premium-skincare-website.png',
  },
  {
    slug: 'edifier-publishing',
    name: 'Edifier Publishing',
    category: 'Publishing website',
    summary: 'Publishing website presenting services, books and company information online.',
    liveUrl: 'https://edifierpublishing.com/',
    technologies: [],
    screenshot: '/images/projects/edifier-publishing.png',
  },
]
