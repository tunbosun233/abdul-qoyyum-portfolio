import { SocialLinks } from '@/components/social-links'
import { site } from '@/data/site'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="page-container flex flex-col items-center gap-8 py-12 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <p className="font-display font-semibold">{site.name}</p>
          <p className="text-sm text-muted-foreground">Also known as {site.alternateName}</p>
          <a
            href={`mailto:${site.email}`}
            className="w-fit text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-primary"
          >
            {site.email}
          </a>
        </div>
        <SocialLinks />
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} {site.name}
        </p>
      </div>
    </footer>
  )
}
