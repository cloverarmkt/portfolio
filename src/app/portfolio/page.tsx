import Link from 'next/link'
import Image from 'next/image'

const cornershotServices = [
  'Identidad visual',
  'Redes sociales',
  'Contenido audiovisual',
  'Google Maps',
  'Gestión de eventos',
  'Linktree + landing',
]

const cornershotMetrics = [
  { number: '80.800', label: 'Visualizaciones en 3 meses' },
  { number: '1.334', label: 'Interacciones generadas' },
  { number: '+3.800%', label: 'Contenido publicado' },
]

const cornershotComparison = {
  con: [
    { label: 'Visualizaciones', value: '80.800' },
    { label: 'Interacciones', value: '1.334' },
    { label: 'Reproducciones de 3s', value: '16.400' },
    { label: 'Reproducciones de 1min', value: '213' },
  ],
  sin: [
    { label: 'Visualizaciones', value: '4.956', drop: '-97%' },
    { label: 'Interacciones', value: '51', drop: '-97,2%' },
    { label: 'Reproducciones de 3s', value: '1.365', drop: '-94,2%' },
    { label: 'Reproducciones de 1min', value: '4', drop: '-98,2%' },
  ],
}

const upcomingCategories = [
  {
    title: 'Landing Pages',
    description: 'Próximamente: páginas de alta conversión para temporadas, lanzamientos y promociones.',
  },
  {
    title: 'Identidad de marca',
    description: 'Próximamente: logos, sistemas visuales y manuales para negocios turísticos.',
  },
  {
    title: 'Sitios web',
    description: 'Próximamente: sitios con sistema de reservas, panel CMS y SEO local.',
  },
  {
    title: 'Redes sociales',
    description: 'Próximamente: estrategia, contenido y gestión activa para hospitalidad.',
  },
]

