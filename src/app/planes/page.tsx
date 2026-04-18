'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

// ============================================================================
// LANDING PAGE — La oferta estrella (caramelo digital)
// ============================================================================

const landingOffer = {
  fullPriceSetup: 400,
  promoSetup: 240,
  fullPriceMonthly: 60,
  promoMonthly: 40,
  timelineDays: 7,
  useCases: [
    { emoji: '🌴', title: 'Temporada alta', desc: 'Capturá reservas antes que te gane la competencia.' },
    { emoji: '🚀', title: 'Lanzamiento', desc: 'Presentá un tour, menú o servicio nuevo con página dedicada.' },
    { emoji: '📲', title: 'Captación directa', desc: 'Formularios + WhatsApp para que los clientes te escriban a vos.' },
  ],
  includes: [
    'Diseño a medida mobile-first',
    'Copy de venta + SEO local',
    'Formulario de contacto + botón WhatsApp',
    'Integración con Google Maps y redes',
    'Hosting + dominio incluidos',
    '2 rondas de ajustes en los primeros 30 días',
    'Reporte mensual de visitas y conversiones',
    'Mantenimiento y parches de seguridad',
  ],
}

// ============================================================================
// PROCESO 5 PASOS
// ============================================================================

const processSteps = [
  {
    n: 1,
    title: 'Charla de 30 minutos',
    desc: 'Nos contás qué vendés, a quién, y cuál es el objetivo. Sin compromiso, sin cotización sorpresa después.',
    chips: ['WhatsApp o videollamada', 'Sin costo'],
  },
  {
    n: 2,
    title: 'Diseño + Copy',
    desc: 'Armamos la primera versión con estructura de venta probada: hero, oferta, prueba social, FAQ y CTA.',
    chips: ['3-5 días hábiles', 'Mobile-first'],
  },
  {
    n: 3,
    title: 'Ajustes incluidos',
    desc: 'Revisás, marcás qué cambiar y pulimos. 2 rondas de ajustes para que quede como la querés.',
    chips: ['2 rondas', '48h por ronda'],
  },
  {
    n: 4,
    title: 'Publicación',
    desc: 'Configuramos dominio, SSL, Google Analytics y formulario conectado a tu WhatsApp. Tu página online.',
    chips: ['Dominio incluido', 'SSL + backups'],
  },
  {
    n: 5,
    title: 'Crecimiento mensual',
    desc: 'Mes a mes te mandamos reporte de visitas y sugerencias concretas para aumentar conversiones.',
    chips: ['Reporte mensual', 'Soporte por WhatsApp'],
  },
]

// ============================================================================
// COMPARATIVA INTERNA — Landing vs Web vs Ecosistema
// ============================================================================

const internalCompare: Array<{ label: string; landing: string | boolean; web: string | boolean; eco: string | boolean }> = [
  { label: 'Páginas', landing: '1 landing page', web: '5 a 10 páginas', eco: 'Sitio + secciones ilimitadas' },
  { label: 'Copy de venta profesional', landing: true, web: true, eco: true },
  { label: 'Hosting + dominio', landing: true, web: true, eco: true },
  { label: 'Formulario + WhatsApp', landing: true, web: true, eco: true },
  { label: 'Sistema de reservas online', landing: false, web: true, eco: true },
  { label: 'Panel de gestión', landing: false, web: true, eco: true },
  { label: 'Publicaciones en redes', landing: false, web: '4/sem', eco: 'Diario' },
  { label: 'Landing pages extra por temporada', landing: false, web: '1 por trimestre', eco: '1 por mes' },
  { label: 'Gestión de ads (Meta/Google)', landing: false, web: true, eco: true },
  { label: 'Video + fotos profesionales', landing: false, web: false, eco: 'Trimestral' },
  { label: 'Email marketing + automatizaciones', landing: false, web: false, eco: true },
  { label: 'Asesoría estratégica 1:1', landing: false, web: 'Mensual', eco: 'Mensual prioritaria' },
  { label: 'Tiempo de puesta online', landing: '7 días', web: '3-4 semanas', eco: '4-6 semanas' },
  { label: 'Inversión de arranque (desde)', landing: '$240', web: '$600', eco: '$1.250' },
]

