'use client'

import { useState } from 'react'
import Image from 'next/image'
import { wa, BotonPrincipal, FondoHero, CierreTarjeta } from '@/components/clover/ui'
import { useLang } from '@/lib/lang'

type Cat = 'Webs' | 'Publicidad' | 'Contenido' | 'Sistemas' | 'Marca'

type Proyecto = { src: string; w: number; h: number; cat: Cat; rubro: string; titulo: string; texto: string; tags: string[] }

const proyectos: Proyecto[] = [
  { src: '/servicios/ej-hotel.jpg', w: 1600, h: 1000, cat: 'Webs', rubro: 'Hotelería', titulo: 'Hotel boutique con reservas directas', texto: 'Sitio bilingüe con motor de reservas propio, para vender sin pagar comisiones a las plataformas.', tags: ['Diseño web', 'Reservas', 'Bilingüe'] },
  { src: '/servicios/ej-ads.jpg', w: 1600, h: 1000, cat: 'Publicidad', rubro: "Turismo y gastronomía", titulo: "Campaña de temporada en Meta Ads", texto: "Historias, feed y reels para tres negocios, con US$ 2,40 por reserva y 312 reservas en el mes.", tags: ["Meta Ads", "Creatividades", "Reels"] },
  { src: '/servicios/web-guia.jpg', w: 1440, h: 900, cat: 'Webs', rubro: 'Turismo', titulo: 'Guía turística de un destino de playa', texto: 'Más de 100 negocios en inglés y español, con buscador por categoría y contacto directo.', tags: ['Plataforma web', 'SEO', 'Bilingüe'] },
  { src: '/servicios/sis-molino-panel.jpg', w: 1600, h: 1000, cat: 'Sistemas', rubro: 'Industria', titulo: 'Plataforma para molinos harineros', texto: 'Producción, energía y eficiencia día por día, leídas directo de los equipos de la planta.', tags: ['Software a medida', 'Paneles', 'Alertas'] },
  { src: '/servicios/ej-tours.jpg', w: 1600, h: 1000, cat: 'Webs', rubro: "Turismo", titulo: "Operadora de buceo y tours", texto: "Web con experiencias, calendario de salidas y pago online en dos minutos desde el celular.", tags: ["Diseño web", "Reservas", "Pagos online"] },
  { src: '/servicios/ej-feed.jpg', w: 1600, h: 1000, cat: 'Contenido', rubro: 'Gastronomía', titulo: 'Redes para un restaurante', texto: 'Grilla, reels y piezas de campaña con una línea visual que se reconoce al instante.', tags: ['Contenido', 'Reels', 'Dirección de arte'] },
  { src: '/servicios/ej-marca2.jpg', w: 1600, h: 1000, cat: 'Marca', rubro: "Hospedaje", titulo: "Identidad para un surf house", texto: "Logo, paleta, tipografía, merch y plantillas de redes con una personalidad relajada y reconocible.", tags: ["Branding", "Merch", "Redes"] },
  { src: '/servicios/ads-campanas2.jpg', w: 820, h: 512, cat: 'Publicidad', rubro: 'Real estate · EE. UU.', titulo: 'Campañas de Meta Ads', texto: '14,51% de CTR y US$ 0,06 por clic: la campaña con mejor rendimiento de toda la cuenta.', tags: ['Meta Ads', 'Segmentación', 'Pruebas A/B'] },
  { src: '/servicios/ej-panel.jpg', w: 1600, h: 1000, cat: 'Sistemas', rubro: "Turismo", titulo: "Panel de reservas para tours", texto: "Ocupación de cada salida, guías, ingresos y canales de venta, en tiempo real.", tags: ["Software a medida", "Reservas", "Dashboard"] },
  { src: '/servicios/ej-tienda.jpg', w: 1600, h: 1000, cat: 'Webs', rubro: 'Cosmética', titulo: 'Tienda online de cosmética natural', texto: 'E-commerce con catálogo, reseñas, carrito y envíos, pensado para vender desde el celular.', tags: ['E-commerce', 'Diseño web', 'Pagos online'] },
  { src: '/servicios/ej-google.jpg', w: 1600, h: 1000, cat: 'Contenido', rubro: "Gastronomía", titulo: "Ficha de Google y reseñas", texto: "4,9 estrellas, +340 reseñas nuevas y cada una respondida. El restaurante que aparece primero en el mapa.", tags: ["Google Business", "Reseñas", "Reputación"] },
  { src: '/servicios/ej-marca.jpg', w: 1600, h: 1000, cat: 'Marca', rubro: 'Cafetería', titulo: 'Identidad para un café de especialidad', texto: 'Logo, paleta, tipografías y aplicaciones en el local y el packaging.', tags: ['Branding', 'Logo', 'Packaging'] },
  { src: '/servicios/sis-pesaje-noche.jpg', w: 1600, h: 1000, cat: 'Sistemas', rubro: 'Agro', titulo: 'Balanza de camiones sin operario', texto: 'Peso en vivo, foto del camión y lectura de patente, con el historial de cada pesada.', tags: ['Software a medida', 'Cámaras', 'Automatización'] },
  { src: '/servicios/ej-alquiler.jpg', w: 1600, h: 1000, cat: 'Webs', rubro: "Alquileres temporarios", titulo: "Alquileres frente al mar", texto: "Buscador por fechas, fichas de cada propiedad y reserva directa sin comisiones de plataformas.", tags: ["Diseño web", "Reservas", "SEO"] },
  { src: '/servicios/ej-dash.jpg', w: 1600, h: 1000, cat: 'Sistemas', rubro: 'Retail', titulo: 'Panel de ventas para una cadena de locales', texto: 'Facturación, ranking de sucursales, stock crítico y alertas en una sola pantalla.', tags: ['Dashboard', 'Datos', 'Integraciones'] },
  { src: '/servicios/ej-reporte.jpg', w: 1600, h: 1000, cat: 'Publicidad', rubro: "Gastronomía", titulo: "Informe mensual de resultados", texto: "Cada mes, qué trajo la publicidad: reservas, costo por reserva, retorno y el plan para el mes siguiente.", tags: ["Medición", "Informes", "Estrategia"] },
  { src: '/servicios/web-surf.jpg', w: 1440, h: 900, cat: 'Webs', rubro: 'Turismo', titulo: 'Escuela de surf', texto: 'Web en tres idiomas con clases, precios y reserva directa por WhatsApp.', tags: ['Diseño web', 'Multilenguaje', 'WhatsApp'] },
  { src: '/servicios/ej-turnos.jpg', w: 1600, h: 1000, cat: 'Sistemas', rubro: 'Bienestar', titulo: 'App de turnos para un spa', texto: 'Reserva online 24 h, seña para evitar ausencias y recordatorios automáticos por WhatsApp.', tags: ['App', 'Turnos', 'Automatización'] },
  { src: '/servicios/ads-formatos.jpg', w: 930, h: 581, cat: 'Contenido', rubro: 'Gastronomía', titulo: 'Redes de un bar, desde cero', texto: '80,8 mil visualizaciones en 84 días, 71,5 mil solo en reels. Todo orgánico.', tags: ['Redes', 'Reels', 'Eventos'] },
  { src: '/servicios/web-catalogo.jpg', w: 1600, h: 1000, cat: 'Webs', rubro: 'Equipamiento comercial', titulo: 'Catálogo con pedido por WhatsApp', texto: 'Productos por rubro, buscador y consulta directa al vendedor con un toque.', tags: ['Catálogo', 'WhatsApp', 'Medición'] },
  { src: '/servicios/carteles.jpg', w: 1536, h: 960, cat: 'Marca', rubro: 'Salud', titulo: 'Carteles de reseñas con NFC', texto: 'Tres modelos en acrílico: el cliente acerca el celular y deja su reseña en Google.', tags: ['Diseño', 'NFC', 'Reputación'] },
]


