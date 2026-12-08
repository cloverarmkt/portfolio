'use client'

import Link from 'next/link'
import Image from 'next/image'
import { wa, BotonPrincipal, FondoHero, CierreTarjeta, botonBorde } from '@/components/clover/ui'
import { useLang, localHref } from '@/lib/lang'

const T = {
  es: {
    et: 'Nosotros', h1a: 'Una agencia digital completa, ', h1b: 'de punta a punta.',
    bajada: 'Clover es una agencia de marketing, diseño y tecnología fundada por Federico. Trabajamos en remoto con negocios de todo el mundo: desde la marca y el contenido hasta la publicidad, las webs y el software que ordena la operación.',
    funEt: 'Detrás de Clover',
    funTitulo: 'Federico, fundador y director.',
    funTexto: 'Lidera personalmente cada proyecto. Une estrategia comercial, diseño y desarrollo para que cada acción termine en ventas, y trabajó con negocios de Argentina, Costa Rica y Estados Unidos, del turismo a la industria.',
    funSkills: ['Estrategia y ventas', 'Marca y contenido', 'Publicidad digital', 'Webs y software'],
    funWa: 'Hola Federico! Vi la web de Clover y quiero hablar sobre mi negocio.',
    funBoton: 'Hablá directo con Federico',
    funAlt: 'Federico, fundador de Clover, en su estudio',
    areasTitulo: 'Todo lo que tu negocio necesita para crecer en digital',
    areas: [
      ['Estrategia y marca', 'Identidad visual, naming, posicionamiento y manual de marca. La base para que todo lo demás comunique lo mismo.'],
      ['Contenido y redes', 'Gestión de redes, calendario editorial, fotografía, video y reels pensados para vender, no solo para llenar el feed.'],
      ['Publicidad digital', 'Campañas en Meta y Google, embudos de venta, pruebas A/B y reportes con lo que trae cada peso invertido.'],
      ['Webs y e-commerce', 'Sitios institucionales, landing pages, catálogos, tiendas online y sistemas de reservas, rápidos y medibles.'],
      ['Software a medida', 'Plataformas, paneles de control y aplicaciones para ordenar la operación y tomar decisiones con datos.'],
      ['Automatización', 'WhatsApp, CRM, email marketing y flujos que responden, siguen y cierran sin que nadie tenga que acordarse.'],
      ['Posicionamiento', 'SEO, ficha de Google, reseñas y reputación online para que te encuentren y te elijan.'],
      ['Seguridad digital', 'Recuperación de cuentas, blindaje de accesos y orden en los permisos de tu equipo.'],
    ],
    comoEt: 'Cómo trabajamos', comoTitulo: 'Herramientas de empresa grande, trato directo.',
    comoTexto: 'Hablás con quien lleva tu proyecto, sin intermediarios ni cuentas que pasan de mano en mano.',
    principios: [
      ['Estrategia primero', 'Antes de diseñar o pautar, entendemos el negocio, el cliente y los números. Recién ahí proponemos.'],
      ['Todo medido', 'Cada acción tiene un objetivo y un número que la respalda. Sabés qué funciona y qué no.'],
      ['Bajo un mismo techo', 'Marca, contenido, publicidad, web y software en un solo equipo, sin pasarse la pelota.'],
    ],
    rubrosTitulo: 'Rubros en los que trabajamos',
    rubros: ['Turismo y hotelería', 'Gastronomía', 'Comercio y retail', 'Industria y agro', 'Salud', 'Servicios profesionales', 'Deporte', 'Real estate'],
    cieTitulo: '¿Charlamos sobre tu negocio?', cieTexto: 'Contanos qué necesitás y te decimos cómo lo encararíamos.',
    cieWa: 'Hola Clover! Quiero charlar sobre mi negocio.', cieBoton: 'Hablar por WhatsApp', verServicios: 'Ver servicios',
  },
  en: {
    et: 'About us', h1a: 'A full-service digital agency, ', h1b: 'end to end.',
    bajada: 'Clover is a marketing, design and technology agency founded by Federico. We work remotely with businesses all over the world: from branding and content to advertising, websites and the software that keeps operations running.',
    funEt: 'Behind Clover',
    funTitulo: 'Federico, founder and director.',
    funTexto: 'He personally leads every project, combining sales strategy, design and development so every action ends in sales. He has worked with businesses in Argentina, Costa Rica and the United States, from tourism to industry.',
    funSkills: ['Strategy & sales', 'Branding & content', 'Digital advertising', 'Websites & software'],
    funWa: 'Hi Federico! I saw the Clover website and I’d like to talk about my business.',
    funBoton: 'Talk to Federico directly',
    funAlt: 'Federico, founder of Clover, in his studio',
    areasTitulo: 'Everything your business needs to grow online',
    areas: [
      ['Strategy & branding', 'Visual identity, naming, positioning and brand guidelines. The foundation that keeps everything else on message.'],
      ['Content & social media', 'Social media management, content calendars, photography, video and reels made to sell, not just to fill the feed.'],
      ['Digital advertising', 'Meta and Google campaigns, sales funnels, A/B testing and reports showing what every dollar brings in.'],
      ['Websites & e-commerce', 'Corporate sites, landing pages, catalogs, online stores and booking systems. Fast and measurable.'],
      ['Custom software', 'Platforms, dashboards and apps that organize operations and support data-driven decisions.'],
      ['Automation', 'WhatsApp, CRM, email marketing and flows that reply, follow up and close without anyone having to remember.'],
      ['Search & visibility', 'SEO, Google Business Profile, reviews and online reputation so customers find you and choose you.'],
      ['Digital security', 'Account recovery, access hardening and clean permissions for your team.'],
    ],
    comoEt: 'How we work', comoTitulo: 'Big-company tools, direct contact.',
    comoTexto: 'You talk to the person running your project. No middlemen, no accounts passed from hand to hand.',
    principios: [
      ['Strategy first', 'Before designing or running ads, we understand the business, the customer and the numbers. Only then do we propose.'],
      ['Everything measured', 'Every action has a goal and a number behind it. You know what works and what doesn’t.'],
      ['All under one roof', 'Branding, content, advertising, web and software in one team, with no finger-pointing.'],
    ],
    rubrosTitulo: 'Industries we work with',
    rubros: ['Tourism & hospitality', 'Food & beverage', 'Retail', 'Industry & agriculture', 'Healthcare', 'Professional services', 'Sports', 'Real estate'],
    cieTitulo: 'Let’s talk about your business', cieTexto: 'Tell us what you need and we’ll tell you how we’d approach it.',
    cieWa: 'Hi Clover! I’d like to talk about my business.', cieBoton: 'Chat on WhatsApp', verServicios: 'See services',
  },
}

