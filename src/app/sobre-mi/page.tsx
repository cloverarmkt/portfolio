import Link from 'next/link'

const porQue = [
  {
    title: 'Un mismo criterio, de principio a fin',
    desc: 'Estrategia, diseño y desarrollo no pasan por áreas distintas. Todo el proyecto sigue una misma lógica, sin reprocesos ni traducciones entre equipos.',
  },
  {
    title: 'Resultados que se miden',
    desc: 'No vendo "presencia digital". Cada proyecto se piensa para generar consultas, reservas o ventas — y eso se puede medir.',
  },
  {
    title: 'Especializado en negocios que viven de que los encuentren',
    desc: 'Hotelería, turismo, gastronomía, servicios locales. Cuando un cliente no te encuentra a tiempo, es una venta que no vuelve.',
  },
]

const proceso = [
  {
    n: '01',
    title: 'Diagnóstico',
    desc: 'Reviso tu presencia actual: qué tenés, qué falta y qué te está costando clientes hoy.',
  },
  {
    n: '02',
    title: 'Estrategia y diseño',
    desc: 'Definimos juntos qué necesita tu negocio — web, marca, reservas, contenido — y cómo se va a ver.',
  },
  {
    n: '03',
    title: 'Desarrollo',
    desc: 'Construyo la solución. Sin plantillas genéricas, sin relleno.',
  },
  {
    n: '04',
    title: 'Lanzamiento y seguimiento',
    desc: 'Salimos a producción y miramos los números. Si algo no funciona, se ajusta.',
  },
]

const timeline = [
  {
    year: 'Antes de 2020',
    title: 'Técnico — empresa familiar',
    desc: 'Service técnico de balanzas comerciales (INVEL) y terminales de pago (LAPOS) para cadenas de supermercados. Resolver problemas reales, no abstractos.',
  },
  {
    year: '2020 — 2022',
    title: 'Community Manager & Consultor — freelance',
    desc: 'Estrategias de contenido para emprendimientos y negocios turísticos que de un día para el otro necesitaban presencia online.',
  },
  {
    year: '2022 — 2024',
    title: 'I+D — Syngenta',
    desc: 'Equipo de Investigación y Desarrollo de una multinacional agro: ensayos a campo, datos y reportes bajo estándares exigentes. Decisiones basadas en números, no en sensaciones.',
  },
  {
    year: '2023 — hoy',
    title: 'Fundador — CloverAr',
    desc: 'Estrategia, diseño y desarrollo para negocios que necesitan una presencia digital que funcione. Trabajo remoto, con clientes en Latinoamérica y Europa.',
  },
]

const capacidades = [
  {
    group: 'Marketing & Ventas',
    items: ['Meta Ads', 'Google Ads', 'SEO', 'Email marketing', 'Estrategia de contenidos', 'Venta directa'],
  },
  {
    group: 'Diseño & Marca',
    items: ['Identidad de marca', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'UX/UI web'],
  },
  {
    group: 'Desarrollo',
    items: ['Sitios web', 'Sistemas de reservas', 'Automatizaciones', 'Integraciones con WhatsApp'],
  },
  {
    group: 'Producción',
    items: ['Edición de video', 'Contenido audiovisual', 'Reporting y análisis de datos'],
  },
]

export default function SobreMi() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        <div className="max-w-3xl animate-fade-in">
          <p className="text-sm font-medium tracking-wider uppercase mb-6" style={{ color: 'var(--accent)' }}>Quién soy</p>

          <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] mb-8" style={{ color: 'var(--text-primary)' }}>
            Federico — fundador de <span style={{ color: 'var(--accent)' }}>CloverAr</span>
          </h1>

          <p className="text-xl leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Marketing digital, diseño y desarrollo web bajo un mismo techo. Trabajo de punta a punta: estrategia, diseño, código y resultados medibles.
          </p>
        </div>
      </section>

      {/* Por qué trabajar conmigo */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-sm font-medium tracking-wider uppercase mb-4" style={{ color: 'var(--accent)' }}>Por qué trabajar conmigo</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 max-w-3xl" style={{ color: 'var(--text-primary)' }}>
          Tres cosas que hacen la diferencia.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {porQue.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-xl border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cómo trabajo */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-sm font-medium tracking-wider uppercase mb-4" style={{ color: 'var(--accent)' }}>Cómo trabajo</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 max-w-3xl" style={{ color: 'var(--text-primary)' }}>
          Un proceso simple, de punta a punta.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {proceso.map((step) => (
            <div
              key={step.n}
              className="p-6 rounded-xl border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 font-bold text-lg"
                style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
              >
                {step.n}
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-sm font-medium tracking-wider uppercase mb-4" style={{ color: 'var(--accent)' }}>Trayectoria</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12" style={{ color: 'var(--text-primary)' }}>
          Cuatro etapas. Una sola obsesión: entender cómo funcionan las cosas.
        </h2>

        <div className="space-y-6">
          {timeline.map((item) => (
            <div
              key={item.title}
              className="p-6 md:p-8 rounded-xl border grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 md:gap-8"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div>
                <span
                  className="inline-block text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full"
                  style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
                >
                  {item.year}
                </span>
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-lg" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Para quién es esto */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            className="p-8 rounded-xl border gradient-border"
            style={{ background: 'var(--surface)' }}
          >
            <p className="text-sm font-semibold tracking-wider uppercase mb-6" style={{ color: 'var(--accent)' }}>Trabajo bien con vos si...</p>
            <div className="space-y-3">
              {[
                'Tenés un negocio real funcionando',
                'Querés resultados medibles, no solo "que se vea lindo"',
                'Preferís un proceso directo y ágil',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: 'var(--accent)', flexShrink: 0 }}>
                    <path d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="p-8 rounded-xl border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <p className="text-sm font-semibold tracking-wider uppercase mb-6" style={{ color: 'var(--text-muted)' }}>Probablemente no si...</p>
            <div className="space-y-3">
              {[
                'Buscás el precio más bajo del mercado',
                'Necesitás un equipo grande trabajando en paralelo',
                'Esperás resultados "virales" garantizados',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: 'var(--accent-alt)', flexShrink: 0 }}>
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capacidades */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-sm font-medium tracking-wider uppercase mb-4" style={{ color: 'var(--accent)' }}>Caja de herramientas</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12" style={{ color: 'var(--text-primary)' }}>
          Todo lo que aprendí, junto en cada proyecto.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {capacidades.map((cap) => (
            <div
              key={cap.group}
              className="p-6 rounded-xl border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--accent)' }}>{cap.group}</h3>
              <div className="flex flex-wrap gap-2">
                {cap.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-full border"
                    style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)' }}
                  >
                    {item}
                  </span>
                ))}
              </div>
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
            ¿Charlamos sobre tu negocio?
          </h2>
          <p className="text-lg mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Te cuento qué veo en tu presencia actual y qué tendría sentido hacer. Sin costo, sin compromiso.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-lg transition-all duration-200 glow-accent"
            style={{ background: 'var(--accent)', color: '#000' }}
          >
            Hablemos →
          </Link>
        </div>
      </section>
    </div>
  )
}
