import Link from 'next/link'

const timeline = [
  {
    year: 'Antes de 2020',
    title: 'Técnico — empresa familiar',
    desc: 'Arranqué arreglando computadoras. Después me especialicé en service técnico de balanzas comerciales (INVEL) y terminales de pago (LAPOS) para cadenas de supermercados. Aprendí algo que no se olvida: cuando algo no funciona, alguien tiene un problema real, no una "métrica en rojo".',
  },
  {
    year: '2020 — 2022',
    title: 'Community Manager & Consultor — freelance',
    desc: 'Pandemia, todo el mundo se subió a internet de golpe. Armé estrategias de contenido para emprendimientos y negocios turísticos que de un día para el otro necesitaban existir online. Ahí entendí que la mayoría no necesita "más contenido": necesita que alguien le explique qué está pasando y qué hacer.',
  },
  {
    year: '2022 — 2024',
    title: 'I+D — Syngenta',
    desc: 'Entré al equipo de Investigación y Desarrollo de una multinacional agro. Ensayos a campo, datos, reportes bajo estándares que no perdonan. Acá aprendí a tomar decisiones con números reales, no con sensaciones — y también vi de cerca cómo se arma (y se vende) una estrategia de marketing a gran escala.',
  },
  {
    year: '2023 — hoy',
    title: 'Co-fundador — CloverAr',
    desc: 'Con eso en la mochila, armé Clover. Empecé vendiendo en la calle, en un pueblo costero de Costa Rica, a negocios que ni sabían que necesitaban una web. Hoy trabajo remoto, con clientes en Latinoamérica y Europa, viajando con mi pareja.',
  },
]

const realidad = [
  'Posteos por postear, sin objetivo',
  'Webs lindas que nadie encuentra',
  'Reportes con gráficos que no dicen nada',
  'Promesas de "viral" sin sustento',
]

const loQueHago = [
  'Diagnóstico honesto, aunque no sea lo que querés escuchar',
  'Webs y marca pensadas para vender, no para ganar premios',
  'Resultados que se pueden mostrar con números reales',
  'Trabajo directo conmigo — no con una cuenta junior',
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
            Soy Federico.<br />
            <span style={{ color: 'var(--accent)' }}>Vengo del taller,<br />no de la oficina.</span>
          </h1>

          <p className="text-xl leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Antes de diseñar una sola web ya había arreglado computadoras, reparado balanzas de supermercado y trabajado a la par de ingenieros agrónomos. Esa mezcla —técnica, datos y calle— es la que pongo en cada proyecto.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-sm font-medium tracking-wider uppercase mb-4" style={{ color: 'var(--accent)' }}>Mi camino</p>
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

      {/* El momento que me marcó */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="rounded-2xl p-10 md:p-14 border"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <p className="text-sm font-medium tracking-wider uppercase mb-4" style={{ color: 'var(--accent)' }}>Una cosa que aprendí</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight max-w-3xl" style={{ color: 'var(--text-primary)' }}>
            En las reuniones de marketing de Syngenta vi algo que no se me fue más de la cabeza.
          </h2>
          <div className="max-w-3xl space-y-4">
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Vi de cerca cómo se arma una estrategia a gran escala — y también cuánto de eso son presentaciones lindas y palabras grandes con poco resultado concreto detrás.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              No me cierra trabajar así. Si te digo que algo va a funcionar, es porque lo vi funcionar. Si no sirve para tu negocio, te lo digo de entrada — aunque eso signifique no venderte algo.
            </p>
          </div>
        </div>
      </section>

      {/* Lo que no hago / Lo que sí */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            className="p-8 rounded-xl border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <p className="text-sm font-semibold tracking-wider uppercase mb-6" style={{ color: 'var(--text-muted)' }}>No te vendo esto</p>
            <div className="space-y-3">
              {realidad.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: '#EF4444', flexShrink: 0 }}>
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="p-8 rounded-xl border gradient-border"
            style={{ background: 'var(--surface)' }}
          >
            <p className="text-sm font-semibold tracking-wider uppercase mb-6" style={{ color: 'var(--accent)' }}>Esto sí</p>
            <div className="space-y-3">
              {loQueHago.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: 'var(--accent)', flexShrink: 0 }}>
                    <path d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{item}</span>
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

      {/* Vida nómade */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="p-10 md:p-16 rounded-2xl border text-center"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <p className="text-2xl md:text-3xl font-medium leading-snug max-w-3xl mx-auto mb-6" style={{ color: 'var(--text-primary)' }}>
            "Trabajo desde donde estoy —<br />
            <span style={{ color: 'var(--accent)' }}>Argentina, Costa Rica, o donde toque.</span>"
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Remoto de verdad. Si tu negocio crece, no importa el huso horario.</p>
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
            Primera charla sin costo. Te digo qué veo, sin vueltas.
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
