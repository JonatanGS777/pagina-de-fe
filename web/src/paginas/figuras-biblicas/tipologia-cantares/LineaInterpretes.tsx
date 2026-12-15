import { useEffect, useState } from 'react'
import { ANCHO_EPOCA, EPOCAS, INTERPRETES, lugarDe } from './enfoques'

/**
 * Línea fija de la sección «Interpretaciones históricas»: las épocas y los intérpretes con fecha.
 * Marca la época que se está leyendo y lleva a cada una al tocarla.
 */
export function LineaInterpretes() {
  const [actual, setActual] = useState<string | null>(null)

  useEffect(() => {
    const ids = [...EPOCAS.map((e) => e.id), ...INTERPRETES.map((i) => i.id)]
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual((e.target as HTMLElement).id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observador.observe(el)
    })
    return () => observador.disconnect()
  }, [])

  const ir = (id: string) => {
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' })
  }

  const epocaActual = EPOCAS.find((e) => e.id === actual)?.id ?? INTERPRETES.find((x) => x.id === actual)?.epoca

  return (
    <nav className="linea-interpretes" aria-label="Épocas e intérpretes">
      <div className="linea-pista">
        {EPOCAS.map((e, i) => (
          <button
            key={e.id}
            type="button"
            className={`linea-epoca${e.id === epocaActual ? ' actual' : ''}`}
            style={{ left: `${i * ANCHO_EPOCA}%`, width: `${ANCHO_EPOCA}%` }}
            onClick={() => ir(e.id)}
            aria-current={e.id === epocaActual ? 'location' : undefined}
          >
            <span>{e.nombre}</span>
          </button>
        ))}
        {INTERPRETES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={`linea-persona${p.id === actual ? ' actual' : ''}${i % 2 ? ' abajo' : ''}`}
            style={{ left: `${lugarDe(p)}%` }}
            onClick={() => ir(p.id)}
            aria-label={`${p.nombre}, ${p.desde} a ${p.hasta}`}
            aria-current={p.id === actual ? 'location' : undefined}
          >
            <span className="linea-punto" aria-hidden="true" />
            <span className="linea-nombre" aria-hidden="true">
              {p.nombre}
            </span>
          </button>
        ))}
      </div>
      <div className="linea-anios" aria-hidden="true">
        <span>Siglos III a XV</span>
        <span>XVI</span>
        <span>XVII y XVIII</span>
        <span>XIX y XX</span>
      </div>
    </nav>
  )
}
