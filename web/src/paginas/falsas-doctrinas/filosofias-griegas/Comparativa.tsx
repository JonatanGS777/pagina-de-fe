import { useState } from 'react'
import { ArrowRight, Columns2, Rows3 } from 'lucide-react'
import { CONCEPTOS } from './datos'
import { Texto, teclasPestanas } from './Marcado'

/** Comparativa de conceptos: uno a la vez (griego, luego bíblico) o la tabla completa. */
export function Comparativa() {
  const [elegido, setElegido] = useState(0)
  const [tabla, setTabla] = useState(false)
  const c = CONCEPTOS[elegido]

  return (
    <div className="comparativa">
      <div className="comparativa-barra">
        <button type="button" className="comparativa-modo" aria-pressed={tabla} onClick={() => setTabla((t) => !t)}>
          {tabla ? <Columns2 aria-hidden /> : <Rows3 aria-hidden />}
          {tabla ? 'Ver un concepto a la vez' : 'Ver la tabla completa'}
        </button>
      </div>

      {tabla ? (
        <div className="tabla-marco">
          <table className="tabla">
            <thead>
              <tr>
                <th scope="col">Concepto filosófico</th>
                <th scope="col">Interpretación griega</th>
                <th scope="col">Adaptación bíblica/cristiana</th>
                <th scope="col">Pasajes relevantes</th>
              </tr>
            </thead>
            <tbody>
              {CONCEPTOS.map((x) => (
                <tr key={x.id}>
                  <th scope="row" data-titulo="Concepto filosófico">
                    <Texto texto={x.nombre} />
                  </th>
                  <td data-titulo="Interpretación griega">{x.griega}</td>
                  <td data-titulo="Adaptación bíblica/cristiana">{x.biblica}</td>
                  <td data-titulo="Pasajes relevantes">{x.pasajes.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          <div className="conceptos" role="tablist" aria-label="Concepto filosófico">
            {CONCEPTOS.map((x, i) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                id={`concepto-${x.id}`}
                aria-selected={i === elegido}
                aria-controls="concepto-panel"
                tabIndex={i === elegido ? 0 : -1}
                onClick={() => setElegido(i)}
                onKeyDown={(e) => teclasPestanas(e, i, CONCEPTOS.length, setElegido)}
              >
                <Texto texto={x.nombre} />
              </button>
            ))}
          </div>
          <div className="concepto" role="tabpanel" id="concepto-panel" aria-labelledby={`concepto-${c.id}`} key={c.id}>
            <div className="concepto-lado griega">
              <p className="concepto-titulo">Interpretación griega</p>
              <p>{c.griega}</p>
            </div>
            <ArrowRight className="concepto-flecha" aria-hidden />
            <div className="concepto-lado biblica">
              <p className="concepto-titulo">Adaptación bíblica/cristiana</p>
              <p>{c.biblica}</p>
            </div>
            <div className="concepto-pasajes">
              <p className="concepto-titulo">Pasajes relevantes</p>
              <ul>
                {c.pasajes.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
