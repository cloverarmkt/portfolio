'use client'

import { useState } from 'react'
import { wa, Svg, Icono, BotonPrincipal, FondoHero, CierreTarjeta, botonBorde, Contador } from '@/components/clover/ui'

const LANDING = {
  lleno: 720,
  promo: 430,
  mesLleno: 60,
  mesPromo: 40,
  usos: [
    ['Temporada alta', 'Una página para captar reservas y consultas antes que la competencia.'],
    ['Lanzamiento', 'Presentá un producto, un menú, un tour o un servicio nuevo con su propia página.'],
    ['Captación directa', 'Formulario y WhatsApp para que los clientes te escriban a vos, sin intermediarios.'],
  ],
  incluye: [
    'Diseño a medida, pensado para el celular',
    'Textos de venta y SEO local',
    'Formulario de contacto y botón de WhatsApp',
    'Google Maps y enlaces a tus redes',
    'Hosting y dominio incluidos',
    'Dos rondas de ajustes en los primeros 30 días',
    'Contador de visitas y reporte mensual',
    'Mantenimiento y actualizaciones de seguridad',
  ],
}

type Plan = { nombre: string; frase: string; ideal: string; precio: number; mes: number; destacado?: boolean; incluye: string[] }

const PLANES: Plan[] = [
  {
    nombre: 'Presencia digital',
    frase: 'Que te encuentren y te elijan.',
    ideal: 'Negocios que todavía no tienen web y quieren ordenar su presencia.',
    precio: 430,
    mes: 149,
    incluye: [
      'Ficha de Google y TripAdvisor optimizadas',
      'Perfiles de Instagram y Facebook profesionales',
      'Meta Business Suite y WhatsApp Business configurados',
      'Estrategia y planificación de contenido cada mes',
      'Sistema para conseguir reseñas en Google',
      'Reporte mensual',
    ],
  },
  {
    nombre: 'Web profesional',
    frase: 'Tu negocio abierto las 24 horas.',
    ideal: 'Empresas y comercios que necesitan un sitio completo que genere consultas.',
    precio: 900,
    mes: 60,
    incluye: [
      'Sitio completo, a medida y en varios idiomas',
      'Catálogo o servicios con pedido por WhatsApp',
      'SEO para aparecer en Google',
      'Contador propio: visitas, clics y consultas',
      'Reporte mensual en PDF',
      'Hosting, dominio y mantenimiento',
    ],
  },
  {
    nombre: 'Web + reservas',
    frase: 'Vendé directo, sin pagar comisiones.',
    ideal: 'Hoteles, cabañas, tours, restaurantes y negocios con turnos.',
    precio: 1500,
    mes: 90,
    destacado: true,
    incluye: [
      'Todo lo de Web profesional',
      'Sistema de reservas o turnos online',
      'Panel para gestionar disponibilidad',
      'Pagos y señas online',
      'Recordatorios automáticos por WhatsApp',
      'Asesoría mensual',
    ],
  },
  {
    nombre: 'Crecimiento',
    frase: 'Todo tu marketing en un solo equipo.',
    ideal: 'Negocios que quieren escalar ventas mes a mes.',
    precio: 2500,
    mes: 899,
    incluye: [
      'Todo lo de Web + reservas',
      'Gestión de publicidad en Meta (inversión aparte)',
      'Estrategia de contenido y dirección de arte',
      'Landing de temporada cada mes',
      'Email marketing y automatizaciones',
      'Reunión de estrategia mensual',
    ],
  },
]

const CARTA: [string, string, string][] = [
  ['Landing extra', 'US$ 350', 'Una página nueva para una temporada, promoción o lanzamiento.'],
  ['Publicidad en Meta', 'desde US$ 250 / mes', 'Campañas en Facebook e Instagram con informe mensual de resultados.'],
  ['Estrategia de contenido', 'US$ 190', 'Plan de 30 días: pilares, formatos, calendario y guiones listos para ejecutar.'],
  ['Identidad de marca', 'desde US$ 280', 'Logo, paleta, tipografías y aplicaciones principales.'],
  ['Ficha de Google optimizada', 'US$ 120', 'Fotos, horarios, categorías, enlaces y respuesta a reseñas.'],
  ['Carteles NFC de reseñas', 'desde US$ 60', 'El cliente acerca el celular y deja su reseña. Cada escaneo queda medido.'],
  ['Auditoría de seguridad', 'US$ 90', 'Revisamos accesos, verificación en dos pasos y permisos de todas tus cuentas.'],
  ['Email marketing', 'US$ 150', 'Cuenta configurada y tres automatizaciones: bienvenida, recordatorio y reactivación.'],
]

