'use client'

import { useState } from 'react'
import Image from 'next/image'
import { wa, Icono, Svg, BotonPrincipal, Galeria, FondoHero, CierreTarjeta, botonBorde, Contador, PanelSeguridad, useVisible, type Foto } from '@/components/clover/ui'
import { useLang, type Lang } from '@/lib/lang'

type Servicio = {
  id: string
  rubro: string
  titulo: string
  texto: string
  incluye: string[]
  precio: string
  fotos: Foto[]
}

const IMG = {
  ads1: { src: '/servicios/ads-campanas2.jpg', w: 820, h: 512 },
  ads2: { src: '/servicios/ads-perfil.jpg', w: 757, h: 473 },
  ads3: { src: '/servicios/ads-formatos.jpg', w: 930, h: 581 },
  web1: { src: '/servicios/web-guia.jpg', w: 1440, h: 900 },
  web2: { src: '/servicios/web-guia-categorias.jpg', w: 1600, h: 1000 },
  web3: { src: '/servicios/web-surf.jpg', w: 1440, h: 900 },
  web4: { src: '/servicios/web-catalogo.jpg', w: 1600, h: 1000 },
  sis1: { src: '/servicios/sis-molino-panel.jpg', w: 1600, h: 1000 },
  sis2: { src: '/servicios/sis-molino-eficiencia.jpg', w: 1600, h: 1000 },
  sis3: { src: '/servicios/sis-pesaje-noche.jpg', w: 1600, h: 1000 },
  sis4: { src: '/servicios/sis-pesaje-dia.jpg', w: 1600, h: 1000 },
  pre1: { src: '/servicios/carteles.jpg', w: 1536, h: 960 },
  ej: (n: string) => ({ src: `/servicios/ej-${n}.jpg`, w: 1600, h: 1000 }),
}

