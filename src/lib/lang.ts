'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export type Lang = 'es' | 'en'

export function langFromPath(p: string | null): Lang {
  return p === '/en' || (p ?? '').startsWith('/en/') ? 'en' : 'es'
}

export function useLang(): Lang {
  const lang = langFromPath(usePathname())
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return lang
}

/** Ruta interna en el idioma actual: '/servicios#webs' -> '/en/servicios#webs' */
export function localHref(lang: Lang, href: string) {
  if (lang === 'es' || !href.startsWith('/')) return href
  return href === '/' ? '/en' : href.startsWith('/#') ? '/en' + href.slice(1) : '/en' + href
}

/** Misma página en el otro idioma */
export function switchHref(path: string, to: Lang) {
  const base = path === '/en' ? '/' : path.startsWith('/en/') ? path.slice(3) : path
  // Planes todavía no tiene versión en inglés
  if (to === 'en' && base.startsWith('/planes')) return '/en'
  return localHref(to, base)
}