// Traducción al inglés, en el mismo orden que `proyectos`
const EN: Array<[string, string, string, string[]]> = [
  ['Hospitality', 'Boutique hotel with direct bookings', 'Bilingual website with its own booking engine, to sell without paying platform commissions.', ['Web design', 'Bookings', 'Bilingual']],
  ["Tourism & food", "Seasonal Meta Ads campaign", "Stories, feed and reels for three businesses: US$ 2.40 per booking and 312 bookings in a month.", ["Meta Ads", "Creatives", "Reels"]],
  ['Tourism', 'Travel guide for a beach destination', '100+ businesses in English and Spanish, with category search and direct contact.', ['Web platform', 'SEO', 'Bilingual']],
  ['Industry', 'Platform for flour mills', 'Daily production, energy and efficiency, read straight from the plant’s equipment.', ['Custom software', 'Dashboards', 'Alerts']],
  ["Tourism", "Dive & tour operator", "Website with experiences, departure calendar and two-minute mobile checkout.", ["Web design", "Bookings", "Online payments"]],
  ['Food & beverage', 'Social media for a restaurant', 'Grid, reels and campaign pieces with a visual style you recognize instantly.', ['Content', 'Reels', 'Art direction']],
  ["Hospitality", "Identity for a surf house", "Logo, palette, typography, merch and social templates with a laid-back, recognizable personality.", ["Branding", "Merch", "Social"]],
  ['Real estate · USA', 'Meta Ads campaigns', '14.51% CTR at US$ 0.06 per click: the best-performing campaign in the whole account.', ['Meta Ads', 'Targeting', 'A/B testing']],
  ["Tourism", "Booking dashboard for tours", "Occupancy per departure, guides, revenue and sales channels in real time.", ["Custom software", "Bookings", "Dashboard"]],
  ['Beauty', 'Online store for natural cosmetics', 'E-commerce with catalog, reviews, cart and shipping, built to sell on mobile.', ['E-commerce', 'Web design', 'Online payments']],
  ["Food & beverage", "Google listing & reviews", "4.9 stars, 340+ new reviews, every one answered. The restaurant that shows up first on the map.", ["Google Business", "Reviews", "Reputation"]],
  ['Coffee shop', 'Identity for a specialty coffee brand', 'Logo, color palette, typography and applications in-store and on packaging.', ['Branding', 'Logo', 'Packaging']],
  ['Agriculture', 'Unattended truck scale', 'Live weight, truck photo and license plate reading, with the history of every weighing.', ['Custom software', 'Cameras', 'Automation']],
  ["Vacation rentals", "Beachfront vacation rentals", "Date search, property listings and direct bookings with no platform fees.", ["Web design", "Bookings", "SEO"]],
  ['Retail', 'Sales dashboard for a store chain', 'Revenue, branch ranking, low stock and alerts on a single screen.', ['Dashboard', 'Data', 'Integrations']],
  ["Food & beverage", "Monthly results report", "Every month, what advertising brought in: bookings, cost per booking, return and next month’s plan.", ["Analytics", "Reporting", "Strategy"]],
  ['Tourism', 'Surf school', 'Website in three languages with lessons, prices and direct WhatsApp booking.', ['Web design', 'Multilingual', 'WhatsApp']],
  ['Wellness', 'Booking app for a spa', '24/7 online booking, deposits to prevent no-shows and automatic WhatsApp reminders.', ['App', 'Bookings', 'Automation']],
  ['Food & beverage', 'A bar’s social media, from scratch', '80.8K views in 84 days, 71.5K from reels alone. All organic.', ['Social media', 'Reels', 'Events']],
  ['Commercial equipment', 'Catalog with WhatsApp ordering', 'Products by category, search and one-tap contact with the sales team.', ['Catalog', 'WhatsApp', 'Analytics']],
  ['Healthcare', 'NFC review stands', 'Three acrylic models: customers tap their phone and leave a Google review.', ['Design', 'NFC', 'Reputation']],
]

