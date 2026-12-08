'use client'

import { useState } from 'react'
import { wa, WA, FondoHero, INSTAGRAM, IconoInstagram } from '@/components/clover/ui'
import { useLang } from '@/lib/lang'

const EMAIL = 'clovermarketingdesign@gmail.com'

const T = {
  es: {
    et: 'Contacto', h1a: 'Empecemos a trabajar ', h1b: 'en tu proyecto.',
    bajada: 'Contanos qué necesitás y te respondemos con una propuesta clara. Escribinos por WhatsApp o completá el formulario.',
    nombre: 'Nombre', nombrePh: 'Tu nombre', negocio: 'Negocio o sitio web', negocioPh: 'Nombre, @ de Instagram o link',
    servicio: '¿Qué te interesa?', elegir: 'Elegí una opción',
    servicios: ['Publicidad en Meta', 'Web o tienda online', 'Sistema o app a medida', 'Redes y contenido', 'Marca e identidad', 'Seguridad digital', 'Otro'],
    mensaje: 'Contanos sobre tu proyecto', mensajePh: '¿Qué necesitás? ¿Qué objetivo tenés?',
    enviar: 'Enviar por WhatsApp',
    armar: (n: string, ng: string, s: string, m: string) =>
      `Hola Clover! Soy ${n}.` + (ng ? `\nNegocio: ${ng}.` : '') + (s ? `\nMe interesa: ${s}.` : '') + (m ? `\n${m}` : ''),
    directo: 'Contacto directo', waSub: 'Respuesta rápida', waMsg: 'Hola Clover! Quiero hablar sobre mi negocio.',
    horarioT: 'Zona horaria flexible', horario: 'Trabajamos en remoto y nos adaptamos a tu horario. Respondemos dentro de las 24 horas.',
    gratisT: 'Primera consulta sin costo', gratis: 'Contanos tu idea y te damos una estimación clara de tiempos y presupuesto.',
  },
  en: {
    et: 'Contact', h1a: 'Let’s get to work ', h1b: 'on your project.',
    bajada: 'Tell us what you need and we’ll reply with a clear proposal. Message us on WhatsApp or fill out the form.',
    nombre: 'Name', nombrePh: 'Your name', negocio: 'Business or website', negocioPh: 'Name, Instagram @ or link',
    servicio: 'What are you interested in?', elegir: 'Choose an option',
    servicios: ['Meta advertising', 'Website or online store', 'Custom software or app', 'Social media & content', 'Branding & identity', 'Digital security', 'Other'],
    mensaje: 'Tell us about your project', mensajePh: 'What do you need? What’s your goal?',
    enviar: 'Send via WhatsApp',
    armar: (n: string, ng: string, s: string, m: string) =>
      `Hi Clover! I'm ${n}.` + (ng ? `\nBusiness: ${ng}.` : '') + (s ? `\nInterested in: ${s}.` : '') + (m ? `\n${m}` : ''),
    directo: 'Direct contact', waSub: 'Fast reply', waMsg: 'Hi Clover! I’d like to talk about my business.',
    horarioT: 'Flexible time zones', horario: 'We work remotely and adapt to your schedule. We reply within 24 hours.',
    gratisT: 'Free first consultation', gratis: 'Tell us your idea and we’ll give you a clear estimate of timing and budget.',
  },
}

