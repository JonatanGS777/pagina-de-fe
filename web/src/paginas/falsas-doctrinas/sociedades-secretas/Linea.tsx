import { useRef, type CSSProperties, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EN_ORDEN, fechaDudosa, filas, posicion, SIGLOS, vecinas } from './tiempo'

// Separación mínima entre rótulos de una misma fila (de 0 a 1 de la regla).
const FILAS = filas(0.16)

interface Props {
  elegida: string
  elegir: (id: string) => void
}

/** La regla de nueve siglos con las seis sociedades y, debajo, la ficha de la elegida. */
export function Linea({ elegida, elegir }: Props) {
  const botones = useRef(new Map<string, HTMLButtonElement>())
  const actual = EN_ORDEN.find((s) => s.id === elegida) ?? EN_ORDEN[0]
  const { anterior, siguiente } = vecinas(actual.id)

  // Flechas del teclado: de una sociedad a la siguiente en el tiempo.
  const alTeclado = (evento: KeyboardEvent) => {
    const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[evento.key]
    if (!paso) return
    evento.preventDefault()
    const i = EN_ORDEN.findIndex((s) => s.id === actual.id)
    const destino = EN_ORDEN[Math.min(EN_ORDEN.length - 1, Math.max(0, i + paso))]
    elegir(destino.id)
    botones.current.get(destino.id)?.focus()
  }

  return (
    <div className="linea">
      <div className="regla" role="tablist" aria-label="Sociedades por fecha" onKeyDown={alTeclado}>
        <div className="regla-eje" aria-hidden />
        {SIGLOS.map((anio) => (
          <span key={anio} className="regla-siglo" style={{ '--p': posicion(anio) } as CSSProperties} aria-hidden>
            {anio}
          </span>
        ))}
        {EN_ORDEN.map((s) => {
          const activa = s.id === actual.id
          const estilo = {
            '--p': posicion(s.desde),
            '--fin': posicion(s.hasta ?? s.desde),
            '--fila': FILAS[s.id],
          } as CSSProperties
          return (
            <button
              key={s.id}
              ref={(el) => {
                if (el) botones.current.set(s.id, el)
                else botones.current.delete(s.id)
              }}
              type="button"
              role="tab"
              id={`pestana-${s.id}`}
              aria-selected={activa}
              aria-controls="ficha"
              tabIndex={activa ? 0 : -1}
              className={`hito${s.hasta ? ' hito-tramo' : ''}${fechaDudosa(s) ? ' hito-dudoso' : ''}`}
              style={estilo}
              onClick={() => elegir(s.id)}
            >
              <span className="hito-tramo-barra" aria-hidden />
              <span className="hito-punto" aria-hidden />
              <span className="hito-rotulo">
                <span className="hito-anio">{s.fecha}</span>
                <span className="hito-nombre">{s.nombre}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="regla-leyenda">
        <span>
          <span className="leyenda-punto leyenda-dudoso" aria-hidden /> Fecha que el propio texto pone en duda
        </span>
        <span>
          <span className="leyenda-punto leyenda-tramo" aria-hidden /> Tramo: de la fundación a la disolución, o un
          siglo
        </span>
      </p>

      <article id="ficha" className="ficha" role="tabpanel" aria-labelledby={`pestana-${actual.id}`} key={actual.id}>
        <p className="ficha-anio">{actual.fecha}</p>
        <h3>{actual.nombre}</h3>
        {actual.parrafos.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className="ficha-pasos">
          {anterior ? (
            <button type="button" onClick={() => elegir(anterior.id)}>
              <ChevronLeft aria-hidden />
              <span>
                <small>Antes</small> {anterior.nombre}
              </span>
            </button>
          ) : (
            <span />
          )}
          {siguiente && (
            <button type="button" className="ficha-siguiente" onClick={() => elegir(siguiente.id)}>
              <span>
                <small>Después</small> {siguiente.nombre}
              </span>
              <ChevronRight aria-hidden />
            </button>
          )}
        </div>
      </article>
    </div>
  )
}