const CAT_EN: Record<Cat, string> = { Webs: 'Websites', Publicidad: 'Advertising', Contenido: 'Content', Sistemas: 'Software', Marca: 'Branding' }

const T = {
  es: { todos: 'Todos', h1a: 'Proyectos que ', h1b: 'hablan por nosotros.', bajada: 'Webs, campañas, contenido, marcas y software para negocios de distintos rubros y países.', filtrar: 'Filtrar proyectos', cieTitulo: '¿Tu negocio es el próximo proyecto?', cieTexto: 'Contanos qué necesitás y te decimos cómo lo encararíamos.', cieWa: 'Hola Clover! Vi su portfolio y quiero hablar sobre mi negocio.', cieBoton: 'Hablar por WhatsApp' },
  en: { todos: 'All', h1a: 'Work that ', h1b: 'speaks for itself.', bajada: 'Websites, campaigns, content, brands and software for businesses across industries and countries.', filtrar: 'Filter projects', cieTitulo: 'Is your business the next project?', cieTexto: 'Tell us what you need and we’ll tell you how we’d approach it.', cieWa: 'Hi Clover! I saw your portfolio and I’d like to talk about my business.', cieBoton: 'Chat on WhatsApp' },
}

const filtros: Array<'Todos' | Cat> = ['Todos', 'Webs', 'Publicidad', 'Contenido', 'Sistemas', 'Marca']