// ============================================================================
// COMPARATIVA EXTERNA — Clover vs Agencia vs Freelancer vs DIY
// ============================================================================

const externalCompare: Array<{ label: string; clover: string | boolean; agency: string | boolean; freelance: string | boolean; diy: string | boolean }> = [
  { label: 'Inversión de arranque', clover: '$240', agency: '$2.000+', freelance: '$500 - $800', diy: '$0' },
  { label: 'Tiempo de entrega', clover: '7 días', agency: '2-3 meses', freelance: '2-6 semanas', diy: 'Semanas/meses' },
  { label: 'Copy de venta profesional', clover: true, agency: true, freelance: false, diy: false },
  { label: 'Especialización turismo', clover: true, agency: false, freelance: false, diy: false },
  { label: 'Mantenimiento incluido', clover: true, agency: 'Extra', freelance: false, diy: false },
  { label: 'Soporte directo por WhatsApp', clover: true, agency: false, freelance: 'A veces', diy: false },
  { label: 'Garantía 30 días', clover: true, agency: false, freelance: false, diy: false },
  { label: 'Riesgo de quedar tirado', clover: 'Bajo', agency: 'Medio', freelance: 'Alto', diy: 'Vos solo' },
]

// ============================================================================
// PLANES COMPLETOS (secundarios, después de la landing)
// ============================================================================

type Tier = 'A' | 'B' | 'C'
type Billing = 'setup' | 'monthly'

const tierInfo: Record<Tier, { label: string; badge?: string; discountLabel?: string }> = {
  A: { label: 'Precio full' },
  B: { label: 'Acceso Anticipado', badge: 'Tarifa de pre-venta', discountLabel: '-40%' },
  C: { label: 'Plan Fundadores', badge: 'Últimos 5 cupos', discountLabel: '-50%' },
}

type PlanId = 'presencia' | 'web-reservas' | 'ecosistema'

type Plan = {
  id: PlanId
  name: string
  tagline: string
  description: string
  idealFor: string
  prices: Record<Tier, { setup: number; monthly: number; monthlyOnly: number }>
  includes: string[]
}

const plans: Plan[] = [
  {
    id: 'presencia',
    name: 'Presencia Digital',
    tagline: 'El primer paso al mundo digital',
    description: 'Tu negocio visible donde tus clientes lo buscan: Google Maps, Instagram, Facebook y TripAdvisor optimizados. Ideal si todavía no tenés web y querés validar antes de invertir más.',
    idealFor: 'Negocios que arrancan de cero o emprendimientos chicos.',
    prices: {
      A: { setup: 400, monthly: 199, monthlyOnly: 249 },
      B: { setup: 240, monthly: 119, monthlyOnly: 149 },
      C: { setup: 200, monthly: 99, monthlyOnly: 125 },
    },
    includes: [
      'Optimización Google Maps + TripAdvisor',
      'Instagram + Facebook profesionales',
      '2 publicaciones semanales',
      '1 reel mensual editado',
      'Souvenir QR de madera con logo',
      'Reporte mensual simple',
    ],
  },
  {
    id: 'web-reservas',
    name: 'Web + Reservas',
    tagline: 'Vendé 24/7 sin pagar comisiones',
    description: 'Sitio web con reservas directas. Dejá de pagar el 15-20% de comisión a Booking o Airbnb y captá clientes propios. Incluye redes sociales y ads.',
    idealFor: 'Hoteles, cabañas, tours y restaurantes con flujo de reservas.',
    prices: {
      A: { setup: 1200, monthly: 449, monthlyOnly: 549 },
      B: { setup: 720, monthly: 269, monthlyOnly: 329 },
      C: { setup: 600, monthly: 225, monthlyOnly: 275 },
    },
    includes: [
      'Todo lo de Presencia Digital',
      'Sitio web + sistema de reservas',
      'Panel de gestión propio',
      '4 publicaciones + 4 reels por mes',
      '1 landing de temporada por trimestre',
      'Gestión de ads (inversión aparte)',
      'SEO local + asesoría mensual',
    ],
  },
  {
    id: 'ecosistema',
    name: 'Ecosistema Completo',
    tagline: 'Tu negocio como marca consolidada',
    description: 'El paquete completo: web, reservas, contenido diario, video profesional, email marketing y estrategia 1:1. Para negocios que quieren escalar y competir con los grandes.',
    idealFor: 'Hoteles, complejos turísticos y marcas con ambición de escalar.',
    prices: {
      A: { setup: 2500, monthly: 899, monthlyOnly: 1099 },
      B: { setup: 1500, monthly: 539, monthlyOnly: 659 },
      C: { setup: 1250, monthly: 449, monthlyOnly: 549 },
    },
    includes: [
      'Todo lo de Web + Reservas',
      'Contenido diario (6-7 piezas/sem)',
      'Producción de video trimestral',
      'Sesión de fotos trimestral',
      'Email marketing + automatizaciones',
      'Estrategia 1:1 mensual',
      'Acceso a Clover Network',
    ],
  },
]

