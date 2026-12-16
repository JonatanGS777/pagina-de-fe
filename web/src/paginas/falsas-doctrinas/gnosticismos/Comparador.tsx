import { useState } from 'react'
import { Columns2, Rows3 } from 'lucide-react'
import { ASPECTOS, type Aspecto } from './contenido'
import { Texto, teclasPestanas } from './Marcado'

function Fila({ a }: { a: Aspecto }) {
  return (
    <div className="comparador-fila">
      <div className="lado lado-gnostico">
        <p className="lado-titulo">Visión gnóstica (heterodoxa)</p>
        <p>
          <Texto texto={a.gnostica} />
        </p>
      </div>
      <div className="lado lado-biblico">
        <p className="lado-titulo">Visión cristiana ortodoxa (bíblica)</p>
        <p>
          <Texto texto={a.ortodoxa} />
        </p>
      </div>
    </div>
  )
}

/**
 * La tabla comparativa: un aspecto a la vez con las dos visiones lado a lado,
 * o la tabla completa. Mientras se busca se ve completa, para no esconder hallazgos.
 */
export function Comparador({ expandido }: { expandido: boolean }) {
  const [elegido, setElegido] = useState(0)
  const [completa, setCompleta] = useState(false)
  const todo = completa || expandido

  return (
    <div className="comparador">
      <div className="comparador-barra">
        <button
          type="button"
          className="comparador-modo"
          onClick={() => setCompleta((c) => !c)}
          disabled={expandido}
          aria-pressed={todo}
        >
          {todo ? <Columns2 aria-hidden /> : <Rows3 aria-hidden />}
          {todo ? 'Ver un aspecto a la vez' : 'Ver la tabla completa'}
        </button>
      </div>

      {todo ? (
        <div className="comparador-completa">
          {ASPECTOS.map((a) => (
            <section key={a.id} className="comparador-aspecto" aria-label={a.aspecto}>
              <h4>
                <Texto texto={a.aspecto} />
              </h4>
              <Fila a={a} />
            </section>
          ))}
        </div>
      ) : (
        <>
          <div className="comparador-pestanas" role="tablist" aria-label="Aspecto doctrinal">
            {ASPECTOS.map((a, i) => (
              <button
                key={a.id}
                type="button"
                role="tab"
                id={`aspecto-${a.id}`}
                aria-selected={i === elegido}
                aria-controls="aspecto-panel"
                tabIndex={i === elegido ? 0 : -1}
                onClick={() => setElegido(i)}
                onKeyDown={(e) => teclasPestanas(e, i, ASPECTOS.length, setElegido)}
              >
                {a.aspecto}
              </button>
            ))}
          </div>
          <div
            className="comparador-panel"
            role="tabpanel"
            id="aspecto-panel"
            aria-labelledby={`aspecto-${ASPECTOS[elegido].id}`}
            key={ASPECTOS[elegido].id}
          >
            <Fila a={ASPECTOS[elegido]} />
          </div>
        </>
      )}
    </div>
  )
}
