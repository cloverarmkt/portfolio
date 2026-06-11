'use client'

import { useState, useEffect, useCallback } from 'react'

type ZoomableImageProps = {
  src: string
  alt: string
  /** Etiqueta opcional que se muestra como chip sobre la miniatura (ej: "Con Clover") */
  label?: string
  /** Color del borde de la miniatura */
  borderColor?: string
  /** Relación de aspecto de la miniatura (ej: "16/10", "1/1") */
  aspectRatio?: string
  className?: string
}

// Marca de agua repetida en diagonal sobre la imagen ampliada.
// Disuade de robar/recortar los datos sin tapar la lectura.
function WatermarkOverlay() {
  const rows = Array.from({ length: 9 })
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 flex flex-col justify-around"
        style={{ transform: 'rotate(-24deg) scale(1.4)' }}
      >
        {rows.map((_, i) => (
          <div
            key={i}
            className="whitespace-nowrap text-center font-bold"
            style={{
              color: 'rgba(140,140,140,0.34)',
              fontSize: '13px',
              letterSpacing: '0.18em',
              textShadow: '0 1px 1px rgba(0,0,0,0.12)',
            }}
          >
            CLOVER · clovermarketing.design&nbsp;&nbsp;&nbsp;&nbsp;CLOVER · clovermarketing.design&nbsp;&nbsp;&nbsp;&nbsp;CLOVER · clovermarketing.design
          </div>
        ))}
      </div>
    </div>
  )
}

export function ZoomableImage({
  src,
  alt,
  label,
  borderColor = 'var(--border)',
  aspectRatio = '16/10',
  className = '',
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    // Bloquear scroll del fondo mientras está abierto
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, close])

  return (
    <>
      {/* Miniatura clickeable */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative block w-full overflow-hidden rounded-lg border cursor-zoom-in ${className}`}
        style={{ borderColor, aspectRatio }}
        aria-label={`Ampliar: ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
        {label && (
          <span
            className="absolute top-2 left-2 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(0,0,0,0.65)', color: '#fff' }}
          >
            {label}
          </span>
        )}
        {/* Ícono de lupa al hover */}
        <span
          className="absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: 'rgba(0,0,0,0.65)' }}
        >
          <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
          </svg>
        </span>
      </button>

      {/* Modal / Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-fade-in"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(4px)' }}
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          {/* Botón cerrar */}
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
            aria-label="Cerrar"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Imagen ampliada + marca de agua (no se cierra al clickear la imagen) */}
          <div
            className="relative max-w-full max-h-full"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className="block max-w-full rounded-lg"
              style={{ maxHeight: '82vh', width: 'auto' }}
              draggable={false}
            />
            <WatermarkOverlay />
            {label && (
              <span
                className="absolute top-3 left-3 text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full"
                style={{ background: 'rgba(0,0,0,0.7)', color: '#fff' }}
              >
                {label}
              </span>
            )}
          </div>

          {/* Pie con aclaración */}
          <p
            className="absolute bottom-4 left-0 right-0 text-center text-xs px-4"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            Captura real de estadísticas · {alt}
          </p>
        </div>
      )}
    </>
  )
}
