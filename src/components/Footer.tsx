'use client'

import Link from 'next/link'
import { CloverLogo } from './Icons'
import { useLang, localHref } from '@/lib/lang'
import { INSTAGRAM } from '@/components/clover/ui'

const T = {
  es: { bajada: 'Agencia de marketing, diseño y tecnología para negocios de todo el mundo.', nav: 'Navegación', contacto: 'Contacto', links: [['/sobre-mi', 'Nosotros'], ['/servicios', 'Servicios'], ['/planes', 'Planes'], ['/portfolio', 'Portfolio'], ['/contacto', 'Contacto']], derechos: 'Todos los derechos reservados.' },
  en: { bajada: 'Marketing, design and technology agency for businesses worldwide.', nav: 'Navigation', contacto: 'Contact', links: [['/sobre-mi', 'About'], ['/servicios', 'Services'], ['/planes', 'Pricing'], ['/portfolio', 'Work'], ['/contacto', 'Contact']], derechos: 'All rights reserved.' },
}

export default function Footer() {
  const lang = useLang()
  const t = T[lang]
  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <CloverLogo size={28} className="text-[var(--accent)]" />
              <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Clover</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-secondary)' }}>
              {t.bajada}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t.nav}</h4>
            <div className="flex flex-col gap-3">
              {t.links.map(([h, l]) => (
                <Link key={h} href={localHref(lang, h)} className="text-sm transition-colors hover:text-white" style={{ color: 'var(--text-secondary)' }}>{l}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t.contacto}</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:clovermarketingdesign@gmail.com" className="text-sm transition-colors hover:text-white" style={{ color: 'var(--text-secondary)' }}>Email</a>
              <a href="https://wa.me/542364640332" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-white" style={{ color: 'var(--text-secondary)' }}>WhatsApp</a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-white" style={{ color: 'var(--text-secondary)' }}>Instagram</a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-4" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} Clover. {t.derechos}
          </p>
        </div>
      </div>
    </footer>
  )
}
