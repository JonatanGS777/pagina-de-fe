import { useEffect, useRef } from 'react'
import { ArrowDownRight, X } from 'lucide-react'
import { SECCIONES } from './contenido'
import { CUENTAS, GRUPOS, mencionesDe, ORDENES, type Orden } from './texto'
import { Texto } from './Marcado'

const TITULO_SECCION = new Map(SECCIONES.map((s) => [s.id, s.titulo]))

interface Props {
  elegida: Orden | null
  elegir: (id: string | null) => void
  irA: (ancla: string) => void
}

/** Las órdenes del texto como piezas de un pavimento; al tocar una se ven sus menciones. */
export function Mapa({ elegida, elegir, irA }: Props) {
  const detalle = useRef<HTMLDivElement>(null)

  // En el celular el detalle queda debajo de las piezas: se baja hasta él.
  useEffect(() => {
    if (!elegida || !detalle.current) return
    const caja = detalle.current.getBoundingClientRect()
    if (caja.top > window.innerHeight || caja.bottom < 0) detalle.current.scrollIntoView({ block: 'nearest' })
  }, [elegida])

  return (
    <div className="mapa">
      <div className="mapa-cabeza">
        <h2 id="titulo-mapa">Mapa de órdenes</h2>
        <p>
          Las {ORDENES.length} órdenes y grupos que nombra el texto. Toca una para ver cada frase donde aparece y
          marcarla en la lectura.
        </p>
      </div>

      {GRUPOS.map((g) => (
        <section key={g.id} className={`mapa-grupo grupo-${g.id}`} aria-labelledby={`grupo-${g.id}`}>
          <h3 id={`grupo-${g.id}`}>{g.nombre}</h3>
          <ul className="piezas">
            {g.ordenes.map((o) => {
              const activa = elegida?.id === o.id
              const n = CUENTAS[o.id]
              return (
                <li key={o.id}>
                  <button
                    type="button"
                    className="pieza"
                    aria-pressed={activa}
                    onClick={() => elegir(activa ? null : o.id)}
                  >
                    <span className="pieza-nombre">{o.nombre}</span>
                    <span className="pieza-cuenta">
                      {n} {n === 1 ? 'mención' : 'menciones'}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <div ref={detalle} className="detalle" aria-live="polite">
        {elegida ? (
          <>
            <div className="detalle-cabeza">
              <h3>{elegida.nombre}</h3>
              <button
                type="button"
                className="detalle-cerrar"
                onClick={() => elegir(null)}
                aria-label="Quitar la selección"
              >
                <X aria-hidden />
              </button>
            </div>
            <ol className="menciones">
              {mencionesDe(elegida).map((m, i) => (
                <li key={i}>
                  <blockquote>
                    <Texto texto={m.oracion} orden={elegida} />
                  </blockquote>
                  <button type="button" className="mencion-ir" onClick={() => irA(m.parrafo.ancla)}>
                    <ArrowDownRight aria-hidden />
                    {m.parrafo.numero === 0
                      ? 'Introducción'
                      : `Sección ${m.parrafo.numero}: ${TITULO_SECCION.get(m.parrafo.seccion)}`}
                  </button>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p className="detalle-vacio">Elige una pieza del mapa para ver sus menciones.</p>
        )}
      </div>
    </div>
  )
}
