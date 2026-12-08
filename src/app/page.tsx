'use client'

import Link from 'next/link'
import Image from 'next/image'
import { wa, Icono, Svg, BotonPrincipal, CierreTarjeta, botonBorde, Contador, PanelSeguridad } from '@/components/clover/ui'
import { useLang, localHref } from '@/lib/lang'

const iconos = [Icono.megafono, Icono.web, Icono.sistema, Icono.estrella]
const anclas = ['publicidad', 'webs', 'sistemas', 'presencia']
// Tarjetas de "Lo que hacemos": imagen, ícono, ancho en la grilla y destino
const tarjetas = [
  { src: '/servicios/ej-ads.jpg', icono: 'megafono', ancho: 'lg:col-span-3', ancla: 'publicidad' },
  { src: '/servicios/ej-tours.jpg', icono: 'web', ancho: 'lg:col-span-3', ancla: 'webs' },
  { src: '/servicios/ej-panel.jpg', icono: 'sistema', ancho: 'lg:col-span-2', ancla: 'sistemas' },
  { src: '/servicios/ej-google.jpg', icono: 'estrella', ancho: 'lg:col-span-2', ancla: 'presencia' },
  { src: '/servicios/ej-marca2.jpg', icono: 'pincel', ancho: 'lg:col-span-2', ancla: 'presencia' },
] as const

const columnas = [
  ['/servicios/web-surf.jpg', '/servicios/ej-ads.jpg', '/servicios/ej-marca.jpg', '/servicios/sis-molino-panel.jpg', '/servicios/ej-alquiler.jpg'],
  ['/servicios/ej-tours.jpg', '/servicios/ej-feed.jpg', '/servicios/ej-google.jpg', '/servicios/ej-turnos.jpg', '/servicios/ej-hotel.jpg'],
  ['/servicios/ej-panel.jpg', '/servicios/ej-marca2.jpg', '/servicios/web-guia.jpg', '/servicios/ej-reporte.jpg', '/servicios/ej-tienda.jpg'],
]

