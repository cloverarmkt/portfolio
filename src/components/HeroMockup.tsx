import Image from 'next/image'

export function HeroMockup() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Glow */}
      <div
        className="absolute inset-0 -z-10 blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />

      {/* Browser window */}
      <div className="rounded-xl overflow-hidden border shadow-2xl" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-1.5 px-4 py-3" style={{ background: 'var(--bg)' }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent-alt)', opacity: 0.8 }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--warm)', opacity: 0.8 }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent)', opacity: 0.8 }} />
          <div className="ml-3 px-3 py-1 rounded text-xs font-mono" style={{ background: 'var(--surface-hover)', color: 'var(--text-muted)' }}>
            ambalanzas.com.ar
          </div>
        </div>
        <div className="relative aspect-[4/3]">
          <Image src="/case/ambalanzas.png" alt="Sitio web de Ambalanzas" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 512px" />
        </div>
      </div>

      {/* Floating: visitas */}
      <div className="absolute -left-6 top-1/4 p-4 rounded-xl border shadow-xl animate-fade-in-delay-1" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Visitas mensuales</p>
        <p className="text-xl font-bold" style={{ color: 'var(--accent)' }}>+180%</p>
      </div>

      {/* Floating: nueva consulta */}
      <div className="absolute -right-4 top-8 flex items-center gap-3 p-3 pr-5 rounded-xl border shadow-xl animate-fade-in-delay-2" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
          $
        </div>
        <div>
          <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Nueva consulta</p>
          <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>hace 2 min</p>
        </div>
      </div>

      {/* Floating: reseñas */}
      <div className="absolute -bottom-6 left-10 p-4 rounded-xl border shadow-xl animate-fade-in-delay-3" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <p className="text-sm mb-1" style={{ color: '#EAB308' }}>★★★★★</p>
        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>+12 reseñas nuevas</p>
      </div>
    </div>
  )
}