const SERVICIOS: Record<Lang, Servicio[]> = {
  es: [
    {
      id: 'publicidad',
      rubro: 'Crecimiento',
      titulo: 'Publicidad en Facebook e Instagram',
      texto: 'Campañas armadas para traerte consultas y ventas, no solo likes. Probamos, medimos y movemos la plata a lo que funciona.',
      incluye: ['Estrategia y segmentación', 'Anuncios y pruebas A/B', 'Informe con lo que trae cada peso'],
      precio: 'desde US$ 250 / mes',
      fotos: [
        { ...IMG.ej('ads'), alt: 'Anuncios de Meta en formato historia, feed y reel con sus métricas', pie: 'Campaña de temporada · historias, feed y reels para turismo y gastronomía, con costo por reserva de US$ 2,40' },
        { ...IMG.ej('reporte'), alt: 'Informe mensual de resultados de publicidad', pie: 'Informe mensual · reservas, costo por reserva, retorno y qué hacemos el mes que viene' },
        { ...IMG.ads1, alt: 'Tabla de campañas de Meta Ads con nuestra campaña marcada en verde', pie: 'Cuenta de bienes raíces en EE. UU. · nuestra campaña (en verde) logró 14,51% de CTR y US$ 0,06 por clic: el mejor CTR de las 20 campañas de la cuenta' },
        { ...IMG.ads2, alt: 'Métricas de Instagram del 1 al 13 de noviembre: visitas al perfil y clics en alza', pie: 'Misma cuenta, 1 al 13 de nov. · al lanzar la campaña, las visitas al perfil subieron 892% frente a las dos semanas anteriores y los clics en el enlace pasaron de 0 a 1,1 mil' },
        { ...IMG.ads3, alt: 'Formatos del mejor contenido de un bar: reels, enlaces y fotos', pie: 'Bar en Costa Rica · 1 feb. al 25 abr. 2025 · 71,5 mil visualizaciones solo en reels, todo orgánico' },
      ],
    },
    {
      id: 'webs',
      rubro: 'Presencia',
      titulo: 'Webs que venden y miden',
      texto: 'Sitios, catálogos y páginas de reserva, rápidos en el celular y con pedido directo por WhatsApp. Con nuestro contador propio sabés cuántas visitas y consultas te traen, y cada mes recibís un reporte.',
      incluye: ['Diseño a medida, en varios idiomas', 'Catálogos y reservas por WhatsApp', 'Contador de visitas y reporte mensual'],
      precio: 'a medida',
      fotos: [
        { ...IMG.web1, alt: 'Guía turística de Sámara, Costa Rica', pie: 'Guía turística · Sámara, Costa Rica · más de 100 negocios, en inglés y español' },
        { ...IMG.ej('tours'), alt: 'Web de una operadora de buceo con reserva y pago online', pie: 'Operadora de buceo y tours · reserva con calendario, horarios y pago online desde el celular' },
        { ...IMG.ej('alquiler'), alt: 'Web de alquileres temporarios frente al mar', pie: 'Alquileres temporarios · reserva directa sin comisiones de plataformas' },
        { ...IMG.web2, alt: 'Categorías de la guía: comer, alojarse, surf, experiencias', pie: 'Guía turística · cada rubro con su sección y sus fichas de negocios' },
        { ...IMG.web3, alt: 'Web de una escuela de surf en Costa Rica', pie: 'Escuela de surf · Costa Rica · web en tres idiomas' },
        { ...IMG.web4, alt: 'Catálogo de productos con pedido por WhatsApp', pie: 'Empresa industrial · Argentina · catálogo de 38 productos con pedido por WhatsApp' },
      ],
    },
    {
      id: 'sistemas',
      rubro: 'Tecnología',
      titulo: 'Sistemas a medida',
      texto: 'Software que hace solo lo que hoy tu equipo hace a mano. Plataformas que leen los datos de tu operación y te avisan cuando algo anda mal, balanzas que pesan sin operario y automatizaciones de WhatsApp.',
      incluye: ['Paneles con los datos de tu operación', 'Alertas automáticas', 'Integración con equipos y sistemas que ya usás'],
      precio: 'desde US$ 1.500',
      fotos: [
        { ...IMG.sis1, alt: 'Panel de un molino harinero con producción y consumo de energía por día', pie: 'Molinos harineros · producción y energía día por día, con los indicadores del período' },
        { ...IMG.ej('panel'), alt: 'Panel de reservas de una operadora de tours con ocupación por día', pie: 'Operadora de tours · reservas del día, ocupación de cada salida, ingresos y canales de venta' },
        { ...IMG.sis2, alt: 'Gráfico de eficiencia diaria: verde mejor que el promedio, rojo peor', pie: 'Molinos harineros · eficiencia de cada día: en verde los mejores, en rojo los que gastaron de más' },
        { ...IMG.sis3, alt: 'Plataforma de pesaje sin operario: peso en vivo y foto del camión con su patente', pie: 'Pesaje sin operario · peso en vivo, foto del camión y patente leída por la cámara (en desarrollo)' },
        { ...IMG.sis4, alt: 'Panel de pesaje en modo claro con pesadas y camiones del día', pie: 'Pesaje sin operario · pesadas del día, camiones que llegaron y alertas de pesadas dudosas' },
      ],
    },
    {
      id: 'presencia',
      rubro: 'Reputación',
      titulo: 'Presencia y reputación digital',
      texto: 'Ordenamos todo lo que hace que te encuentren y te elijan: tus perfiles, tu ficha de Google, tus reseñas y lo que publicás.',
      incluye: ['Gestión y planificación de tus redes', 'Meta Business Suite y WhatsApp Business configurados', 'Ficha de Google optimizada', 'Carteles NFC para pedir reseñas, con cada escaneo medido'],
      precio: 'A medida',
      fotos: [
        { ...IMG.ej('google'), alt: 'Ficha de Google de un restaurante con 4,9 estrellas y reseñas respondidas', pie: 'Restaurante · ficha de Google optimizada: 4,9 estrellas, +340 reseñas nuevas y respuestas a cada una' },
        { ...IMG.pre1, alt: 'Tres modelos de cartel de reseñas con NFC y QR', pie: 'Laboratorio · Argentina · carteles de reseñas en tres modelos' },
        { ...IMG.ej('feed'), alt: 'Grilla de Instagram de un restaurante', pie: 'Restaurante · grilla, reels y piezas con una línea visual propia' },
        { ...IMG.ej('marca2'), alt: 'Identidad de marca para un surf house', pie: 'Surf house · logo, paleta, tipografía, merch y plantillas para redes' },
      ],
    },
  ],
  en: [
    {
      id: 'publicidad',
      rubro: 'Growth',
      titulo: 'Facebook & Instagram advertising',
      texto: 'Campaigns built to bring you inquiries and sales, not just likes. We test, measure and move the budget to what works.',
      incluye: ['Strategy and targeting', 'Ads and A/B testing', 'Reports showing what every dollar brings in'],
      precio: 'from US$ 250 / month',
      fotos: [
        { ...IMG.ej('ads'), alt: 'Meta ads in story, feed and reel formats with their metrics', pie: 'Seasonal campaign · stories, feed and reels for tourism and restaurants, at US$ 2.40 per booking' },
        { ...IMG.ej('reporte'), alt: 'Monthly advertising results report', pie: 'Monthly report · bookings, cost per booking, return and next month’s plan' },
        { ...IMG.ads1, alt: 'Meta Ads campaign table with our campaign highlighted in green', pie: 'US real estate account · our campaign (in green) reached a 14.51% CTR at US$ 0.06 per click, the best CTR of the account’s 20 campaigns' },
        { ...IMG.ads2, alt: 'Instagram metrics Nov 1 to 13: profile visits and link clicks rising', pie: 'Same account, Nov 1 to 13 · after launch, profile visits grew 892% vs. the previous two weeks and link clicks went from 0 to 1.1K' },
        { ...IMG.ads3, alt: 'Top content formats for a bar: reels, links and photos', pie: 'Bar in Costa Rica · Feb 1 to Apr 25, 2025 · 71.5K views from reels alone, all organic' },
      ],
    },
    {
      id: 'webs',
      rubro: 'Presence',
      titulo: 'Websites that sell and measure',
      texto: 'Websites, catalogs and booking pages, fast on mobile and with direct WhatsApp ordering. Our own visitor counter shows how many visits and inquiries they bring, with a monthly report.',
      incluye: ['Custom design, multilingual', 'Catalogs and bookings via WhatsApp', 'Visitor counter and monthly report'],
      precio: 'custom quote',
      fotos: [
        { ...IMG.web1, alt: 'Travel guide for Sámara, Costa Rica', pie: 'Travel guide · Sámara, Costa Rica · 100+ businesses, in English and Spanish' },
        { ...IMG.ej('tours'), alt: 'Dive operator website with online booking and payment', pie: 'Dive & tour operator · calendar booking, time slots and mobile payments' },
        { ...IMG.ej('alquiler'), alt: 'Beachfront vacation rental website', pie: 'Vacation rentals · direct bookings with no platform fees' },
        { ...IMG.web2, alt: 'Guide categories: eat, stay, surf, experiences', pie: 'Travel guide · every category with its own section and business listings' },
        { ...IMG.web3, alt: 'Website for a surf school in Costa Rica', pie: 'Surf school · Costa Rica · website in three languages' },
        { ...IMG.web4, alt: 'Product catalog with WhatsApp ordering', pie: 'Industrial company · Argentina · 38-product catalog with WhatsApp ordering' },
      ],
    },
    {
      id: 'sistemas',
      rubro: 'Technology',
      titulo: 'Custom software',
      texto: 'Software that does on its own what your team does by hand today. Platforms that read your operation’s data and alert you when something’s off, unattended truck scales and WhatsApp automations.',
      incluye: ['Dashboards with your operation’s data', 'Automatic alerts', 'Integration with the equipment and systems you already use'],
      precio: 'from US$ 1,500',
      fotos: [
        { ...IMG.sis1, alt: 'Flour mill dashboard with daily production and energy use', pie: 'Flour mills · daily production and energy, with the period’s key indicators' },
        { ...IMG.ej('panel'), alt: 'Tour operator booking dashboard with daily occupancy', pie: 'Tour operator · today’s bookings, occupancy per departure, revenue and sales channels' },
        { ...IMG.sis2, alt: 'Daily efficiency chart: green better than average, red worse', pie: 'Flour mills · efficiency per day: best days in green, overspending days in red' },
        { ...IMG.sis3, alt: 'Unattended weighing platform: live weight and truck photo with license plate', pie: 'Unattended weighing · live weight, truck photo and camera-read license plate' },
        { ...IMG.sis4, alt: 'Weighing dashboard in light mode with today’s weighings and trucks', pie: 'Unattended weighing · today’s weighings, arriving trucks and alerts on suspicious readings' },
      ],
    },
    {
      id: 'presencia',
      rubro: 'Reputation',
      titulo: 'Online presence & reputation',
      texto: 'We organize everything that makes customers find you and choose you: your profiles, your Google listing, your reviews and what you post.',
      incluye: ['Social media management and planning', 'Meta Business Suite and WhatsApp Business set up', 'Optimized Google Business Profile', 'NFC review stands, with every scan tracked'],
      precio: 'custom quote',
      fotos: [
        { ...IMG.ej('google'), alt: 'Restaurant Google listing with 4.9 stars and answered reviews', pie: 'Restaurant · optimized Google listing: 4.9 stars, 340+ new reviews, every one answered' },
        { ...IMG.pre1, alt: 'Three NFC and QR review stand models', pie: 'Laboratory · Argentina · review stands in three models' },
        { ...IMG.ej('feed'), alt: 'Restaurant Instagram grid', pie: 'Restaurant · grid, reels and posts with a distinctive visual style' },
        { ...IMG.ej('marca2'), alt: 'Brand identity for a surf house', pie: 'Surf house · logo, palette, typography, merch and social templates' },
      ],
    },
  ],
}