const PASOS: [string, string][] = [
  ['Charla de 30 minutos', 'Nos contás qué vendés, a quién y qué objetivo tenés. Sin costo.'],
  ['Propuesta clara', 'Te mandamos alcance, tiempos y precio cerrado. Sin sorpresas después.'],
  ['Diseño y ajustes', 'Armamos la primera versión y la pulimos con vos hasta que quede como la querés.'],
  ['Online y medido', 'Publicamos, conectamos el contador y cada mes ves cuántas consultas te trae.'],
]

const FAQ: [string, string][] = [
  ['¿Por qué empezar con una landing y no con un sitio completo?', 'Porque una landing bien hecha tiene un solo objetivo, sale rápido y cuesta menos. Es la forma más directa de probar que el canal funciona antes de invertir en algo más grande.'],
  ['¿Y si después quiero un sitio completo?', 'Si dentro de los 6 meses pasás a Web profesional o Web + reservas, te descontamos lo que pagaste por la landing.'],
  ['¿Los precios son en dólares?', 'Sí. Aceptamos transferencia, PayPal, Wise o USDT. También pesos argentinos al cambio del día.'],
  ['¿El sitio queda a mi nombre?', 'Sí. El dominio es tuyo y el contenido también. Si algún día dejás el servicio, te entregamos todo.'],
  ['¿Qué incluye la cuota mensual?', 'Hosting, dominio, mantenimiento, actualizaciones de seguridad, contador de visitas, reporte mensual y soporte por WhatsApp.'],
  ['¿Trabajan con negocios de cualquier rubro?', 'Sí. Tenemos mucha experiencia en turismo y gastronomía, y también hacemos webs y sistemas para industria, salud, comercio y servicios.'],
]

const usd = (n: number) => `US$ ${n.toLocaleString('es-AR')}`

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: 'rgba(92,173,68,0.15)', color: 'var(--accent)' }}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M4.5 12.75l6 6 9-13.5" /></svg>
    </span>
  )
}

