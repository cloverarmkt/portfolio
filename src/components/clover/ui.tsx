'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useLang } from '@/lib/lang'

export const WA = '542364640332'
export const INSTAGRAM = 'https://www.instagram.com/cloverardesign/'

export function IconoInstagram({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export const wa = (texto: string) => `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`

export type Foto = { src: string; w: number; h: number; alt: string; pie: string }

export const Icono = {
  megafono: <path d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46" />,
  web: <path d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />,
  sistema: <path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />,
  estrella: <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />,
  pincel: <path d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />,
  escudo: <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />,
}

export function Svg({ children, size = 24 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  )
}

export function BotonPrincipal({ href, children, externo }: { href: string; children: React.ReactNode; externo?: boolean }) {
  return (
    <a
      href={href}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex w-full items-center justify-center rounded-lg px-6 py-3.5 sm:w-auto text-[15px] font-semibold text-black transition-colors duration-150 hover:bg-[var(--accent-hover)]"
      style={{ background: 'var(--accent)' }}
    >
      {children}
    </a>
  )
}

export function Galeria({ fotos }: { fotos: Foto[] }) {
  const en = useLang() === 'en'
  const pista = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const ir = (n: number) => {
    const el = pista.current
    if (!el) return
    const k = (n + fotos.length) % fotos.length
    el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' })
    setI(k)
  }
  return (
    <figure>
      <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
        <div
          ref={pista}
          onScroll={(e) => {
            const el = e.currentTarget
            setI(Math.round(el.scrollLeft / el.clientWidth))
          }}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {fotos.map((f) => (
            <div key={f.src} className="relative aspect-[16/10] w-full shrink-0 snap-center">
              <Image src={f.src} alt={f.alt} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" />
            </div>
          ))}
        </div>
        {fotos.length > 1 && (
          <>
            <button type="button" onClick={() => ir(i - 1)} aria-label={en ? 'Previous image' : 'Imagen anterior'} className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black">
              <Svg size={18}><path d="M15.75 19.5L8.25 12l7.5-7.5" /></Svg>
            </button>
            <button type="button" onClick={() => ir(i + 1)} aria-label={en ? 'Next image' : 'Imagen siguiente'} className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black">
              <Svg size={18}><path d="M8.25 4.5l7.5 7.5-7.5 7.5" /></Svg>
            </button>
          </>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <figcaption className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{fotos[i]?.pie}</figcaption>
        {fotos.length > 1 && (
          <div className="flex shrink-0 gap-1.5 pt-1.5">
            {fotos.map((f, k) => (
              <button
                key={f.src}
                type="button"
                onClick={() => ir(k)}
                aria-label={`${en ? 'View image' : 'Ver imagen'} ${k + 1}`}
                className="h-2 rounded-full transition-all"
                style={{ width: k === i ? 20 : 8, background: k === i ? 'var(--accent)' : 'var(--border)' }}
              />
            ))}
          </div>
        )}
      </div>
    </figure>
  )
}


/** Fondo sutil para encabezados: brillo verde + trama de puntos */
export function FondoHero({ lado = 'derecha' }: { lado?: 'derecha' | 'centro' }) {
  const pos = lado === 'centro' ? '50% 0%' : '82% 40%'
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse 55% 75% at ${pos}, rgba(92,173,68,0.16), transparent 70%)` }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: lado === 'centro' ? 'radial-gradient(ellipse 60% 80% at 50% 0%, #000, transparent)' : 'linear-gradient(90deg, transparent 35%, #000 80%)',
          WebkitMaskImage: lado === 'centro' ? 'radial-gradient(ellipse 60% 80% at 50% 0%, #000, transparent)' : 'linear-gradient(90deg, transparent 35%, #000 80%)',
        }}
      />
    </>
  )
}

/** Cierre de página: tarjeta contenida con brillo verde */
export function CierreTarjeta({ titulo, texto, children }: { titulo: string; texto: string; children: React.ReactNode }) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div
        className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border px-6 py-14 text-center sm:px-12 sm:py-20"
        style={{ borderColor: 'var(--border)', background: 'radial-gradient(ellipse 70% 90% at 50% 0%, rgba(92,173,68,0.20), transparent 70%), var(--surface)' }}
      >
        <h2 className="text-3xl font-extrabold sm:text-5xl">{titulo}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg" style={{ color: 'var(--text-secondary)' }}>{texto}</p>
        <div className="mx-auto mt-8 grid max-w-sm grid-cols-1 gap-3 sm:flex sm:max-w-none sm:justify-center">{children}</div>
      </div>
    </section>
  )
}

/** Botón secundario con borde */
export const botonBorde =
  'inline-flex w-full items-center justify-center rounded-lg border px-6 py-3.5 text-[15px] font-semibold transition-colors hover:bg-[var(--surface-hover)] sm:w-auto'

/** Se dispara una vez cuando el elemento entra en pantalla */
export function useVisible<T extends Element>(umbral = 0.35) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect() }
    }, { threshold: umbral })
    io.observe(el)
    return () => io.disconnect()
  }, [umbral])
  return [ref, visible] as const
}

/** Número que corre desde 0 hasta su valor cuando aparece. Acepta "80 mil", "14,5%", "+892%", "80.8K" */
export function Contador({ valor, className, style }: { valor: string; className?: string; style?: React.CSSProperties }) {
  const m = valor.match(/^(\D*)(\d+)(?:([.,])(\d+))?(.*)$/)
  const [ref, visible] = useVisible<HTMLSpanElement>(0.5)
  const [txt, setTxt] = useState(valor)
  const listo = useRef(false)
  useEffect(() => {
    if (!m || listo.current) return
    const [, pre, ent, sep, dec = '', suf] = m
    const fin = parseFloat(`${ent}.${dec || 0}`)
    const fmt = (n: number) => pre + (sep ? n.toFixed(dec.length).replace('.', sep) : String(Math.round(n))) + suf
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!visible) { setTxt(fmt(0)); return }
    listo.current = true
    const t0 = performance.now(), dur = 1800
    let raf = 0
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / dur)
      setTxt(fmt(fin * (1 - Math.pow(1 - k, 4))))
      if (k < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, valor])
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums', ...style }} aria-label={valor}>
      <span aria-hidden="true">{txt}</span>
    </span>
  )
}

const SEG = {
  es: { titulo: 'Estado de tus cuentas', sub: 'Revisión completa · hoy', ok: 'Protegida', rec: 'Recuperada', dos: 'Verificación en dos pasos', dosOk: 'Activa en todas', acc: 'Accesos del equipo', accOk: '3 personas, permisos ordenados', alerta: 'Intento de acceso bloqueado', alertaSub: 'Desde un dispositivo desconocido' },
  en: { titulo: 'Your accounts', sub: 'Full review · today', ok: 'Protected', rec: 'Recovered', dos: 'Two-factor authentication', dosOk: 'On for every account', acc: 'Team access', accOk: '3 people, clean permissions', alerta: 'Login attempt blocked', alertaSub: 'From an unknown device' },
}

/** Panel ilustrativo de seguridad: cuentas protegidas, 2FA, alerta bloqueada */
export function PanelSeguridad() {
  const t = SEG[useLang()]
  const cuentas: [string, string, string][] = [
    ['Instagram', 'linear-gradient(45deg, #F58529, #DD2A7B 50%, #8134AF)', t.rec],
    ['Facebook', '#1877F2', t.ok],
    ['WhatsApp Business', '#25D366', t.ok],
    ['Meta Ads', '#0866FF', t.ok],
    ['Gmail', '#EA4335', t.ok],
  ]
  return (
    <div aria-hidden="true" className="relative">
      <div className="pointer-events-none absolute -inset-10" style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(92,173,68,0.28), transparent 70%)' }} />
      <div className="relative rounded-2xl border p-5 shadow-2xl shadow-black/60 sm:p-6" style={{ borderColor: 'var(--border)', background: 'linear-gradient(180deg, #232325, #1b1b1d)' }}>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(92,173,68,0.15)', color: 'var(--accent)' }}>
            <Svg size={26}>{Icono.escudo}</Svg>
          </span>
          <div>
            <p className="font-semibold">{t.titulo}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.sub}</p>
          </div>
          <span className="ml-auto text-2xl font-extrabold" style={{ color: 'var(--accent)', fontFamily: 'var(--font-titulos)' }}>100%</span>
        </div>
        <ul className="mt-5 space-y-2">
          {cuentas.map(([n, bg, est]) => (
            <li key={n} className="flex items-center gap-3 rounded-lg px-3 py-2.5" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <span className="h-7 w-7 shrink-0 rounded-lg" style={{ background: bg }} />
              <span className="text-sm font-medium">{n}</span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: 'rgba(92,173,68,0.14)', color: 'var(--accent)' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4.5 12.75l6 6 9-13.5" /></svg>
                {est}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[[t.dos, t.dosOk], [t.acc, t.accOk]].map(([a, b]) => (
            <div key={a} className="rounded-lg border p-3" style={{ borderColor: 'var(--border)' }}>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{a}</p>
              <p className="mt-1 text-sm font-semibold">{b}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative -mt-6 ml-auto mr-0 w-[85%] sm:w-[78%] rounded-xl border p-3.5 shadow-2xl shadow-black/60 sm:mr-[-1.5rem]" style={{ borderColor: 'rgba(92,173,68,0.45)', background: '#1f2a1c' }}>
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ background: 'var(--accent)', color: '#000' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
          </span>
          <div>
            <p className="text-sm font-semibold">{t.alerta}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t.alertaSub}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