// ============================================================================
// SERVICIOS A LA CARTA
// ============================================================================

type AlaCarte = { name: string; price: string; description: string }

const alaCarteServices: AlaCarte[] = [
  { name: 'Landing page extra', price: '$250', description: 'Página adicional de alta conversión (útil si ya tenés una con nosotros).' },
  { name: 'Sitio web básico', price: '$600', description: 'Sitio estático de 3-5 secciones, mobile-first, sin reservas.' },
  { name: 'Sitio web con reservas', price: '$1,200', description: 'Sitio completo con sistema de reservas y panel de gestión.' },
  { name: 'Sesión de fotos profesional', price: '$120', description: '15 fotos editadas listas para redes y web.' },
  { name: 'Reel o video corto', price: '$130', description: '1 reel de 30-45 seg con música, textos y efectos.' },
  { name: 'Souvenir QR de madera', price: '$60', description: 'Souvenir con logo grabado + QR funcional.' },
  { name: 'Diseño de menú/flyer/logo', price: '$80 – $280', description: 'Diseño desde cero, entregado en múltiples formatos.' },
  { name: 'Optimización Google + TripAdvisor', price: '$90', description: 'Configuración completa con fotos, horarios y enlaces.' },
  { name: 'Estrategia de redes 30 días', price: '$90', description: 'Guía + calendario editorial para que lo ejecutes vos.' },
  { name: 'Setup de email marketing', price: '$150', description: 'Cuenta + 3 automatizaciones (bienvenida, recordatorio, reactivación).' },
]

// ============================================================================
// FAQ
// ============================================================================

const faqs = [
  {
    q: '¿Por qué empezar con una landing page y no con un sitio completo?',
    a: 'Porque una landing bien hecha vende mejor que una web entera mal pensada. Tiene un solo objetivo (captar reservas, leads o ventas), entra online en 7 días y cuesta 3-5 veces menos. Es la forma más rápida de probar que los canales funcionan antes de invertir en infraestructura más grande.',
  },
  {
    q: '¿Qué pasa si después necesito un sitio completo con reservas?',
    a: 'Se puede migrar. Si venís del plan Landing y dentro de los 6 meses querés subir a Web + Reservas, te descontamos el setup que ya pagaste. No perdés la inversión.',
  },
  {
    q: '¿Realmente entregan la landing en 7 días?',
    a: '7 días hábiles desde que nos aprobás el brief y hacés el pago inicial. Si no cumplimos el plazo por algo nuestro, te devolvemos el 100% del setup.',
  },
  {
    q: '¿Los precios son en dólares?',
    a: 'Sí, todo en USD. Aceptamos transferencia, PayPal, Wise, USDT o cripto estable. También pesos argentinos o colones costarricenses al cambio del día.',
  },
  {
    q: '¿Cuál es la diferencia entre "Setup + Mensualidad" y "Todo mensual"?',
    a: 'Setup + Mensualidad tiene pago inicial único (armado) + cuota mensual (mantenimiento). "Todo mensual" no tiene pago inicial pero la cuota mensual es más alta y hay compromiso mínimo 6 meses.',
  },
  {
    q: '¿El sitio queda a mi nombre?',
    a: 'Sí. Dominio a tu nombre, código tuyo. Si alguna vez dejás el servicio, te entregamos todo y seguís tu camino.',
  },
  {
    q: '¿Tienen garantía?',
    a: 'Sí. 30 días para pedir devolución completa del setup si no estás conforme. La mensualidad podés cancelarla cuando quieras respetando el mes en curso.',
  },
  {
    q: '¿Trabajan con negocios que no son turísticos?',
    a: 'Sí, pero la especialidad es turismo (hoteles, cabañas, tours, restaurantes, comercios en zonas de viaje). Si tu rubro es otro, charlemos y vemos si somos buen fit.',
  },
]

