import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { ENFOQUES, type IdEnfoque } from './enfoques'

/**
 * «Resumen de diferencias» como un espectro: de leer solo lo espiritual a leer solo lo literal,
 * con la tipología en el centro. Cada lente muestra su fila de la tabla comparativa.
 */
export function Lentes() {
  const [elegido, setElegido] = useState<IdEnfoque>('tipologico')
  const e = ENFOQUES.find((x) => x.id === elegido)!

  return (
    <div className={`lentes lente-${elegido}`}>
      <div className="espectro" role="radiogroup" aria-label="Enfoques de interpretación">
        <span className="espectro-extremo">Solo el sentido espiritual</span>
        <div className="espectro-linea">
          {ENFOQUES.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={x.id === elegido}
              className={`lente lente-${x.id}`}
              style={{ left: `${x.lugar * 100}%` }}
              onClick={() => setElegido(x.id)}
            >
              <span className="lente-vidrio" aria-hidden="true" />
              <span className="lente-nombre">{x.nombre}</span>
            </button>
          ))}
        </div>
        <span className="espectro-extremo">Solo el sentido literal</span>
      </div>

      <div className="lente-ficha" aria-live="polite" key={e.id}>
        <h4>
          <span className={`badge badge-${e.id}`}>{e.nombre}</span>
        </h4>
        <p className="lente-descripcion">{e.descripcion}</p>
        <dl className="lente-datos">
          <div>
            <dt>Énfasis</dt>
            <dd>{e.enfasis}</dd>
          </div>
          <div>
            <dt>Representantes</dt>
            <dd>{e.representantes}</dd>
          </div>
        </dl>
        <div className="lente-balance">
          <div>
            <h5>Fortalezas</h5>
            <ul>
              {e.fortalezas.map((f) => (
                <li key={f}>
                  <Check aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Debilidades</h5>
            <ul>
              {e.debilidades.map((f) => (
                <li key={f}>
                  <X aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
