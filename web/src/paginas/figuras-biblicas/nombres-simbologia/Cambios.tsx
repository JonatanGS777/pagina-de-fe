import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { CAMBIOS } from './lexico'

/** «Un nombre nuevo»: seis personas cuyo nombre cambió; al tocar, el nombre viejo da paso al nuevo. */
export function Cambios() {
  const [vueltos, setVueltos] = useState<ReadonlySet<string>>(() => new Set())

  const voltear = (clave: string) =>
    setVueltos((v) => {
      const n = new Set(v)
      if (n.has(clave)) n.delete(clave)
      else n.add(clave)
      return n
    })

  return (
    <section className="cambios" aria-labelledby="titulo-cambios">
      <h2 className="category-heading" id="titulo-cambios">
        Un nombre nuevo
      </h2>
      <p className="cambios-intro">
        En la Escritura, recibir un nombre nuevo marca un momento de la historia con Dios. Toca cada tarjeta para ver el
        cambio.
      </p>
      <ul className="cambios-lista">
        {CAMBIOS.map((c) => {
          const vuelto = vueltos.has(c.antes)
          return (
            <li key={c.antes}>
              <button
                type="button"
                className={`cambio${vuelto ? ' vuelto' : ''}`}
                aria-pressed={vuelto}
                onClick={() => voltear(c.antes)}
                aria-label={`${c.antes} pasa a llamarse ${c.despues}`}
              >
                <span className="cambio-nombres" aria-hidden="true">
                  <span className="cambio-antes">{c.antes}</span>
                  <span className="cambio-despues">{c.despues}</span>
                </span>
                <span className="cambio-motivo">{c.motivo}</span>
                <span className="cambio-ref">
                  <RefreshCw aria-hidden /> {c.referencia}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