export default function Portfolio() {
  return (
    <div>
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-12">
        <div className="max-w-3xl animate-fade-in">
          <p className="text-sm font-medium tracking-wider uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Portfolio
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
            Trabajos que <span style={{ color: 'var(--accent)' }}>generaron resultados</span>
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Selección de proyectos donde aplicamos el sistema completo: marca, web, marketing y automatización.
          </p>
        </div>
      </section>

      {/* CATEGORÍAS NAV */}
      <section className="max-w-6xl mx-auto px-6 pb-12">
        <div className="flex flex-wrap gap-2">
          {['Casos completos', 'Landing Pages', 'Identidad de marca', 'Sitios web', 'Redes sociales'].map((cat, i) => (
            <a
              key={cat}
              href={i === 0 ? '#casos' : '#proximamente'}
              className="text-sm px-4 py-2 rounded-full border transition-colors"
              style={{
                color: i === 0 ? 'var(--accent)' : 'var(--text-secondary)',
                borderColor: i === 0 ? 'var(--accent)' : 'var(--border)',
                background: i === 0 ? 'var(--accent-glow)' : 'transparent',
              }}
            >
              {cat}
            </a>
          ))}
        </div>
      </section>

      {/* CASOS COMPLETOS */}
      <section id="casos" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--text-muted)' }}>
            Casos completos
          </p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Sistemas de marketing aplicados de punta a punta
          </h2>
        </div>

        {/* CORNERSHOT */}
        <article>
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <span className="text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
                Caso real
              </span>
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Costa Rica · Feb–Abr 2025</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold mb-5 leading-[1.1]" style={{ color: 'var(--text-primary)' }}>
              <span style={{ color: 'var(--accent)' }}>80.800 visualizaciones</span> en 3 meses.<br />
              Y lo que pasó cuando dejaron el sistema.
            </h3>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Cornershot — bar-restaurante en Playa Sámara, Costa Rica.
            </p>
          </div>

          {/* Bloque principal */}
          <div
            className="rounded-2xl overflow-hidden border gradient-border mb-10"
            style={{ background: 'var(--surface)' }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Imágenes */}
              <div className="p-6 md:p-8 flex items-center" style={{ background: 'var(--bg, #0A0A0B)' }}>
                <div className="grid grid-cols-2 gap-3 w-full">
                  <div className="col-span-2 relative rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border)', aspectRatio: '16/10' }}>
                    <Image
                      src="/cornershot/stats-1.png"
                      alt="Estadísticas de Cornershot gestionado por Clover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border)', aspectRatio: '1/1' }}>
                    <Image
                      src="/cornershot/post-inauguracion.png"
                      alt="Post de inauguración de Cornershot"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border)', aspectRatio: '1/1' }}>
                    <Image
                      src="/cornershot/post-primera.png"
                      alt="Post de apertura de Cornershot"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-10 md:p-12">
                <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
                  Cornershot abrió sus puertas en <strong style={{ color: 'var(--text-primary)' }}>mitad de temporada alta</strong>. No había tiempo para prueba y error — necesitaban presencia digital funcionando desde el día uno.
                </p>
                <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
                  Construimos todo desde cero: marca, redes, contenido, Google Maps, eventos, estrategia. El resultado: el local se convirtió en referente de la zona en semanas.
                </p>

                <div className="mb-8">
                  <p className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: 'var(--text-muted)' }}>Lo que hicimos</p>
                  <div className="flex flex-wrap gap-2">
                    {cornershotServices.map((s) => (
                      <span
                        key={s}
                        className="text-xs px-3 py-1.5 rounded-full border"
                        style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)', background: 'var(--bg, #0A0A0B)' }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
                  {cornershotMetrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--accent)' }}>{m.number}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Comparativa */}
          <div
            className="rounded-2xl p-8 md:p-12 border relative overflow-hidden"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="max-w-3xl mb-10">
              <p className="text-sm font-medium tracking-wider uppercase mb-3" style={{ color: '#EF4444' }}>La prueba</p>
              <h3 className="text-2xl md:text-4xl font-bold mb-4 leading-tight" style={{ color: 'var(--text-primary)' }}>
                Y cuando el sistema dejó de funcionar...
              </h3>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Las mismas estadísticas de Cornershot muestran qué pasó cuando dejaron de trabajar con nosotros. Con la base de seguidores ya creada, sin estrategia ni sistema, los resultados cayeron en picada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div
                className="p-6 rounded-xl border"
                style={{ background: 'var(--bg, #0A0A0B)', borderColor: 'rgba(34,197,94,0.3)' }}
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                  <p className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>Con Clover (Feb–Abr 2025)</p>
                </div>
                <div className="space-y-4">
                  {cornershotComparison.con.map((row) => (
                    <div key={row.label} className="flex justify-between items-baseline">
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{row.label}</span>
                      <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="p-6 rounded-xl border"
                style={{ background: 'var(--bg, #0A0A0B)', borderColor: 'rgba(239,68,68,0.3)' }}
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full" style={{ background: '#EF4444' }} />
                  <p className="text-sm font-semibold" style={{ color: '#EF4444' }}>Sin Clover (Ene–Abr 2026)</p>
                </div>
                <div className="space-y-4">
                  {cornershotComparison.sin.map((row) => (
                    <div key={row.label} className="flex justify-between items-baseline">
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{row.label}</span>
                      <div className="text-right">
                        <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{row.value}</span>
                        <span className="text-xs ml-2 font-semibold" style={{ color: '#EF4444' }}>{row.drop}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wider uppercase mb-4" style={{ color: 'var(--text-muted)' }}>Capturas directas de las estadísticas</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { src: '/cornershot/con-clover-1.png', alt: 'Estadísticas con Clover', label: 'Con Clover' },
                  { src: '/cornershot/con-clover-2.png', alt: 'Estadísticas con Clover — formatos', label: 'Con Clover' },
                  { src: '/cornershot/sin-clover-1.png', alt: 'Estadísticas sin Clover', label: 'Sin Clover' },
                  { src: '/cornershot/sin-clover-2.png', alt: 'Estadísticas sin Clover — formatos', label: 'Sin Clover' },
                ].map((img, i) => (
                  <div
                    key={i}
                    className="relative rounded-lg overflow-hidden border"
                    style={{
                      borderColor: img.label === 'Con Clover' ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)',
                      aspectRatio: '16/10',
                    }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm mt-8 text-center italic" style={{ color: 'var(--text-muted)' }}>
              Los números no mienten. Un sistema que deja de funcionar deja de dar resultados.
            </p>
          </div>
        </article>
      </section>

      {/* PRÓXIMAMENTE — OTRAS CATEGORÍAS */}
      <section id="proximamente" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: 'var(--text-muted)' }}>
            Más trabajos
          </p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Estamos cargando proyectos en estas categorías
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {upcomingCategories.map((cat) => (
            <div
              key={cat.title}
              className="p-8 rounded-xl border flex flex-col gap-3"
              style={{
                background: 'var(--surface)',
                borderColor: 'var(--border)',
                borderStyle: 'dashed',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {cat.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="rounded-2xl p-12 md:p-16 text-center gradient-border"
          style={{ background: 'var(--surface)' }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            ¿Querés ser el próximo caso?
          </h2>
          <p className="text-lg mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Empezamos con una consulta inicial sin costo. Te decimos qué se puede mejorar y cómo.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/planes"
              className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-lg transition-all duration-200 glow-accent"
              style={{ background: 'var(--accent)', color: '#000' }}
            >
              Ver planes y precios
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-lg transition-all duration-200 border"
              style={{ color: 'var(--text-primary)', borderColor: 'var(--border)' }}
            >
              Hablemos →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