// ============================================================================
// HELPERS
// ============================================================================

function formatPrice(n: number) {
  return `$${n.toLocaleString('en-US')}`
}

function renderBool(value: string | boolean, positive = false) {
  if (value === true) {
    return (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="inline-block" style={{ color: positive ? 'var(--accent)' : 'var(--text-secondary)' }} aria-hidden="true">
        <path d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    )
  }
  if (value === false) {
    return (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="inline-block" style={{ color: 'var(--text-muted)' }} aria-hidden="true">
        <path d="M6 18L18 6M6 6l12 12" />
      </svg>
    )
  }
  return <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{value}</span>
}

// ============================================================================
// PAGE
// ============================================================================

export default function Planes() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('web-reservas')
  const [tier, setTier] = useState<Tier>('B')
  const [billing, setBilling] = useState<Billing>('setup')

  const currentPlan = plans.find((p) => p.id === selectedPlan)!
  const currentPrice = currentPlan.prices[tier]
  const fullPrice = currentPlan.prices.A
  const tierMeta = tierInfo[tier]

  return (
    <div>
      {/* ============================================================ */}
      {/* HERO — Landing page es la estrella                            */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-14">
        <div className="max-w-4xl animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6" style={{ background: 'var(--accent-glow)', border: '1px solid rgba(34,197,94,0.3)' }}>
            <span className="text-lg leading-none">🍬</span>
            <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
              Oferta de entrada · Lanzamiento
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-[1.05] mb-6 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Una <span style={{ color: 'var(--accent)' }}>landing page</span> que te trae clientes.<br />
            En <span style={{ color: 'var(--accent-alt)' }}>7 días</span>, sin vueltas.
          </h1>

          <p className="text-xl leading-relaxed mb-8 max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
            La forma más rápida y barata de empezar a vender online: diseño, copy de venta, formulario, hosting y mantenimiento. Todo por un precio que entra en el presupuesto de cualquier negocio.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <a
              href="#oferta-landing"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold glow-accent transition-transform hover:scale-[1.02]"
              style={{ background: 'var(--accent)', color: '#000' }}
            >
              Quiero mi landing page →
            </a>
            <a
              href="#planes-completos"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
              style={{ border: '1px solid var(--border)', color: 'var(--text-primary)', background: 'var(--surface)' }}
            >
              Ver planes más grandes
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            <span>✓ Entrega en 7 días</span>
            <span>✓ Garantía 30 días</span>
            <span>✓ Especialistas en turismo</span>
            <span>✓ Sin permanencia mínima</span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* OFERTA LANDING PAGE — La estrella                             */}
      {/* ============================================================ */}
      <section id="oferta-landing" className="max-w-6xl mx-auto px-6 pb-20 scroll-mt-20">
        <div
          className="rounded-3xl border-2 overflow-hidden relative"
          style={{
            background: 'linear-gradient(180deg, rgba(34,197,94,0.10) 0%, var(--surface) 50%)',
            borderColor: 'var(--accent)',
            boxShadow: '0 0 60px rgba(34, 197, 94, 0.18)',
          }}
        >
          {/* Ribbon */}
          <div className="absolute top-6 right-6 z-10">
            <span className="text-xs font-bold px-4 py-1.5 rounded-full tracking-wider whitespace-nowrap" style={{ background: 'var(--accent)', color: '#000' }}>
              ⭐ OFERTA ESTRELLA
            </span>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
              {/* Columna izquierda: descripción */}
              <div className="lg:col-span-3">
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--accent)' }}>
                  Plan Landing Express
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Tu página de venta, lista y online en 7 días
                </h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                  Una landing page no es un sitio web común: es una página diseñada para convertir visitantes en clientes. Un solo objetivo, una sola acción clara, y todos los elementos de venta en el lugar correcto.
                </p>

                {/* Casos de uso */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                  {landingOffer.useCases.map((uc) => (
                    <div key={uc.title} className="p-4 rounded-xl" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
                      <div className="text-2xl mb-2" aria-hidden="true">{uc.emoji}</div>
                      <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{uc.title}</div>
                      <div className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{uc.desc}</div>
                    </div>
                  ))}
                </div>

                {/* Qué incluye */}
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                  Todo esto incluido
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {landingOffer.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '3px' }} aria-hidden="true">
                        <path d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Columna derecha: precio + CTA */}
              <div className="lg:col-span-2">
                <div className="rounded-2xl p-6 md:p-8 sticky top-24" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
                  <div className="mb-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full tracking-wider" style={{ background: 'var(--accent)', color: '#000' }}>
                      -40% LANZAMIENTO
                    </span>
                  </div>

                  <div className="mb-5">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        {formatPrice(landingOffer.promoSetup)}
                      </span>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>setup</span>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      Antes <span className="line-through">{formatPrice(landingOffer.fullPriceSetup)}</span> · Pago único por el armado
                    </p>
                  </div>

                  <div className="pt-5 mb-6" style={{ borderTop: '1px solid var(--border)' }}>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        + {formatPrice(landingOffer.promoMonthly)}
                      </span>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>/mes</span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Hosting + dominio + mantenimiento + reporte
                    </p>
                  </div>

                  <Link
                    href="/contacto?plan=landing-express"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold glow-accent transition-transform hover:scale-[1.02] mb-3"
                    style={{ background: 'var(--accent)', color: '#000' }}
                  >
                    Empezar mi landing →
                  </Link>

                  <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                    Sin compromiso · Respondemos en &lt;24hs
                  </p>

                  <div className="mt-5 pt-5 flex items-center gap-2 text-xs" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: 'var(--accent-alt)', flexShrink: 0 }} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                    </svg>
                    <span><strong style={{ color: 'var(--text-secondary)' }}>Garantía 30 días:</strong> si no te gusta, devolución completa del setup.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PROCESO 5 PASOS                                               */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--accent-alt)' }}>
            Así trabajamos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Proceso claro, sin letra chica
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            5 pasos, límites definidos, fechas reales. Sin eternas idas y vueltas ni &ldquo;te aviso la semana que viene&rdquo;.
          </p>
        </div>

        <div className="space-y-4">
          {processSteps.map((step, i) => (
            <div
              key={step.n}
              className="rounded-2xl border p-6 md:p-8 flex flex-col md:flex-row gap-6 card-hover"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              {/* Número */}
              <div className="flex-shrink-0">
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-3xl md:text-4xl font-bold"
                  style={{
                    background: i % 2 === 0 ? 'var(--accent-glow)' : 'var(--accent-alt-glow)',
                    color: i % 2 === 0 ? 'var(--accent)' : 'var(--accent-alt)',
                    border: `1px solid ${i % 2 === 0 ? 'rgba(34,197,94,0.35)' : 'rgba(59,130,246,0.35)'}`,
                  }}
                >
                  {step.n}
                </div>
              </div>

              {/* Contenido */}
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {step.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {step.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {step.chips.map((chip) => (
                    <span
                      key={chip}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* COMPARATIVA INTERNA — Landing vs Web vs Eco                   */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--accent)' }}>
            ¿Landing alcanza o necesito más?
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Compará los 3 niveles
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Arrancás chico y escalás cuando tu negocio lo pida. La mayoría de los clientes empiezan con Landing y después suben.
          </p>
        </div>

        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'var(--surface)' }}>
                  <th className="text-left py-4 px-5 font-semibold" style={{ color: 'var(--text-secondary)' }}>Qué incluye</th>
                  <th className="text-center py-4 px-5 font-semibold min-w-[130px]" style={{ color: 'var(--accent)' }}>
                    Landing<br /><span className="text-xs font-normal">Express</span>
                  </th>
                  <th className="text-center py-4 px-5 font-semibold min-w-[130px]" style={{ color: 'var(--text-primary)' }}>
                    Web +<br /><span className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>Reservas</span>
                  </th>
                  <th className="text-center py-4 px-5 font-semibold min-w-[130px]" style={{ color: 'var(--text-primary)' }}>
                    Ecosistema<br /><span className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>Completo</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {internalCompare.map((row, i) => (
                  <tr key={row.label} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)', borderTop: '1px solid var(--border)' }}>
                    <td className="py-3 px-5" style={{ color: 'var(--text-secondary)' }}>{row.label}</td>
                    <td className="py-3 px-5 text-center" style={{ background: 'rgba(34,197,94,0.05)' }}>{renderBool(row.landing, true)}</td>
                    <td className="py-3 px-5 text-center">{renderBool(row.web)}</td>
                    <td className="py-3 px-5 text-center">{renderBool(row.eco)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PLANES COMPLETOS — tabs, secundarios                          */}
      {/* ============================================================ */}
      <section id="planes-completos" className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--accent-alt)' }}>
            Planes más grandes
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            ¿Te queda chica la landing?
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Si necesitás sistema de reservas propio, redes activas y estrategia continua, mirá estas 3 opciones.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6 overflow-x-auto">
          <div className="inline-flex p-1 rounded-xl border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            {plans.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPlan(p.id)}
                className="px-4 md:px-5 py-2.5 text-sm font-semibold rounded-lg transition-all whitespace-nowrap"
                style={{
                  background: selectedPlan === p.id ? 'var(--accent-alt)' : 'transparent',
                  color: selectedPlan === p.id ? '#fff' : 'var(--text-secondary)',
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles tier + billing */}
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between mb-6 flex-wrap">
          <div className="inline-flex p-1 rounded-lg border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            {(['A', 'B', 'C'] as Tier[]).map((t) => (
              <button
                key={t}
                onClick={() => setTier(t)}
                className="px-3 py-1.5 text-xs md:text-sm font-medium rounded-md transition-all"
                style={{
                  background: tier === t ? 'var(--accent)' : 'transparent',
                  color: tier === t ? '#000' : 'var(--text-secondary)',
                }}
              >
                {tierInfo[t].label}
              </button>
            ))}
          </div>

          <div className="inline-flex p-1 rounded-lg border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            <button
              onClick={() => setBilling('setup')}
              className="px-3 py-1.5 text-xs md:text-sm font-medium rounded-md transition-all"
              style={{
                background: billing === 'setup' ? 'var(--accent-alt)' : 'transparent',
                color: billing === 'setup' ? '#fff' : 'var(--text-secondary)',
              }}
            >
              Setup + Mensual
            </button>
            <button
              onClick={() => setBilling('monthly')}
              className="px-3 py-1.5 text-xs md:text-sm font-medium rounded-md transition-all"
              style={{
                background: billing === 'monthly' ? 'var(--accent-alt)' : 'transparent',
                color: billing === 'monthly' ? '#fff' : 'var(--text-secondary)',
              }}
            >
              Todo mensual
            </button>
          </div>
        </div>

        {/* Promo banner del plan seleccionado */}
        {tier !== 'A' && (
          <div
            className="rounded-xl p-4 mb-6 flex items-center gap-3 flex-wrap"
            style={{
              background: tier === 'C' ? 'rgba(234, 179, 8, 0.08)' : 'var(--accent-glow)',
              border: `1px solid ${tier === 'C' ? 'rgba(234, 179, 8, 0.3)' : 'rgba(34, 197, 94, 0.3)'}`,
            }}
          >
            <span
              className="text-xs font-bold px-3 py-1 rounded-full tracking-wider"
              style={{
                background: tier === 'C' ? '#EAB308' : 'var(--accent)',
                color: '#000',
              }}
            >
              {tierMeta.discountLabel}
            </span>
            <p className="text-sm flex-1" style={{ color: 'var(--text-primary)' }}>
              <strong>{tierMeta.badge}.</strong>{' '}
              <span style={{ color: 'var(--text-secondary)' }}>
                {tier === 'C'
                  ? 'Últimos 5 cupos con precio blindado por 12 meses.'
                  : 'Aprovechá los precios de temporada inicial. Válido hasta 30 Junio 2026.'}
              </span>
            </p>
          </div>
        )}

        {/* Plan seleccionado */}
        <div
          className="rounded-2xl border p-8 md:p-10"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Izquierda: info */}
            <div className="lg:col-span-3">
              <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{currentPlan.name}</h3>
              <p className="text-sm mb-4" style={{ color: 'var(--accent-alt)' }}>{currentPlan.tagline}</p>
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>{currentPlan.description}</p>

              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Ideal para</p>
              <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>{currentPlan.idealFor}</p>

              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>Incluye</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                {currentPlan.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: 'var(--accent-alt)', flexShrink: 0, marginTop: '3px' }} aria-hidden="true">
                      <path d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Derecha: precio */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl p-6 md:p-7" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
                {billing === 'setup' ? (
                  <>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>{formatPrice(currentPrice.setup)}</span>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>setup</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-xl font-semibold" style={{ color: 'var(--text-secondary)' }}>+ {formatPrice(currentPrice.monthly)}</span>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>/mes</span>
                    </div>
                    {tier !== 'A' && (
                      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
                        Antes: <span className="line-through">{formatPrice(fullPrice.setup)}</span> + <span className="line-through">{formatPrice(fullPrice.monthly)}/mes</span>
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>{formatPrice(currentPrice.monthlyOnly)}</span>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>/mes</span>
                    </div>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Sin pago inicial · Mínimo 6 meses</p>
                    {tier !== 'A' && (
                      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
                        Antes: <span className="line-through">{formatPrice(fullPrice.monthlyOnly)}/mes</span>
                      </p>
                    )}
                  </>
                )}

                <Link
                  href={`/contacto?plan=${currentPlan.id}&tier=${tier}&billing=${billing}`}
                  className="w-full inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold transition-all mt-4"
                  style={{ background: 'var(--accent-alt)', color: '#fff' }}
                >
                  Empezar con {currentPlan.name} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* COMPARATIVA vs ALTERNATIVAS                                   */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--accent)' }}>
            Por qué Clover
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Clover vs alternativas del mercado
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            No somos la única forma de tener una web. Pero si comparás honestamente, es probable que seamos la opción más sensata para tu negocio.
          </p>
        </div>

        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'var(--surface)' }}>
                  <th className="text-left py-4 px-5 font-semibold" style={{ color: 'var(--text-secondary)' }}>Criterio</th>
                  <th className="text-center py-4 px-5 font-semibold min-w-[120px]" style={{ color: 'var(--accent)' }}>Clover</th>
                  <th className="text-center py-4 px-5 font-semibold min-w-[120px]" style={{ color: 'var(--text-muted)' }}>Agencia tradicional</th>
                  <th className="text-center py-4 px-5 font-semibold min-w-[120px]" style={{ color: 'var(--text-muted)' }}>Freelancer</th>
                  <th className="text-center py-4 px-5 font-semibold min-w-[120px]" style={{ color: 'var(--text-muted)' }}>Hacerlo vos</th>
                </tr>
              </thead>
              <tbody>
                {externalCompare.map((row, i) => (
                  <tr key={row.label} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)', borderTop: '1px solid var(--border)' }}>
                    <td className="py-3 px-5" style={{ color: 'var(--text-secondary)' }}>{row.label}</td>
                    <td className="py-3 px-5 text-center" style={{ background: 'rgba(34,197,94,0.05)' }}>{renderBool(row.clover, true)}</td>
                    <td className="py-3 px-5 text-center">{renderBool(row.agency)}</td>
                    <td className="py-3 px-5 text-center">{renderBool(row.freelance)}</td>
                    <td className="py-3 px-5 text-center">{renderBool(row.diy)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CASO CORNERSHOT                                               */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          <div className="p-8 md:p-12" style={{ background: 'linear-gradient(135deg, var(--accent-glow) 0%, var(--surface) 60%)' }}>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="text-xs px-3 py-1 rounded-full font-semibold tracking-wider" style={{ background: 'var(--accent)', color: '#000' }}>
                CASO REAL
              </span>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Cornershot · Costa Rica</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-3xl" style={{ color: 'var(--text-primary)' }}>
              De presencia cero a lleno desde la inauguración
            </h2>
            <p className="text-lg leading-relaxed mb-10 max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
              Un restaurante costero en Costa Rica sin fotos profesionales, sin redes activas y sin reservas online. En 60 días reconstruimos la marca, producimos contenido semanal y activamos los canales. El día de la inauguración: fila en la puerta.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>Antes</p>
                <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
                  <Image src="/cornershot/sin-clover-1.png" alt="Antes de Clover" width={600} height={400} className="w-full h-auto" />
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--accent)' }}>Después</p>
                <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'rgba(34,197,94,0.3)' }}>
                  <Image src="/cornershot/con-clover-1.png" alt="Después de Clover" width={600} height={400} className="w-full h-auto" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Stat value="+2.400%" label="Alcance mensual" />
              <Stat value="+315" label="Seguidores nuevos" />
              <Stat value="100%" label="Ocupación inaugural" />
              <Stat value="60 días" label="De cero a lanzamiento" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* GARANTÍA                                                      */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-6"
          style={{
            background: 'linear-gradient(135deg, var(--accent-alt-glow) 0%, var(--surface) 70%)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
          }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(59, 130, 246, 0.15)', color: 'var(--accent-alt)' }}
          >
            <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              Garantía de 30 días, sin letra chica
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Si en los primeros 30 días no estás conforme, te devolvemos el 100% del setup. La mensualidad la cancelás cuando quieras respetando el mes en curso. Vos arriesgás $0 — nosotros arriesgamos nuestra reputación.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* A LA CARTA                                                    */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--accent-alt)' }}>
            Sin compromiso mensual
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Servicios a la carta
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Si no querés plan mensual, podés contratar servicios puntuales. Entregables claros, precio cerrado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alaCarteServices.map((s) => (
            <div
              key={s.name}
              className="flex items-start justify-between gap-4 p-5 rounded-xl border card-hover"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{s.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.description}</p>
              </div>
              <span className="text-lg font-bold whitespace-nowrap" style={{ color: 'var(--accent)' }}>{s.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FAQ                                                           */}
      {/* ============================================================ */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-3xl md:text-4xl font-bold mb-10" style={{ color: 'var(--text-primary)' }}>
          Preguntas frecuentes
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="rounded-xl border p-5 group"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <summary className="flex items-center justify-between cursor-pointer text-base font-medium list-none" style={{ color: 'var(--text-primary)' }}>
                <span>{f.q}</span>
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="transition-transform group-open:rotate-180" style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true">
                  <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </summary>
              <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--text-secondary)' }}>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* CTA FINAL                                                     */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="rounded-2xl p-10 md:p-16 text-center"
          style={{
            background: 'linear-gradient(135deg, var(--accent-glow) 0%, var(--accent-alt-glow) 100%)',
            border: '1px solid rgba(34,197,94,0.3)',
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-2xl mx-auto" style={{ color: 'var(--text-primary)' }}>
            Empezá hoy, tu landing online en 7 días
          </h2>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Charlemos 15 minutos por WhatsApp. Te cuento cómo armaríamos la tuya y qué inversión te conviene según tu negocio.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contacto?plan=landing-express"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold glow-accent"
              style={{ background: 'var(--accent)', color: '#000' }}
            >
              Empezar mi landing →
            </Link>
            <a
              href="https://wa.me/542364640332?text=Hola%20Clover!%20Quiero%20hablar%20sobre%20planes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold"
              style={{ border: '1px solid var(--border)', color: 'var(--text-primary)', background: 'var(--surface)' }}
            >
              Escribinos por WhatsApp
            </a>
          </div>
          <p className="text-xs mt-6" style={{ color: 'var(--text-muted)' }}>
            Sin compromiso · Respondemos en menos de 24hs · Atendemos en español e inglés
          </p>
        </div>
      </section>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="p-5 rounded-xl border text-center" style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
      <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: 'var(--accent)' }}>{value}</div>
      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</div>
    </div>
  )
}