export default function Planes() {
  const [abierta, setAbierta] = useState<number | null>(0)

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <FondoHero />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 lg:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>Planes</p>
          <h1 className="mt-4 max-w-4xl text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Planes claros, <span style={{ color: 'var(--accent)' }}>resultados medidos.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Precio cerrado, sin letra chica. Todo lo que hacemos se mide, y cada mes ves lo que te trae.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:flex">
            <BotonPrincipal href="#landing">Ver la landing</BotonPrincipal>
            <a href="#planes" className={botonBorde} style={{ borderColor: 'var(--border)' }}>Ver todos los planes</a>
          </div>
        </div>
      </section>

      {/* LANDING */}
      <section id="landing" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="relative overflow-hidden rounded-3xl border" style={{ borderColor: 'rgba(92,173,68,0.45)', background: 'radial-gradient(ellipse 60% 80% at 100% 0%, rgba(92,173,68,0.20), transparent 70%), var(--surface)' }}>
          <div className="grid gap-10 p-6 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider" style={{ background: 'var(--accent)', color: '#000' }}>Precio de lanzamiento</span>
              <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">Landing pages diseñadas para convertir.</h2>
              <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Una página con un solo objetivo: que el visitante te escriba, reserve o compre. Online en 7 días.
              </p>
              <div className="mt-8 flex flex-wrap items-end gap-x-4 gap-y-1">
                <span className="text-6xl font-extrabold tracking-tight sm:text-7xl" style={{ color: 'var(--accent)', fontFamily: 'var(--font-titulos)' }}>
                  <Contador valor={usd(LANDING.promo)} />
                </span>
                <span className="pb-2 text-xl line-through" style={{ color: 'var(--text-muted)' }}>{usd(LANDING.lleno)}</span>
              </div>
              <p className="mt-2" style={{ color: 'var(--text-secondary)' }}>
                y {usd(LANDING.mesPromo)} por mes <span className="line-through" style={{ color: 'var(--text-muted)' }}>{usd(LANDING.mesLleno)}</span> de hosting, mantenimiento y reporte.
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>Precio de lanzamiento por tiempo limitado.</p>
              <div className="mt-8">
                <BotonPrincipal href={wa('Hola Clover! Quiero mi landing page.')} externo>Quiero mi landing</BotonPrincipal>
              </div>
            </div>
            <div className="space-y-6">
              <ul className="space-y-3 rounded-2xl border p-6" style={{ borderColor: 'var(--border)', background: 'rgba(0,0,0,0.25)' }}>
                {LANDING.incluye.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[15px]"><Check />{x}</li>
                ))}
              </ul>
              <div className="grid gap-3 sm:grid-cols-3">
                {LANDING.usos.map(([a, b]) => (
                  <div key={a} className="rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-sm font-semibold">{a}</p>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Planes para cada etapa de tu negocio.</h2>
        <p className="mt-4 max-w-2xl text-lg" style={{ color: 'var(--text-secondary)' }}>Pago inicial único por el armado, y una cuota mensual por el mantenimiento y la medición.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PLANES.map((p) => (
            <article
              key={p.nombre}
              className="relative flex flex-col rounded-2xl border p-6 transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: p.destacado ? 'var(--accent)' : 'var(--border)', background: p.destacado ? 'radial-gradient(ellipse 90% 50% at 50% 0%, rgba(92,173,68,0.18), transparent 70%), var(--surface)' : 'var(--surface)' }}
            >
              {p.destacado && (
                <span className="absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'var(--accent)', color: '#000' }}>El más elegido</span>
              )}
              <h3 className="text-xl font-bold">{p.nombre}</h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{p.frase}</p>
              <p className="mt-6 text-xs" style={{ color: 'var(--text-muted)' }}>desde</p>
              <p className="text-4xl font-extrabold tracking-tight" style={{ fontFamily: 'var(--font-titulos)' }}>{usd(p.precio)}</p>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>+ {usd(p.mes)} por mes</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
                {p.incluye.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-sm"><Check />{x}</li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{p.ideal}</p>
              <a
                href={wa(`Hola Clover! Me interesa el plan ${p.nombre}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors"
                style={p.destacado ? { background: 'var(--accent)', color: '#000' } : { border: '1px solid var(--border)' }}
              >
                Consultar
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CASO */}
      <section className="relative overflow-hidden" style={{ background: 'radial-gradient(ellipse 60% 60% at 20% 30%, rgba(92,173,68,0.10), transparent 70%), var(--surface)' }}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>Caso real</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Un Instagram que arrancamos de cero.</h2>
            <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Un bar en Costa Rica. Abrimos la cuenta en febrero de 2025 y manejamos todo el contenido, sin pagar un solo anuncio.
            </p>
            <a href="/servicios#resultados" className="mt-6 inline-block font-semibold underline underline-offset-4" style={{ color: 'var(--accent)' }}>Ver el caso completo</a>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--border)', background: 'var(--border)' }}>
            {[['80,8 mil', 'visualizaciones'], ['100%', 'orgánico'], ['71,5 mil', 'solo en reels'], ['84', 'días']].map(([n, x]) => (
              <div key={x} className="p-6 sm:p-8" style={{ background: '#1b1b1d' }}>
                <p className="text-4xl font-extrabold tracking-tight sm:text-5xl" style={{ color: 'var(--accent)', fontFamily: 'var(--font-titulos)' }}><Contador valor={n} /></p>
                <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A LA CARTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Servicios sueltos</h2>
        <p className="mt-3 max-w-2xl text-lg" style={{ color: 'var(--text-secondary)' }}>Para sumar a un plan o contratar por separado.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {CARTA.map(([n, pr, d]) => (
            <div key={n} className="flex items-start justify-between gap-6 rounded-xl border p-5" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
              <div>
                <h3 className="font-semibold">{n}</h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{d}</p>
              </div>
              <span className="shrink-0 text-right text-sm font-bold" style={{ color: 'var(--accent)' }}>{pr}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESO + GARANTIA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Cómo trabajamos</h2>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {PASOS.map(([a, d], k) => (
            <div key={a} className="border-t pt-5" style={{ borderColor: 'var(--accent)' }}>
              <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>0{k + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{a}</h3>
              <p className="mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center sm:p-8" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <span style={{ color: 'var(--accent)' }}><Svg size={40}>{Icono.escudo}</Svg></span>
          <div>
            <h3 className="text-xl font-bold">Garantía de 30 días</h3>
            <p className="mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>Si en los primeros 30 días no estás conforme con el trabajo, te devolvemos el pago inicial. La cuota mensual se cancela cuando quieras.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-8 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y rounded-2xl border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          {FAQ.map(([q, a], k) => (
            <div key={q} style={{ borderColor: 'var(--border)' }}>
              <button type="button" onClick={() => setAbierta(abierta === k ? null : k)} aria-expanded={abierta === k} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold">
                {q}
                <span className="shrink-0 text-xl transition-transform" style={{ color: 'var(--accent)', transform: abierta === k ? 'rotate(45deg)' : 'none' }}>+</span>
              </button>
              {abierta === k && <p className="px-6 pb-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{a}</p>}
            </div>
          ))}
        </div>
      </section>

      <CierreTarjeta titulo="¿No sabés qué plan te conviene?" texto="Contanos tu negocio y te recomendamos por dónde empezar. Sin compromiso.">
        <BotonPrincipal href={wa('Hola Clover! Quiero que me recomienden un plan para mi negocio.')} externo>Pedir recomendación</BotonPrincipal>
      </CierreTarjeta>
    </div>
  )
}
