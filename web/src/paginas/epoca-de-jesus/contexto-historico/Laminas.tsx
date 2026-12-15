import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

interface Lamina {
  titulo: string
  icono: ReactNode
  contenido: ReactNode
}

/** «Contexto político» se lee «Político» en la pestaña. */
const corto = (titulo: string) => {
  const resto = titulo.replace(/^Contexto /, '')
  return resto.charAt(0).toUpperCase() + resto.slice(1)
}

/** Los cuatro contextos como láminas de atlas: una pestaña por lámina. */
export function Laminas({ laminas }: { laminas: Lamina[] }) {
  const [actual, setActual] = useState(0)
  const base = useId()
  const pestanas = useRef<(HTMLButtonElement | null)[]>([])

  // Flechas izquierda y derecha para cambiar de lámina, como en cualquier pestaña.
  const alTeclear = (e: KeyboardEvent) => {
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    e.preventDefault()
    const siguiente = (actual + paso + laminas.length) % laminas.length
    setActual(siguiente)
    pestanas.current[siguiente]?.focus()
  }

  return (
    <section className="laminas" aria-labelledby={`${base}-titulo`}>
      <h2 id={`${base}-titulo`} className="laminas-titulo">
        El mundo de Jesús en cuatro láminas
      </h2>
      <div className="laminas-pestanas" role="tablist" aria-label="Contextos" onKeyDown={alTeclear}>
        {laminas.map((l, i) => (
          <button
            key={l.titulo}
            ref={(el) => {
              pestanas.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${base}-pestana-${i}`}
            aria-selected={i === actual}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === actual ? 0 : -1}
            className="lamina-pestana"
            onClick={() => setActual(i)}
          >
            <span className="lamina-icono" aria-hidden="true">
              {l.icono}
            </span>
            {corto(l.titulo)}
          </button>
        ))}
      </div>
      {laminas.map((l, i) => (
        <div
          key={l.titulo}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-pestana-${i}`}
          hidden={i !== actual}
          className="lamina"
        >
          <h3 className="lamina-titulo">{l.titulo}</h3>
          <div className="scroll-content">{l.contenido}</div>
        </div>
      ))}
    </section>
  )
}
