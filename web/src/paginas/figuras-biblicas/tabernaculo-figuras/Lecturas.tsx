import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { LECTURAS } from './datos'

/** «De la tienda terrenal a Cristo»: seis lecturas en una fila que se desliza. */
export function Lecturas() {
  const fila = useRef<HTMLOListElement>(null)
  const [actual, setActual] = useState(0)

  // La tarjeta más centrada en la fila es la actual.
  useEffect(() => {
    const el = fila.current
    if (!el) return
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(Number((e.target as HTMLElement).dataset.indice))
      },
      { root: el, threshold: 0.6 },
    )
    el.querySelectorAll('li').forEach((li) => observador.observe(li))
    return () => observador.disconnect()
  }, [])

  const ir = (i: number) => {
    const el = fila.current
    const li = el?.children[Math.max(0, Math.min(LECTURAS.length - 1, i))] as HTMLElement | undefined
    if (el && li) {
      const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollTo({ left: li.offsetLeft - el.offsetLeft, behavior: suave ? 'smooth' : 'auto' })
    }
  }

  return (
    <section className="symbolism-block grid-bg" id="symbolism" aria-labelledby="titulo-lecturas">
      <div className="symbolism-inner">
        <span className="section-index">Lectura canónica</span>
        <h2 className="section-title" id="titulo-lecturas">
          De la tienda terrenal a Cristo
        </h2>
        <div className="section-rule" />

        <div className="mazo">
          <button
            type="button"
            className="mazo-flecha"
            onClick={() => ir(actual - 1)}
            disabled={actual === 0}
            aria-label="Lectura anterior"
          >
            <ChevronLeft aria-hidden />
          </button>
          <ol ref={fila} className="mazo-fila" tabIndex={0} aria-label="Lecturas, deslizables de lado">
            {LECTURAS.map((l, i) => (
              <li key={l.titulo} data-indice={i} className={`typology-card${i === actual ? ' actual' : ''}`}>
                <span>{l.tema}</span>
                <h3>{l.titulo}</h3>
                <p>{l.texto}</p>
                <p className="scripture-ref">{l.referencia}</p>
              </li>
            ))}
          </ol>
          <button
            type="button"
            className="mazo-flecha"
            onClick={() => ir(actual + 1)}
            disabled={actual === LECTURAS.length - 1}
            aria-label="Lectura siguiente"
          >
            <ChevronRight aria-hidden />
          </button>
        </div>
        <div className="mazo-puntos" role="group" aria-label="Ir a una lectura">
          {LECTURAS.map((l, i) => (
            <button
              key={l.titulo}
              type="button"
              aria-label={l.titulo}
              aria-pressed={i === actual}
              onClick={() => ir(i)}
            />
          ))}
        </div>
        <p className="method-note">
          <strong>Criterio de interpretación:</strong> se priorizan las relaciones que la propia Escritura establece,
          especialmente en Hebreos 8–10. Otras aplicaciones pueden servir para la enseñanza, pero deben reconocerse como
          analogías devocionales y no como significados secretos obligatorios.
        </p>
        <a href="/page/Figuras Bíblicas/tabernaculo-3d.html" className="btn btn-primary">
          <Play aria-hidden className="ic" /> Explorar en 3D
        </a>
      </div>
    </section>
  )
}