export default function Nosotros() {
  const lang = useLang()
  const t = T[lang]
  return (
    <div className="overflow-x-hidden">
      <section className="relative overflow-hidden">
        <FondoHero />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{t.et}</p>
            <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl">
              {t.h1a}<span style={{ color: 'var(--accent)' }}>{t.h1b}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.bajada}</p>
          </div>
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[540px]" aria-hidden="true">
            {[
              { src: '/servicios/ej-feed.jpg', cls: 'left-0 top-0 w-[60%] -rotate-[3deg]' },
              { src: '/servicios/ej-turnos.jpg', cls: 'right-0 top-[8%] w-[56%] rotate-[4deg]' },
              { src: '/servicios/web-guia.jpg', cls: 'left-[14%] bottom-0 w-[70%] -rotate-[1deg] z-10' },
            ].map((f) => (
              <div key={f.src} className={`absolute overflow-hidden rounded-xl border shadow-2xl shadow-black/60 ${f.cls}`} style={{ borderColor: 'var(--border)' }}>
                <Image src={f.src} alt="" width={1600} height={1000} sizes="(max-width: 1024px) 70vw, 380px" className="h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl border p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:p-14" style={{ borderColor: 'var(--border)', background: 'radial-gradient(ellipse 60% 80% at 0% 100%, rgba(92,173,68,0.16), transparent 70%), var(--surface)' }}>
          <div className="relative mx-auto w-full max-w-sm">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[1.75rem] opacity-60 blur-2xl" style={{ background: 'radial-gradient(circle at 30% 70%, rgba(92,173,68,0.45), transparent 65%)' }} />
            <div className="relative overflow-hidden rounded-2xl border shadow-2xl shadow-black/50" style={{ borderColor: 'var(--border)' }}>
              <Image src="/equipo/federico.jpg" alt={t.funAlt} width={1003} height={1254} sizes="(max-width: 1024px) 90vw, 380px" className="h-auto w-full" />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{t.funEt}</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">{t.funTitulo}</h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.funTexto}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {t.funSkills.map((x) => (
                <li key={x} className="rounded-full px-4 py-2 text-sm font-medium" style={{ background: 'rgba(255,255,255,0.06)' }}>{x}</li>
              ))}
            </ul>
            <div className="mt-9">
              <BotonPrincipal href={wa(t.funWa)} externo>{t.funBoton}</BotonPrincipal>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{t.areasTitulo}</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: 'var(--border)', background: 'var(--border)' }}>
          {t.areas.map(([titulo, texto], k) => (
            <div key={titulo} className="group p-7 transition-colors hover:bg-[var(--surface-hover)]" style={{ background: 'var(--surface)' }}>
              <p className="text-sm font-bold tabular-nums transition-colors" style={{ color: 'var(--accent)' }}>{String(k + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 text-lg font-semibold">{titulo}</h3>
              <p className="mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--surface)' }}>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{t.comoEt}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{t.comoTitulo}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.comoTexto}
          </p>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {t.principios.map(([t, d]) => (
              <div key={t} className="border-t pt-5" style={{ borderColor: 'var(--accent)' }}>
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.rubrosTitulo}</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {t.rubros.map((r) => (
            <li key={r} className="rounded-full border px-5 py-2.5 text-[15px] font-medium" style={{ borderColor: 'var(--border)' }}>{r}</li>
          ))}
        </ul>
      </section>

      <CierreTarjeta titulo={t.cieTitulo} texto={t.cieTexto}>
        <BotonPrincipal href={wa(t.cieWa)} externo>{t.cieBoton}</BotonPrincipal>
        <Link href={localHref(lang, '/servicios')} className={botonBorde} style={{ borderColor: 'var(--border)' }}>{t.verServicios}</Link>
      </CierreTarjeta>
    </div>
  )
}