export default function Portfolio() {
  const lang = useLang()
  const t = T[lang]
  const en = lang === 'en'
  const [filtro, setFiltro] = useState<'Todos' | Cat>('Todos')
  const todos = proyectos.map((p, k) => (en ? { ...p, rubro: EN[k][0], titulo: EN[k][1], texto: EN[k][2], tags: EN[k][3] } : p))
  const lista = filtro === 'Todos' ? todos : todos.filter((p) => p.cat === filtro)
  const nombreCat = (c: 'Todos' | Cat) => (c === 'Todos' ? t.todos : en ? CAT_EN[c] : c)

  return (
    <div className="overflow-x-hidden">
      <section className="relative overflow-hidden">
        <FondoHero lado="centro" />
        <div className="relative mx-auto max-w-6xl px-4 pb-6 pt-14 sm:px-6 lg:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>Portfolio</p>
          <h1 className="mt-4 max-w-4xl text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            {t.h1a}<span style={{ color: 'var(--accent)' }}>{t.h1b}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.bajada}
          </p>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label={t.filtrar}>
            {filtros.map((f) => {
              const on = f === filtro
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFiltro(f)}
                  className="rounded-full border px-5 py-2 text-sm font-semibold transition-colors hover:text-[var(--text-primary)]"
                  style={{
                    borderColor: on ? 'var(--accent)' : 'var(--border)',
                    background: on ? 'rgba(92,173,68,0.14)' : 'transparent',
                    color: on ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {nombreCat(f)}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {lista.map((p, k) => {
            const grande = k % 5 === 0
            return (
              <article
                key={p.src}
                className={`group overflow-hidden rounded-2xl border transition-colors hover:border-[var(--accent)] ${grande ? 'md:col-span-2 lg:grid lg:grid-cols-[1.45fr_1fr] lg:items-center' : ''}`}
                style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
              >
                <div className="relative aspect-[16/10] overflow-hidden" style={{ background: 'var(--bg)' }}>
                  <Image
                    src={p.src}
                    alt={p.titulo}
                    fill
                    sizes={grande ? '(max-width: 1024px) 100vw, 680px' : '(max-width: 768px) 100vw, 560px'}
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className={grande ? 'p-6 lg:p-10' : 'p-6'}>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>{nombreCat(p.cat)} · {p.rubro}</p>
                  <h2 className={`mt-2 font-bold ${grande ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>{p.titulo}</h2>
                  <p className="mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{p.texto}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((x) => (
                      <li key={x} className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)' }}>{x}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <CierreTarjeta titulo={t.cieTitulo} texto={t.cieTexto}>
        <BotonPrincipal href={wa(t.cieWa)} externo>{t.cieBoton}</BotonPrincipal>
      </CierreTarjeta>
    </div>
  )
}