export default function Contacto() {
  const lang = useLang()
  const t = T[lang]
  const [f, setF] = useState({ nombre: '', negocio: '', servicio: '', mensaje: '' })
  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [e.target.name]: e.target.value })

  function enviar(e: React.FormEvent) {
    e.preventDefault()
    ;(window as unknown as { contador?: (t: string, d?: string) => void }).contador?.('whatsapp', `formulario${f.servicio ? ': ' + f.servicio : ''}`)
    window.open(wa(t.armar(f.nombre, f.negocio, f.servicio, f.mensaje)), '_blank', 'noopener,noreferrer')
  }

  const campo = 'w-full rounded-lg border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--accent)]'
  const estilo = { background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text-primary)' }
  const label = 'mb-2 block text-sm font-semibold'

  return (
    <div className="overflow-x-hidden">
      <section className="relative overflow-hidden">
        <FondoHero />
        <div className="relative mx-auto max-w-6xl px-4 pb-6 pt-14 sm:px-6 lg:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{t.et}</p>
          <h1 className="mt-4 max-w-4xl text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            {t.h1a}<span style={{ color: 'var(--accent)' }}>{t.h1b}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.bajada}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-5">
          <form onSubmit={enviar} className="space-y-6 rounded-2xl border p-6 sm:p-10 lg:col-span-3" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="nombre" className={label}>{t.nombre}</label>
                <input id="nombre" name="nombre" required value={f.nombre} onChange={set} placeholder={t.nombrePh} className={campo} style={estilo} />
              </div>
              <div>
                <label htmlFor="negocio" className={label}>{t.negocio}</label>
                <input id="negocio" name="negocio" value={f.negocio} onChange={set} placeholder={t.negocioPh} className={campo} style={estilo} />
              </div>
            </div>
            <div>
              <label htmlFor="servicio" className={label}>{t.servicio}</label>
              <select id="servicio" name="servicio" value={f.servicio} onChange={set} className={`campo ${campo}`} style={estilo}>
                <option value="">{t.elegir}</option>
                {t.servicios.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="mensaje" className={label}>{t.mensaje}</label>
              <textarea id="mensaje" name="mensaje" required rows={5} value={f.mensaje} onChange={set} placeholder={t.mensajePh} className={`${campo} resize-none`} style={estilo} />
            </div>
            <button type="submit" className="w-full rounded-lg px-6 py-3.5 text-[15px] font-semibold glow-accent" style={{ background: 'var(--accent)', color: '#000' }}>
              {t.enviar}
            </button>
          </form>

          <div className="lg:col-span-2">
            <div className="h-full rounded-2xl border p-6 sm:p-8" style={{ borderColor: 'var(--border)', background: 'radial-gradient(ellipse 90% 60% at 100% 0%, rgba(92,173,68,0.16), transparent 70%), var(--surface)' }}>
              <p className="flex items-center gap-2.5 text-sm font-semibold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: 'var(--accent)' }} />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: 'var(--accent)' }} />
                </span>
                {t.directo}
              </p>
              <a href={wa(t.waMsg)} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[var(--surface-hover)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: '#25D366', color: '#fff' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0012.04 2zm5.8 14.03c-.25.69-1.44 1.32-2 1.4-.51.08-1.15.11-1.86-.12-.43-.13-.98-.32-1.69-.62-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.79-.37h.57c.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.41z" /></svg>
                </span>
                <span>
                  <span className="block font-semibold">WhatsApp</span>
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>+{WA.slice(0, 2)} {WA.slice(2)} · {t.waSub}</span>
                </span>
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[var(--surface-hover)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: 'linear-gradient(45deg, #F58529, #DD2A7B 50%, #8134AF)' }}>
                  <IconoInstagram size={22} />
                </span>
                <span>
                  <span className="block font-semibold">Instagram</span>
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>@cloverardesign</span>
                </span>
              </a>
              <a href={`mailto:${EMAIL}`} className="mt-1 flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[var(--surface-hover)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: 'var(--accent)', color: '#000' }}>
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">Email</span>
                  <span className="block truncate text-sm" style={{ color: 'var(--text-muted)' }}>{EMAIL}</span>
                </span>
              </a>
              <div className="mt-6 space-y-5 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
                {[
                  [t.horarioT, t.horario],
                  [t.gratisT, t.gratis],
                ].map(([a, b]) => (
                  <div key={a}>
                    <h2 className="text-base font-semibold" style={{ letterSpacing: 0, fontFamily: 'inherit' }}>{a}</h2>
                    <p className="mt-1 text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