/** Tablero de proyectos: tres columnas inclinadas que se deslizan despacio */
function Tablero() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[380px] overflow-hidden sm:h-[520px] lg:h-[560px]"
      style={{
        maskImage: 'linear-gradient(to right, transparent, #000 14%, #000 86%, transparent), linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, #000 14%, #000 86%, transparent), linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)',
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
    >
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(92,173,68,0.22), transparent 70%)' }} />
      <div className="absolute left-1/2 top-1/2 w-[150%] sm:w-[125%]" style={{ transform: 'translate(-50%, -50%) perspective(1600px) rotateX(18deg) rotateZ(-12deg)' }}>
        <div className="grid grid-cols-3 gap-4">
          {columnas.map((col, k) => (
            <div key={k} className="overflow-hidden" style={{ height: 900 }}>
              <div className={`flex flex-col gap-4 ${k === 1 ? 'tablero-bajar' : 'tablero-subir'}`} style={{ animationDuration: `${46 + k * 8}s` }}>
                {[...col, ...col].map((src, i) => (
                  <div key={i} className="overflow-hidden rounded-lg border shadow-xl shadow-black/50" style={{ borderColor: 'var(--border)' }}>
                    <Image src={src} alt="" width={1600} height={1000} priority={i < 2} sizes="(max-width: 1024px) 45vw, 260px" className="h-auto w-full" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const T = {
  es: {
    h1a: 'Marketing, diseño y tecnología para negocios que ',
    h1b: 'quieren crecer.',
    bajada: 'Somos Clover, una agencia digital que trabaja con negocios de todo el mundo. Publicidad, webs, sistemas a medida y presencia digital, todo medido y bajo un mismo techo.',
    verServicios: 'Ver lo que hacemos',
    armar: 'Armá tu propuesta',
    heroAlt: 'Web de una escuela de surf en Costa Rica, hecha por Clover',
    heroPie: 'Escuela de surf · Costa Rica · web en tres idiomas',
    accesos: ['Publicidad', 'Webs', 'Sistemas', 'Presencia'],
    numeros: [
      ['80 mil', 'visualizaciones orgánicas para un perfil que arrancó de cero, en 12 semanas y sin pagar anuncios'],
      ['14,5%', 'de CTR en Meta Ads: casi 10 veces el promedio del mercado, con clics a US$ 0,06'],
      ['+892%', 'de visitas al perfil en las dos primeras semanas de campaña'],
    ],
    nosEtiqueta: 'Nosotros',
    nosTitulo: 'Una agencia completa, sin intermediarios.',
    nosTexto: 'Estrategia, marca, contenido, publicidad, desarrollo web y software en un solo equipo. Trabajamos en remoto con negocios de distintos países y hablás directo con quien lleva tu proyecto.',
    nosLink: 'Conocé Clover',
    areas: ['Estrategia y marca', 'Contenido y redes', 'Publicidad', 'Webs y e-commerce', 'Software a medida', 'Automatización'],
    dolTitulo: 'Dónde se te están yendo los clientes',
    dolTexto: 'Lo vemos todas las semanas en negocios buenos. Si te pasa uno solo, hay ventas que hoy se lleva otro.',
    dolores: [
      'Publicás en redes pero no se traduce en ventas',
      'Tu web está vieja, o directamente no existe',
      'No aparecés en Google cuando un cliente te busca',
      'Pagás publicidad sin saber qué está funcionando',
      'Hacés a mano tareas que podría hacer un sistema',
    ],
    srvTitulo: 'Lo que hacemos',
    srvTexto: 'Todo lo que tu negocio necesita para crecer, bajo un mismo techo.',
    servicios: [
      { titulo: 'Publicidad en Meta', texto: 'Campañas en Facebook e Instagram que traen consultas y ventas, medidas peso por peso.', chip: '14,5% de CTR logrado', tags: ['Estrategia', 'Creatividades', 'Informe mensual'] },
      { titulo: 'Webs que venden y miden', texto: 'Sitios, catálogos y reservas online, rápidos en el celular y con pedido directo por WhatsApp.', chip: 'Contador de visitas propio', tags: ['Diseño a medida', 'Reservas', 'Multilenguaje'] },
      { titulo: 'Sistemas a medida', texto: 'Paneles, automatizaciones y software para tu operación.', chip: 'Datos en tiempo real', tags: ['Paneles', 'Alertas', 'Integraciones'] },
      { titulo: 'Presencia y reputación', texto: 'Ficha de Google, reseñas y perfiles en orden para que te elijan.', chip: 'Reseñas medidas por NFC', tags: ['Google', 'Reseñas', 'Perfiles'] },
      { titulo: 'Marca y contenido', texto: 'Identidad visual y estrategia de contenido con una línea que se reconoce.', chip: 'Identidad completa', tags: ['Branding', 'Estrategia', 'Dirección de arte'] },
    ],
    verTodos: 'Ver todos los servicios',
    verMas: 'Ver más →',
    segEt: 'Seguridad digital',
    segTitulo: 'Tus cuentas son tu negocio. Las protegemos.',
    segTexto: 'Una cuenta hackeada o bloqueada frena las ventas el mismo día. Recuperamos el acceso por los canales oficiales y dejamos todo blindado para que no vuelva a pasar.',
    segItems: ['Recuperación de cuentas hackeadas o deshabilitadas', 'Cuentas publicitarias y administrador comercial suspendidos', 'Verificación en dos pasos y accesos del equipo en orden', 'Auditoría completa de seguridad de tu presencia digital'],
    segLink: 'Proteger mis cuentas',
    segWa: 'Hola Clover! Necesito ayuda con la seguridad de mis cuentas.',
    cieTitulo: 'Mandanos tu Instagram o tu web.',
    cieTexto: 'Te respondemos con un audio corto diciéndote qué cambiaríamos primero. Sin compromiso.',
    cieWa: 'Hola Clover! Quiero que miren mi negocio: ',
    cieBoton: 'Pedir mi diagnóstico',
  },
  en: {
    h1a: 'Marketing, design and technology for businesses ready to ',
    h1b: 'grow.',
    bajada: 'We are Clover, a digital agency working with businesses around the world. Advertising, websites, custom software and online presence. All measured, all under one roof.',
    verServicios: 'See what we do',
    armar: 'Build your proposal',
    heroAlt: 'Website for a surf school in Costa Rica, built by Clover',
    heroPie: 'Surf school · Costa Rica · website in three languages',
    accesos: ['Advertising', 'Websites', 'Software', 'Presence'],
    numeros: [
      ['80K', 'organic views for a brand-new profile in 12 weeks, without a single paid ad'],
      ['14.5%', 'CTR on Meta Ads: almost 10x the market average, at US$ 0.06 per click'],
      ['+892%', 'profile visits in the first two weeks of a campaign'],
    ],
    nosEtiqueta: 'About us',
    nosTitulo: 'A full-service agency, no middlemen.',
    nosTexto: 'Strategy, branding, content, advertising, web development and software in one team. We work remotely with businesses in different countries, and you talk directly to the person running your project.',
    nosLink: 'Meet Clover',
    areas: ['Strategy & branding', 'Content & social', 'Advertising', 'Websites & e-commerce', 'Custom software', 'Automation'],
    dolTitulo: 'Where you are losing customers',
    dolTexto: 'We see it every week in good businesses. If even one of these sounds familiar, someone else is taking those sales.',
    dolores: [
      'You post on social media but it doesn’t turn into sales',
      'Your website is outdated, or you don’t have one',
      'You don’t show up on Google when customers search for you',
      'You pay for ads without knowing what actually works',
      'You do by hand what a system could do for you',
    ],
    srvTitulo: 'What we do',
    srvTexto: 'Everything your business needs to grow, under one roof.',
    servicios: [
      { titulo: 'Meta advertising', texto: 'Facebook and Instagram campaigns that bring inquiries and sales, tracked dollar by dollar.', chip: '14.5% CTR achieved', tags: ['Strategy', 'Creatives', 'Monthly report'] },
      { titulo: 'Websites that sell and measure', texto: 'Sites, catalogs and online booking, fast on mobile with direct WhatsApp ordering.', chip: 'Our own visitor counter', tags: ['Custom design', 'Bookings', 'Multilingual'] },
      { titulo: 'Custom software', texto: 'Dashboards, automations and software for your operation.', chip: 'Real-time data', tags: ['Dashboards', 'Alerts', 'Integrations'] },
      { titulo: 'Presence & reputation', texto: 'Google profile, reviews and accounts in order so customers choose you.', chip: 'NFC-tracked reviews', tags: ['Google', 'Reviews', 'Profiles'] },
      { titulo: 'Brand & content', texto: 'Visual identity and content strategy with a style people recognize.', chip: 'Full identity', tags: ['Branding', 'Strategy', 'Art direction'] },
    ],
    verTodos: 'See all services',
    verMas: 'Learn more →',
    segEt: 'Digital security',
    segTitulo: 'Your accounts are your business. We protect them.',
    segTexto: 'A hacked or locked account stops sales the same day. We recover access through official channels and lock everything down so it doesn’t happen again.',
    segItems: ['Recovery of hacked or disabled accounts', 'Suspended ad accounts and Business Managers', 'Two-factor authentication and clean team access', 'Full security audit of your digital presence'],
    segLink: 'Protect my accounts',
    segWa: 'Hi Clover! I need help securing my accounts.',
    cieTitulo: 'Send us your Instagram or website.',
    cieTexto: 'We’ll reply with a short voice note telling you what we’d change first. No strings attached.',
    cieWa: 'Hi Clover! I’d like you to take a look at my business: ',
    cieBoton: 'Get my free review',
  },
}

export default function Home() {
  const lang = useLang()
  const t = T[lang]
  const h = (x: string) => localHref(lang, x)
  const bordeBtn = botonBorde

  return (
    <div className="overflow-x-hidden">
      {/* INICIO */}
      <section>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-14 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-20 lg:pt-20">
          <div>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              {t.h1a}<span style={{ color: 'var(--accent)' }}>{t.h1b}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.bajada}</p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
              <BotonPrincipal href={h('/servicios')}>{t.verServicios}</BotonPrincipal>
              <Link href={h('/servicios#propuesta')} className={bordeBtn} style={{ borderColor: 'var(--border)' }}>{t.armar}</Link>
            </div>
          </div>
          <Tablero />
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
          <nav aria-label={t.srvTitulo} className="grid grid-cols-4 overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            {t.accesos.map((label, k) => (
              <Link
                key={anclas[k]}
                href={h(`/servicios#${anclas[k]}`)}
                className="flex flex-col items-center gap-2 px-1 py-4 text-center text-[12px] font-medium transition-colors hover:bg-[var(--surface-hover)] sm:py-5 sm:text-sm"
                style={{ borderLeft: k ? '1px solid var(--border)' : undefined }}
              >
                <span style={{ color: 'var(--accent)' }}><Svg>{iconos[k]}</Svg></span>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* NÚMEROS */}
      <section style={{ background: 'var(--surface)' }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:px-6 sm:py-16" style={{ borderColor: 'var(--border)' }}>
          {t.numeros.map(([n, x], k) => (
            <div key={n} className={k ? 'sm:pl-10' : 'sm:pr-10'} style={{ borderColor: 'var(--border)' }}>
              <p className="text-5xl font-extrabold tracking-tight sm:text-6xl" style={{ color: 'var(--accent)', fontFamily: 'var(--font-titulos)' }}><Contador valor={n} /></p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{x}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NOSOTROS */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 70% at 78% 50%, rgba(92,173,68,0.16), transparent 70%)' }} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'linear-gradient(90deg, transparent 30%, #000 75%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 30%, #000 75%)',
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{t.nosEtiqueta}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">{t.nosTitulo}</h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.nosTexto}</p>
            <ul className="mt-8 grid grid-cols-2 gap-3 text-sm font-medium sm:grid-cols-3">
              {t.areas.map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} />
                  {x}
                </li>
              ))}
            </ul>
            <Link href={h('/sobre-mi')} className="mt-9 inline-flex items-center gap-2 font-semibold" style={{ color: 'var(--accent)' }}>
              {t.nosLink} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px]" aria-hidden="true">
            {[
              { src: '/servicios/ej-marca.jpg', cls: 'left-0 top-[4%] w-[62%] -rotate-[4deg]' },
              { src: '/servicios/ej-dash.jpg', cls: 'right-0 top-0 w-[58%] rotate-[3deg]' },
              { src: '/servicios/ej-hotel.jpg', cls: 'left-[16%] bottom-0 w-[68%] rotate-[1deg] z-10' },
            ].map((f) => (
              <div key={f.src} className={`absolute overflow-hidden rounded-xl border shadow-2xl shadow-black/60 ${f.cls}`} style={{ borderColor: 'var(--border)' }}>
                <Image src={f.src} alt="" width={1600} height={1000} sizes="(max-width: 1024px) 70vw, 380px" className="h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 10% 30%, rgba(199,61,48,0.10), transparent 70%)' }} />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t.dolTitulo}</h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.dolTexto}</p>
            <div className="mt-8">
              <BotonPrincipal href={wa(t.cieWa)} externo>{t.cieBoton}</BotonPrincipal>
            </div>
          </div>
          <ol className="divide-y overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--border)', background: 'rgba(46,46,48,0.6)' }}>
            {t.dolores.map((d, k) => (
              <li key={d} className="flex items-center gap-6 px-6 py-6 sm:px-8" style={{ borderColor: 'var(--border)' }}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold tabular-nums" style={{ color: 'var(--accent-alt)', background: 'rgba(199,61,48,0.12)' }}>{String(k + 1).padStart(2, '0')}</span>
                <span className="text-lg leading-snug">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="relative overflow-hidden" style={{ background: 'radial-gradient(ellipse 45% 40% at 15% 10%, rgba(92,173,68,0.10), transparent 70%)' }}>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{t.srvTitulo}</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{t.srvTexto}</h2>
            </div>
            <div className="lg:justify-self-end">
              <Link href={h('/servicios')} className={bordeBtn} style={{ borderColor: 'var(--border)' }}>{t.verTodos} →</Link>
            </div>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {t.servicios.map((sv, k) => {
              const c = tarjetas[k]
              const grande = k < 2
              return (
                <Link
                  key={sv.titulo}
                  href={h(`/servicios#${c.ancla}`)}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-2xl hover:shadow-[rgba(92,173,68,0.12)] ${c.ancho} ${k === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
                  style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
                >
                  <div className={`relative overflow-hidden ${grande ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
                    <Image src={c.src} alt="" fill sizes={grande ? '(max-width: 1024px) 100vw, 560px' : '(max-width: 1024px) 50vw, 380px'} className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 55%, var(--surface) 100%)' }} />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md" style={{ borderColor: 'rgba(92,173,68,0.45)', background: 'rgba(20,20,21,0.75)', color: 'var(--accent)' }}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                      {sv.chip}
                    </span>
                  </div>
                  <div className="relative -mt-6 flex flex-1 flex-col p-6 pt-0">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border" style={{ borderColor: 'var(--border)', background: '#1b1b1d', color: 'var(--accent)' }}>
                      <Svg size={22}>{Icono[c.icono]}</Svg>
                    </span>
                    <h3 className={`mt-4 font-bold ${grande ? 'text-2xl' : 'text-xl'}`}>{sv.titulo}</h3>
                    <p className="mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{sv.texto}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {sv.tags.map((tg) => (
                        <span key={tg} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>{tg}</span>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                      {t.verMas.replace(' →', '')}
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* SEGURIDAD */}
      <section className="relative overflow-hidden border-y" style={{ borderColor: 'var(--border)', background: 'radial-gradient(ellipse 50% 70% at 80% 50%, rgba(92,173,68,0.10), transparent 70%), #141415' }}>
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
              <Svg size={18}>{Icono.escudo}</Svg>{t.segEt}
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{t.segTitulo}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.segTexto}</p>
            <ul className="mt-8 space-y-3">
              {t.segItems.map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ background: 'rgba(92,173,68,0.15)', color: 'var(--accent)' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4.5 12.75l6 6 9-13.5" /></svg>
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-1 gap-3 sm:flex">
              <BotonPrincipal href={wa(t.segWa)} externo>{t.segLink}</BotonPrincipal>
              <Link href={h('/servicios#seguridad')} className={bordeBtn} style={{ borderColor: 'var(--border)' }}>{t.verMas.replace(' →', '')}</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <PanelSeguridad />
          </div>
        </div>
      </section>

      {/* CIERRE */}
      <CierreTarjeta titulo={t.cieTitulo} texto={t.cieTexto}>
        <BotonPrincipal href={wa(t.cieWa)} externo>{t.cieBoton}</BotonPrincipal>
        <Link href={h('/servicios#propuesta')} className={bordeBtn} style={{ borderColor: 'var(--border)' }}>{t.armar}</Link>
      </CierreTarjeta>
    </div>
  )
}
