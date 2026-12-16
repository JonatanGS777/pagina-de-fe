import { useState } from 'react'
import type { Codice } from './contenido'
import { Texto, teclasPestanas } from './Marcado'

/** Los textos destacados de Nag Hammadi como pestañas; mientras se busca se ven todos. */
export function Codices({ codices, expandido }: { codices: Codice[]; expandido: boolean }) {
  const [elegido, setElegido] = useState(0)

  if (expandido) {
    return (
      <div className="codices codices-todos">
        {codices.map((c) => (
          <article key={c.id} className="codice-hoja">
            <h4>
              <Texto texto={c.titulo} />
            </h4>
            {c.parrafos.map((p, i) => (
              <p key={i}>
                <Texto texto={p} />
              </p>
            ))}
          </article>
        ))}
      </div>
    )
  }

  const c = codices[elegido]
  return (
    <div className="codices">
      <div className="codices-lomos" role="tablist" aria-label="Textos destacados">
        {codices.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`codice-${x.id}`}
            aria-selected={i === elegido}
            aria-controls="codice-panel"
            tabIndex={i === elegido ? 0 : -1}
            onClick={() => setElegido(i)}
            onKeyDown={(e) => teclasPestanas(e, i, codices.length, setElegido)}
          >
            {x.titulo}
          </button>
        ))}
      </div>
      <article className="codice-hoja" role="tabpanel" id="codice-panel" aria-labelledby={`codice-${c.id}`} key={c.id}>
        <h4>{c.titulo}</h4>
        {c.parrafos.map((p, i) => (
          <p key={i}>
            <Texto texto={p} />
          </p>
        ))}
      </article>
    </div>
  )
}