const T = {
  es: {
    h1a: 'Hacemos que tu negocio ', h1b: 'venda más', h1c: ' en internet.',
    bajada: 'Publicidad en Meta, webs que miden cada consulta, sistemas a medida y seguridad digital. Un solo equipo, y hablás directo con quien hace el trabajo.',
    armar: 'Armá tu propuesta', verRes: 'Ver resultados',
    heroAlt: 'Guía turística de Sámara, Costa Rica, diseñada por Clover', heroPie: 'Webs, guías y reservas online diseñadas por Clover',
    accesos: ['Publicidad', 'Webs', 'Sistemas', 'Presencia'],
    numeros: [
      ['80,8 mil', 'visualizaciones orgánicas en Facebook para un bar en menos de 3 meses, sin pagar anuncios'],
      ['14,5%', 'de CTR en una campaña de Meta Ads, el mejor de las 20 campañas de esa cuenta'],
      ['13', 'negocios atendidos en Costa Rica: turismo, gastronomía, deporte y más'],
    ],
    listaTitulo: 'Servicios',
    consultar: 'Consultar por WhatsApp', meInteresa: 'Hola Clover! Me interesa: ',
    casoEt: 'Caso real', casoTitulo: 'De una cuenta nueva a 80,8 mil visualizaciones en 84 días',
    casoTexto: 'Un bar en Costa Rica. Abrimos su Instagram desde cero y manejamos todo el contenido, sin pagar un solo anuncio.',
    casoStats: [['80,8 mil', 'visualizaciones'], ['100%', 'orgánico'], ['US$ 0', 'en anuncios'], ['84', 'días']],
    casoCurva: 'Visualizaciones acumuladas', casoMeses: ['1 feb.', '1 mar.', '1 abr.', '25 abr.'],
    casoHitos: ['Primer reel viral', '50 mil'],
    casoFormatos: 'Qué movió el crecimiento', casoFmt: [['Reels', 71539], ['Enlaces', 3871], ['Fotos', 3675], ['Carruseles', 1724]] as [string, number][],
    casoFmtPie: '31 reels publicados. El 88% de las visualizaciones vino de ese formato.',
    casoFuente: 'Datos de Meta Business Suite · 1 feb. al 25 abr. 2025', casoCaptura: 'Ver captura original',
    segEt: 'Seguridad digital', segTitulo: 'Tus cuentas son parte de tu negocio. Las cuidamos.',
    segTexto: 'Si te hackearon, te bloquearon o perdiste el acceso, trabajamos solo por los canales oficiales de cada plataforma. Primero evaluamos tu caso y te decimos la verdad antes de cobrar.',
    segWa: 'Hola Clover! Tengo un problema con una cuenta y necesito ayuda.', segBoton: 'Contanos tu caso',
    seguridad: [
      ['Recuperación de cuentas', 'Instagram, Facebook, WhatsApp Business y correo: hackeadas, deshabilitadas o sin acceso.'],
      ['Cuentas publicitarias', 'Suspensiones de anuncios y del administrador comercial, por los canales oficiales.'],
      ['Blindaje de accesos', 'Verificación en dos pasos, correos y teléfonos al día y permisos del equipo ordenados.'],
    ],
    comoTitulo: 'Cómo trabajamos',
    como: [
      ['Hablás directo', 'Con quien hace el trabajo, por WhatsApp. Sin intermediarios ni call centers.'],
      ['Todo se mide', 'Cada mes te mostramos números: visitas, consultas, costo por resultado.'],
      ['Plan a tu medida', 'No vendemos paquetes cerrados: armamos el plan según tu punto de partida y tu objetivo.'],
      ['Remoto', 'Trabajamos con negocios de todo el mundo, en español o inglés.'],
    ],
    arTitulo: 'Armá tu propuesta', arTexto: 'Elegí lo que necesitás y cuánto querés invertir. Te respondemos por WhatsApp con un plan a medida.',
    ar1: '1. ¿Qué necesitás?', ar2: '2. ¿Cuánto querés invertir?', ar3: '3. Tu negocio (opcional)',
    opciones: ['Publicidad en Meta', 'Web o catálogo', 'Sistema a medida', 'Presencia y reseñas', 'Seguridad / recuperar una cuenta', 'Todavía no sé, quiero asesoramiento'],
    monedaL: 'Moneda', montoL: 'Monto', periodoL: 'Período', periodos: ['por mes', 'en total'],
    negocioPh: 'Nombre o @ de Instagram', pedir: 'Pedir mi propuesta', elegi: 'Elegí al menos una opción.',
    msg: (e: string[], m: string, mon: string, per: string, neg: string) =>
      `Hola Clover! Quiero una propuesta.\nMe interesa: ${e.join(', ')}.\n` + (m ? `Presupuesto: ${mon} ${m} ${per}.\n` : '') + (neg ? `Mi negocio: ${neg}.` : ''),
    cieTitulo: '¿Tu negocio es el próximo caso?', cieTexto: 'Mandanos tu Instagram o tu web y te respondemos con un audio diciéndote qué cambiaríamos primero.',
    cieWa: 'Hola Clover! Quiero que miren mi negocio: ', cieBoton: 'Pedir mi diagnóstico',
  },
  en: {
    h1a: 'We help your business ', h1b: 'sell more', h1c: ' online.',
    bajada: 'Meta advertising, websites that track every inquiry, custom software and digital security. One team, and you talk directly to the people doing the work.',
    armar: 'Build your proposal', verRes: 'See results',
    heroAlt: 'Travel guide for Sámara, Costa Rica, designed by Clover', heroPie: 'Websites, guides and online booking designed by Clover',
    accesos: ['Advertising', 'Websites', 'Software', 'Presence'],
    numeros: [
      ['80.8K', 'organic Facebook views for a bar in under 3 months, without paid ads'],
      ['14.5%', 'CTR on a Meta Ads campaign, the best of all 20 campaigns in that account'],
      ['13', 'businesses served in Costa Rica: tourism, hospitality, sports and more'],
    ],
    listaTitulo: 'Services',
    consultar: 'Ask on WhatsApp', meInteresa: 'Hi Clover! I’m interested in: ',
    casoEt: 'Case study', casoTitulo: 'From a brand-new account to 80.8K views in 84 days',
    casoTexto: 'A bar in Costa Rica. We launched their Instagram from scratch and ran all the content without spending a dollar on ads.',
    casoStats: [['80.8K', 'views'], ['100%', 'organic'], ['US$ 0', 'on ads'], ['84', 'days']],
    casoCurva: 'Cumulative views', casoMeses: ['Feb 1', 'Mar 1', 'Apr 1', 'Apr 25'],
    casoHitos: ['First viral reel', '50K'],
    casoFormatos: 'What drove the growth', casoFmt: [['Reels', 71539], ['Links', 3871], ['Photos', 3675], ['Carousels', 1724]] as [string, number][],
    casoFmtPie: '31 reels published. 88% of all views came from that format.',
    casoFuente: 'Data from Meta Business Suite · Feb 1 to Apr 25, 2025', casoCaptura: 'See original screenshot',
    segEt: 'Digital security', segTitulo: 'Your accounts are part of your business. We protect them.',
    segTexto: 'If you were hacked, locked out or lost access, we work only through each platform’s official channels. We assess your case first and tell you the truth before charging anything.',
    segWa: 'Hi Clover! I have a problem with an account and need help.', segBoton: 'Tell us your case',
    seguridad: [
      ['Account recovery', 'Instagram, Facebook, WhatsApp Business and email: hacked, disabled or locked out.'],
      ['Ad accounts', 'Ad and Business Manager suspensions, handled through official channels.'],
      ['Access hardening', 'Two-factor authentication, up-to-date emails and phones, and clean team permissions.'],
    ],
    comoTitulo: 'How we work',
    como: [
      ['Direct contact', 'With the people doing the work, on WhatsApp. No middlemen, no call centers.'],
      ['Everything is measured', 'Every month we show you the numbers: visits, inquiries, cost per result.'],
      ['A plan that fits', 'No fixed packages: we build the plan around where you are and where you want to go.'],
      ['Remote', 'We work with businesses all over the world, in English or Spanish.'],
    ],
    arTitulo: 'Build your proposal', arTexto: 'Pick what you need and how much you want to invest. We’ll reply on WhatsApp with a tailored plan.',
    ar1: '1. What do you need?', ar2: '2. How much do you want to invest?', ar3: '3. Your business (optional)',
    opciones: ['Meta advertising', 'Website or catalog', 'Custom software', 'Presence & reviews', 'Security / account recovery', 'Not sure yet, I want advice'],
    monedaL: 'Currency', montoL: 'Amount', periodoL: 'Period', periodos: ['per month', 'in total'],
    negocioPh: 'Business name or Instagram @', pedir: 'Get my proposal', elegi: 'Pick at least one option.',
    msg: (e: string[], m: string, mon: string, per: string, neg: string) =>
      `Hi Clover! I’d like a proposal.\nI’m interested in: ${e.join(', ')}.\n` + (m ? `Budget: ${mon} ${m} ${per}.\n` : '') + (neg ? `My business: ${neg}.` : ''),
    cieTitulo: 'Is your business the next case study?', cieTexto: 'Send us your Instagram or website and we’ll reply with a voice note telling you what we’d change first.',
    cieWa: 'Hi Clover! I’d like you to take a look at my business: ', cieBoton: 'Get my free review',
  },
}

