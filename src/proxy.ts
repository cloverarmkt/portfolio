import { NextResponse, type NextRequest } from 'next/server'

// Primera visita: si el navegador no está en español, mandamos a la versión en inglés.
// Si la persona eligió idioma con el botón ES | EN, se respeta (cookie "lang").
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === '/en' || pathname.startsWith('/en/')) return
  const elegido = req.cookies.get('lang')?.value
  if (elegido === 'es') return
  const pref = (req.headers.get('accept-language') || '').split(',')[0].trim().toLowerCase()
  const quiereIngles = elegido === 'en' || (pref !== '' && !pref.startsWith('es'))
  if (!quiereIngles) return
  const url = req.nextUrl.clone()
  url.pathname = pathname === '/' ? '/en' : '/en' + pathname
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
}
