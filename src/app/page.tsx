import Link from 'next/link'
import Image from 'next/image'
import { HeroIllustration } from '@/components/Icons'

const stats = [
  { number: '5+', label: 'Años de experiencia' },
  { number: '30+', label: 'Proyectos entregados' },
]

const pains = [
  'Publicás en redes pero no genera ventas reales',
  'Tu web está desactualizada — o simplemente no existe',
  'No aparecés en Google cuando un cliente te busca',
  'Pagás publicidad sin saber qué está funcionando',
  'Tu competencia te está ganando con menos producto',
  'Sentís que tu marca podría dar mucho más',
]

const losses = [
  {
    stat: '93%',
    text: 'de los consumidores busca online antes de tomar una decisión de compra.',
  },
  {
    stat: '0.05s',
    text: 'es lo que tarda un usuario en formarse una opinión de tu sitio web.',
  },
  {
    stat: '75%',
    text: 'juzga la credibilidad de un negocio por su presencia digital.',
  },
]

const pillars = [
  {
    title: 'Marca',
    desc: 'Identidad visual que transmite lo que tu negocio realmente es.',
  },
  {
    title: 'Web',
    desc: 'Un sitio rápido que convierte visitas en clientes reales.',
  },
  {
    title: 'Marketing',
    desc: 'Contenido y estrategia que construyen autoridad y ventas.',
  },
  {
    title: 'IA',
    desc: 'Automatización inteligente que trabaja mientras dormís.',
  },
]

const clients = [
  'Hoteles', 'Cabañas', 'Restaurantes', 'Tours', 'Comercios locales', 'Emprendimientos',
]

export default function Home() {
  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm mb-8"
              style={{ background: 'var(--accent-glow)', color: 'var(--accent)', border: '1px solid rgba(34, 197, 94, 0.2)' }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
              Disponible para nuevos proyectos
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6" style={{ color: 'var(--text-primary)' }}>
              Tu negocio<br />
              <span style={{ color: 'var(--accent)' }}>vende más online</span><br />
              con el sistema correcto.
            </h1>

            <p className="text-xl leading-relaxed mb-10 max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              Clover combina marca, desarrollo web, marketing digital e IA en un sistema que convierte visitantes en clientes reales — de forma medible y predecible.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <Link
                href="/contacto"
                className="px-7 py-3.5 rounded-lg font-medium transition-all duration-200 glow-accent"
                style={{ background: 'var(--accent)', color: '#000' }}
              >
                Quiero crecer online
              </Link>
              <Link
                href="/planes"
                className="px-7 py-3.5 rounded-lg font-medium transition-colors duration-200 border"
                style={{ color: 'var(--text-primary)', borderColor: 'var(--border)' }}
              >
                Ver planes y precios
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-12">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>{stat.number}</p>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="hidden lg:block animate-fade-in-delay-2">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* ============ CLIENTS STRIP ============ */}
      <section className="border-y" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm mr-4" style={{ color: 'var(--text-muted)' }}>Trabajamos con:</span>
            {clients.map((client) => (
              <span
                key={client}
                className="text-sm px-3 py-1 rounded-full border"
                style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)' }}
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROBLEMA ============ */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-3xl mb-14">
          <p className="text-sm font-medium tracking-wider uppercase mb-3" style={{ color: 'var(--accent)' }}>El problema</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: 'var(--text-primary)' }}>
            ¿Te suena familiar?
          </h2>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Estos son los síntomas de un negocio con potencial pero sin sistema digital. Si uno solo te resuena, probablemente estés perdiendo clientes sin saberlo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pains.map((pain) => (
            <div
              key={pain}
              className="p-6 rounded-xl border flex items-start gap-4"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(239, 68, 68, 0.1)' }}
              >
                <svg width="16" height="16" fill="none" stroke="#EF4444" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <span className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{pain}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ AGITACIÓN ============ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="rounded-2xl p-10 md:p-14 border"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-medium tracking-wider uppercase mb-3" style={{ color: '#EF4444' }}>Cada día que pasa</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Sin un sistema digital,<br />estás perdiendo oportunidades sin darte cuenta.
            </h2>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Mientras decidís, tu competencia captura a los clientes que deberían ser tuyos. Y no hace falta que sean mejores — solo que estén mejor preparados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {losses.map((loss) => (
              <div
                key={loss.stat}
                className="p-6 rounded-xl border"
                style={{ background: 'var(--bg, #0A0A0B)', borderColor: 'var(--border)' }}
              >
                <p className="text-4xl md:text-5xl font-bold mb-3" style={{ color: 'var(--accent)' }}>{loss.stat}</p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{loss.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SOLUCIÓN ============ */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-sm font-medium tracking-wider uppercase mb-3" style={{ color: 'var(--accent)' }}>La solución</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: 'var(--text-primary)' }}>
            Acá entra Clover.
          </h2>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            No una agencia más. Un sistema de crecimiento con 4 piezas conectadas que trabajan juntas para hacer crecer tu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className="p-6 rounded-xl border text-center card-hover"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-4 font-bold text-lg"
                style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{pillar.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/sobre-mi"
            className="text-sm transition-colors inline-flex items-center gap-2 hover:gap-3"
            style={{ color: 'var(--accent)' }}
          >
            Conocer el sistema completo →
          </Link>
        </div>
      </section>

      {/* ============ TEASER CASO CORNERSHOT ============ */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <Link
          href="/portfolio"
          className="block rounded-2xl overflow-hidden border gradient-border group"
          style={{ background: 'var(--surface)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="relative" style={{ background: 'var(--bg, #0A0A0B)', minHeight: '280px' }}>
              <Image
                src="/cornershot/stats-1.png"
                alt="Caso Cornershot: presencia digital construida desde cero en Playa Sámara, Costa Rica"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                preload
              />
            </div>
            <div className="p-10 md:p-14 flex flex-col justify-center">
              <span className="text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full self-start mb-5" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
                Caso real
              </span>
              <h2 className="text-2xl md:text-4xl font-bold mb-4 leading-tight" style={{ color: 'var(--text-primary)' }}>
                Un bar en Costa Rica que se convirtió en referente de la zona.
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                Abrieron en mitad de temporada alta, sin tiempo para prueba y error. Construimos marca, redes, Google Maps y estrategia desde cero.
              </p>
              <span
                className="inline-flex items-center gap-2 text-sm font-medium transition-all group-hover:gap-3"
                style={{ color: 'var(--accent)' }}
              >
                Ver caso completo →
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* ============ CIERRE EMOCIONAL ============ */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="rounded-2xl p-12 md:p-20 text-center gradient-border relative overflow-hidden"
          style={{ background: 'var(--surface)' }}
        >
          <p className="text-sm font-medium tracking-wider uppercase mb-6" style={{ color: 'var(--accent)' }}>El momento es ahora</p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-[1.1]" style={{ color: 'var(--text-primary)' }}>
            Tu próximo cliente<br />está buscando <span style={{ color: 'var(--accent)' }}>ahora mismo.</span>
          </h2>

          <p className="text-xl mb-10 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            ¿Te va a encontrar a vos, o a tu competencia?
          </p>

          <Link
            href="/contacto"
            className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-lg transition-all duration-200 glow-accent"
            style={{ background: 'var(--accent)', color: '#000' }}
          >
            Hablemos →
          </Link>

          <p className="text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
            Primera consulta sin costo · Sin compromiso
          </p>
        </div>
      </section>
    </div>
  )
}
