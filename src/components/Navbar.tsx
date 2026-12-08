'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { CloverLogo } from './Icons'
import { useLang, localHref, switchHref, type Lang } from '@/lib/lang'
import { INSTAGRAM, IconoInstagram } from '@/components/clover/ui'

const LINKS = {
  es: [
    { href: '/', label: 'Inicio' },
    { href: '/sobre-mi', label: 'Nosotros' },
    { href: '/servicios', label: 'Servicios' },
    { href: '/planes', label: 'Planes' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/contacto', label: 'Contacto' },
  ],
  en: [
    { href: '/', label: 'Home' },
    { href: '/sobre-mi', label: 'About' },
    { href: '/servicios', label: 'Services' },
    { href: '/planes', label: 'Pricing' },
    { href: '/portfolio', label: 'Work' },
    { href: '/contacto', label: 'Contact' },
  ],
}

function Idioma({ lang, pathname }: { lang: Lang; pathname: string }) {
  const elegir = (to: Lang) => {
    document.cookie = `lang=${to}; path=/; max-age=31536000; samesite=lax`
  }
  return (
    <div className="flex items-center rounded-lg border text-xs font-semibold" style={{ borderColor: 'var(--border)' }}>
      {(['es', 'en'] as Lang[]).map((l) => (
        <Link
          key={l}
          href={switchHref(pathname, l)}
          onClick={() => elegir(l)}
          aria-current={l === lang ? 'true' : undefined}
          className="px-2.5 py-1.5 uppercase transition-colors"
          style={{ color: l === lang ? 'var(--accent)' : 'var(--text-muted)' }}
        >
          {l}
        </Link>
      ))}
    </div>
  )
}

export default function Navbar() {
  const pathname = usePathname() || '/'
  const lang = useLang()
  const links = LINKS[lang].map((l) => ({ ...l, href: localHref(lang, l.href) }))
  const cta = lang === 'en' ? 'Start a project' : 'Empezar proyecto'
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b" style={{ background: 'rgba(9,9,11,0.85)', backdropFilter: 'blur(16px)', borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href={localHref(lang, '/')} className="flex items-center gap-2">
          <CloverLogo size={28} className="text-[var(--accent)]" />
          <span className="text-lg font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Clover
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm transition-colors duration-200"
              style={{ color: pathname === link.href ? 'var(--accent)' : 'var(--text-secondary)' }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:text-[var(--accent)]" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
          <IconoInstagram size={17} />
        </a>
        <Idioma lang={lang} pathname={pathname} />
        <Link
          href={localHref(lang, '/contacto')}
          className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 glow-accent"
          style={{ background: 'var(--accent)', color: '#000' }}
        >
          {cta}
        </Link>
        </div>

        <div className="md:hidden flex items-center gap-2">
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:text-[var(--accent)]" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
          <IconoInstagram size={17} />
        </a>
        <Idioma lang={lang} pathname={pathname} />
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          style={{ color: 'var(--text-secondary)' }}
          aria-label="Menu"
        >
          {open ? (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-4 sm:px-6 pb-6 flex flex-col gap-4" style={{ borderTop: '1px solid var(--border)' }}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm py-2 transition-colors"
              style={{ color: pathname === link.href ? 'var(--accent)' : 'var(--text-secondary)' }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={localHref(lang, '/contacto')}
            className="inline-flex justify-center items-center px-4 py-2 rounded-lg text-sm font-medium"
            style={{ background: 'var(--accent)', color: '#000' }}
            onClick={() => setOpen(false)}
          >
            {cta}
          </Link>
        </div>
      )}
    </nav>
  )
}