type Tx = (typeof T)['es']

const anclas = ['publicidad', 'webs', 'sistemas', 'presencia']
const iconos = [Icono.megafono, Icono.web, Icono.sistema, Icono.estrella]

function Hero({ t }: { t: Tx }) {
  return (
    <section className="relative overflow-hidden">
      <FondoHero />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-14 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-20 lg:pt-20">
        <div>
          <h1 className="text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            {t.h1a}<span style={{ color: 'var(--accent)' }}>{t.h1b}</span>{t.h1c}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.bajada}</p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
            <BotonPrincipal href="#propuesta">{t.armar}</BotonPrincipal>
            <a href="#resultados" className={botonBorde} style={{ borderColor: 'var(--border)' }}>
              {t.verRes}
            </a>
          </div>
        </div>
        <figure>
          <div className="relative mx-auto aspect-[16/12] w-full max-w-[560px]">
            {[
              { src: '/servicios/ej-hotel.jpg', cls: 'left-[2%] top-[0%] w-[62%] -rotate-6 opacity-80' },
              { src: '/servicios/web-surf.jpg', cls: 'right-[0%] top-[6%] w-[62%] rotate-6 opacity-90' },
              { src: '/servicios/web-guia.jpg', cls: 'left-[12%] top-[24%] w-[76%] z-10' },
            ].map(({ src, cls }, k) => (
              <div key={src} className={`absolute overflow-hidden rounded-xl border shadow-2xl shadow-black/60 ${cls}`} style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
                <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ borderColor: 'var(--border)' }} aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#434346]" /><span className="h-2 w-2 rounded-full bg-[#434346]" /><span className="h-2 w-2 rounded-full bg-[#434346]" />
                </div>
                <Image src={src} alt={k === 2 ? t.heroAlt : ''} width={1440} height={900} priority sizes="(max-width: 1024px) 80vw, 430px" className="h-auto w-full" />
              </div>
            ))}
          </div>
          <figcaption className="mt-3 text-center text-sm" style={{ color: 'var(--text-muted)' }}>{t.heroPie}</figcaption>
        </figure>
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <nav aria-label={t.listaTitulo} className="flex flex-wrap gap-2">
          {t.accesos.map((label, k) => (
            <a
              key={anclas[k]}
              href={`#${anclas[k]}`}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: 'var(--border)', background: 'rgba(46,46,48,0.6)' }}
            >
              <span style={{ color: 'var(--accent)' }}><Svg size={18}>{iconos[k]}</Svg></span>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function BloqueServicio({ s, invertido, t }: { s: Servicio; invertido: boolean; t: Tx }) {
  return (
    <article id={s.id} data-producto={s.titulo} className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={invertido ? 'lg:order-2' : ''}>
        <Galeria fotos={s.fotos} />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{s.rubro}</p>
        <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{s.titulo}</h3>
        <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.texto}</p>
        <ul className="mt-6 space-y-2.5">
          {s.incluye.map((x) => (
            <li key={x} className="flex items-start gap-3">
              <span className="mt-0.5" style={{ color: 'var(--accent)' }}>
                <Svg size={20}><path d="M4.5 12.75l6 6 9-13.5" /></Svg>
              </span>
              {x}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <span className="text-xl font-bold">{s.precio}</span>
          <a
            href={wa(`${t.meInteresa}${s.titulo}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: 'var(--border)' }}
          >
            {t.consultar}
          </a>
        </div>
      </div>
    </article>
  )
}

function ListaServicios({ t, lista }: { t: Tx; lista: Servicio[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <h2 className="sr-only">{t.listaTitulo}</h2>
      <div className="space-y-24">
        {lista.map((s, k) => (
          <BloqueServicio key={s.id} s={s} invertido={k % 2 === 1} t={t} />
        ))}
      </div>
    </section>
  )
}

/** Visualizaciones diarias del bar (leídas del gráfico de Meta, escaladas al total real de 80.816) */
const DIARIO = [0, 0, 37, 256, 146, 73, 37, 37, 37, 37, 37, 37, 37, 37, 37, 37, 439, 1646, 878, 293, 329, 2377, 7204, 5632, 1902, 439, 549, 1316, 329, 146, 146, 293, 878, 878, 1755, 1134, 366, 512, 1353, 2340, 1207, 1463, 2048, 987, 329, 329, 439, 622, 805, 512, 256, 256, 475, 768, 1280, 475, 731, 1134, 951, 2158, 2158, 1243, 2158, 1938, 1975, 3035, 1902, 2487, 3657, 2450, 731, 293, 512, 768, 549, 1024, 1280, 439, 329, 146, 183, 183, 146, 0]
const ACUM = DIARIO.reduce<number[]>((a, v) => [...a, (a.at(-1) ?? 0) + v], [])

function Curva({ t }: { t: Tx }) {
  const [ref, visible] = useVisible<HTMLDivElement>(0.3)
  const W = 800, H = 300, max = ACUM.at(-1)!
  const pt = (k: number) => [(k / (ACUM.length - 1)) * W, H - (ACUM[k] / max) * (H - 20)] as const
  const linea = ACUM.map((_, k) => pt(k).map((n) => n.toFixed(1)).join(',')).join(' ')
  const hitos = [22, ACUM.findIndex((v) => v >= 50000), ACUM.length - 1]
  const fx = (d: number) => (d / 83) * 100
  return (
    <div ref={ref} className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" role="img" aria-label={`${t.casoCurva}: 0 → 80.816`}>
        <defs>
          <linearGradient id="relleno" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5CAD44" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#5CAD44" stopOpacity="0" />
          </linearGradient>
          <clipPath id="revelar"><rect x="0" y="-20" height={H + 40} width={visible ? W + 20 : 0} style={{ transition: 'width 2.2s cubic-bezier(.25,.8,.25,1)' }} /></clipPath>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={W} y1={H - f * (H - 20)} y2={H - f * (H - 20)} stroke="rgba(255,255,255,0.07)" strokeDasharray="4 6" />)}
        <g clipPath="url(#revelar)">
          <polygon points={`0,${H} ${linea} ${W},${H}`} fill="url(#relleno)" />
          <polyline points={linea} fill="none" stroke="#5CAD44" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
          {hitos.map((k) => { const [x, y] = pt(k); return <circle key={k} cx={x} cy={y} r="6" fill="#141415" stroke="#5CAD44" strokeWidth="3" /> })}
        </g>
      </svg>
      {[t.casoHitos[0], t.casoHitos[1]].map((txt, i) => {
        const k = hitos[i], [x, y] = pt(k)
        return (
          <span key={txt} className="absolute -translate-x-1/2 -translate-y-[170%] whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-opacity duration-500 sm:text-xs" style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, borderColor: 'rgba(92,173,68,0.4)', background: '#1f2a1c', color: 'var(--accent)', opacity: visible ? 1 : 0, transitionDelay: `${1.2 + i * 0.5}s` }}>
            {txt}
          </span>
        )
      })}
      <div className="relative mt-3 h-4 text-xs" style={{ color: 'var(--text-muted)' }}>
        {t.casoMeses.map((m, i) => (
          <span key={m} className="absolute whitespace-nowrap" style={{ left: `${fx([0, 28, 59, 83][i])}%`, transform: i === 0 ? 'none' : i === 3 ? 'translateX(-100%)' : 'translateX(-50%)' }}>{m}</span>
        ))}
      </div>
    </div>
  )
}

function Formatos({ t }: { t: Tx }) {
  const [ref, visible] = useVisible<HTMLUListElement>(0.4)
  const max = t.casoFmt[0][1]
  return (
    <ul ref={ref} className="mt-6 space-y-4">
      {t.casoFmt.map(([n, v], i) => (
        <li key={n}>
          <div className="flex justify-between text-sm"><span>{n}</span><span className="font-semibold tabular-nums">{v.toLocaleString(t.casoMeses[0] === 'Feb 1' ? 'en-US' : 'es-AR')}</span></div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div className="h-full rounded-full" style={{ width: visible ? `${Math.max(3, (v / max) * 100)}%` : '0%', background: i ? 'rgba(92,173,68,0.55)' : 'var(--accent)', transition: `width 1.4s cubic-bezier(.25,.8,.25,1) ${i * 0.15}s` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}

function Caso({ t }: { t: Tx }) {
  return (
    <section id="resultados" className="scroll-mt-16 relative overflow-hidden" style={{ background: 'radial-gradient(ellipse 60% 60% at 20% 30%, rgba(92,173,68,0.10), transparent 70%), var(--surface)' }}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{t.casoEt}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{t.casoTitulo}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.casoTexto}</p>
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4" style={{ borderColor: 'var(--border)', background: 'var(--border)' }}>
          {t.casoStats.map(([n, x]) => (
            <div key={x} className="p-5 sm:p-7" style={{ background: '#1b1b1d' }}>
              <p className="text-3xl font-extrabold tracking-tight sm:text-5xl" style={{ color: 'var(--accent)', fontFamily: 'var(--font-titulos)' }}><Contador valor={n} /></p>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{x}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <div className="rounded-2xl border p-5 sm:p-8" style={{ borderColor: 'var(--border)', background: '#1b1b1d' }}>
            <p className="font-semibold">{t.casoCurva}</p>
            <div className="relative mt-10"><Curva t={t} /></div>
          </div>
          <div className="rounded-2xl border p-5 sm:p-8" style={{ borderColor: 'var(--border)', background: '#1b1b1d' }}>
            <p className="font-semibold">{t.casoFormatos}</p>
            <Formatos t={t} />
            <p className="mt-6 border-t pt-5 text-sm leading-relaxed" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>{t.casoFmtPie}</p>
          </div>
        </div>
        <p className="mt-5 text-xs" style={{ color: 'var(--text-muted)' }}>
          {t.casoFuente} · <a href="/servicios/cs-con.jpg" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">{t.casoCaptura}</a>
        </p>
      </div>
    </section>
  )
}

function Seguridad({ t }: { t: Tx }) {
  return (
    <section id="seguridad" className="scroll-mt-16 relative overflow-hidden border-y" style={{ borderColor: 'var(--border)', background: 'radial-gradient(ellipse 50% 70% at 80% 40%, rgba(92,173,68,0.10), transparent 70%), #141415' }}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
              <Svg size={18}>{Icono.escudo}</Svg>{t.segEt}
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{t.segTitulo}</h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t.segTexto}</p>
            <div className="mt-8">
              <BotonPrincipal href={wa(t.segWa)} externo>{t.segBoton}</BotonPrincipal>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <PanelSeguridad />
          </div>
        </div>
        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          {t.seguridad.map(([a, d], k) => (
            <li key={a} className="rounded-2xl border p-6 transition-colors hover:border-[var(--accent)]" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
              <span className="text-sm font-bold tabular-nums" style={{ color: 'var(--accent)' }}>0{k + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{a}</h3>
              <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ComoTrabajamos({ t }: { t: Tx }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.comoTitulo}</h2>
      <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {t.como.map(([a, d]) => (
          <div key={a} className="border-t pt-5" style={{ borderColor: 'var(--accent)' }}>
            <h3 className="text-lg font-semibold">{a}</h3>
            <p className="mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Armador({ t }: { t: Tx }) {
  const [elegidos, setElegidos] = useState<string[]>([])
  const [monto, setMonto] = useState('')
  const [moneda, setMoneda] = useState('US$')
  const [periodo, setPeriodo] = useState(0)
  const [negocio, setNegocio] = useState('')
  const toggle = (s: string) => setElegidos((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))
  const texto = t.msg(elegidos, monto, moneda, t.periodos[periodo], negocio)
  const campo = { background: 'var(--bg)', borderColor: 'var(--border)' }

  return (
    <section id="propuesta" className="scroll-mt-16 mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="rounded-2xl border p-6 sm:p-12" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.arTitulo}</h2>
        <p className="mt-3 max-w-2xl text-lg" style={{ color: 'var(--text-secondary)' }}>{t.arTexto}</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div>
            <p className="text-sm font-semibold">{t.ar1}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.opciones.map((s) => {
                const on = elegidos.includes(s)
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggle(s)}
                    aria-pressed={on}
                    className="rounded-lg border px-4 py-2.5 text-sm transition-colors"
                    style={{ borderColor: on ? 'var(--accent)' : 'var(--border)', background: on ? 'var(--accent)' : 'transparent', color: on ? '#000' : 'var(--text-primary)' }}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold">{t.ar2}</p>
              <div className="mt-3 flex gap-2">
                <select value={moneda} onChange={(e) => setMoneda(e.target.value)} aria-label={t.monedaL} className="campo rounded-lg border px-3 py-3" style={campo}>
                  <option>US$</option>
                  <option>€</option>
                  <option>ARS</option>
                </select>
                <input inputMode="numeric" placeholder={t.montoL} value={monto} onChange={(e) => setMonto(e.target.value.replace(/[^\d.,]/g, ''))} aria-label={t.montoL} className="w-full min-w-0 rounded-lg border px-4 py-3" style={campo} />
              </div>
              <select value={periodo} onChange={(e) => setPeriodo(Number(e.target.value))} aria-label={t.periodoL} className="campo mt-2 w-full rounded-lg border px-3 py-3" style={campo}>
                {t.periodos.map((p, k) => (
                  <option key={p} value={k}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <p className="text-sm font-semibold">{t.ar3}</p>
              <input placeholder={t.negocioPh} value={negocio} onChange={(e) => setNegocio(e.target.value)} className="mt-3 w-full rounded-lg border px-4 py-3" style={campo} />
            </div>
            {elegidos.length ? (
              <BotonPrincipal href={wa(texto)} externo>{t.pedir}</BotonPrincipal>
            ) : (
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t.elegi}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Cierre({ t }: { t: Tx }) {
  return (
    <CierreTarjeta titulo={t.cieTitulo} texto={t.cieTexto}>
      <BotonPrincipal href={wa(t.cieWa)} externo>{t.cieBoton}</BotonPrincipal>
    </CierreTarjeta>
  )
}

export default function Servicios() {
  const lang = useLang()
  const t = T[lang] as Tx
  return (
    <div className="overflow-x-hidden">
      <Hero t={t} />
      <ListaServicios t={t} lista={SERVICIOS[lang]} />
      <Caso t={t} />
      <Seguridad t={t} />
      <ComoTrabajamos t={t} />
      <Armador key={lang} t={t} />
      <Cierre t={t} />
    </div>
  )
}
