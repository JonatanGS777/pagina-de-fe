import { useRef, useState, type KeyboardEvent } from 'react'
import { EPOCAS } from './doctrinas'

/** Las cuatro etapas de la advertencia bíblica, como estaciones de un mismo camino. */
export function Rutas() {
  const [actual, setActual] = useState(0)
  const botones = useRef<(HTMLButtonElement | null)[]>([])

  const mover = (e: KeyboardEvent) => {
    const paso =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!paso && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const siguiente =
      e.key === 'Home' ? 0 : e.key === 'End' ? EPOCAS.length - 1 : (actual + paso + EPOCAS.length) % EPOCAS.length
    setActual(siguiente)
    botones.current[siguiente]?.focus()
  }

  const epoca = EPOCAS[actual]
  return (
    <div className="rutas">
      <div className="rutas-via" role="tablist" aria-label="Etapas" onKeyDown={mover}>
        <span
          className="rutas-recorrido"
          style={{ width: `${(actual / (EPOCAS.length - 1)) * 100}%` }}
          aria-hidden="true"
        />
        {EPOCAS.map((e, i) => (
          <button
            key={e.numero}
            ref={(el) => {
              botones.current[i] = el
            }}
            type="button"
            role="tab"
            id={`etapa-${i}`}
            aria-selected={i === actual}
            aria-controls="etapa-panel"
            tabIndex={i === actual ? 0 : -1}
            className={`estacion${i <= actual ? ' andada' : ''}`}
            onClick={() => setActual(i)}
          >
            <span className="estacion-numero">{e.numero}</span>
            <span className="estacion-periodo">{e.periodo}</span>
          </button>
        ))}
      </div>

      <div className="rutas-panel" role="tabpanel" id="etapa-panel" aria-labelledby={`etapa-${actual}`} key={actual}>
        <h3>{epoca.titulo}</h3>
        <ul>
          {epoca.pasajes.map((p) => (
            <li key={p.cita}>
              <strong>{p.cita}</strong>
              <span>{p.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
