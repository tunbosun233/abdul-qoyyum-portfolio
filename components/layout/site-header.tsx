'use client'

import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { ButtonLink } from '@/components/button-link'
import { navigation, site } from '@/data/site'

const navLinkClassName =
  'text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-primary'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="page-container flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="font-display text-base font-semibold tracking-tight focus-visible:outline-primary"
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navLinkClassName}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <ButtonLink href={site.resumeUrl} download variant="outline" className="h-10 px-5">
              Resume
            </ButtonLink>
          </div>
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className="inline-flex size-11 items-center justify-center rounded-sm border border-border transition-colors hover:border-primary hover:text-primary focus-visible:outline-primary md:hidden"
          >
            <span aria-hidden="true" className="relative block size-5">
              <span
                className={`absolute left-0 top-1 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${isMenuOpen ? 'translate-y-[5px] rotate-45' : ''}`}
              />
              <span
                className={`absolute left-0 top-[9px] h-0.5 w-5 rounded-full bg-current transition-opacity duration-300 motion-reduce:transition-none ${isMenuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${isMenuOpen ? '-translate-y-[5px] -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.nav
            key="mobile-navigation"
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="border-t border-border bg-background md:hidden"
          >
            <ul className="page-container flex flex-col py-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-12 items-center border-b border-border text-lg text-foreground transition-colors hover:text-primary focus-visible:outline-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="py-5">
                <ButtonLink href={site.resumeUrl} download variant="outline" className="w-full">
                  Download Resume
                </ButtonLink>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
