import { useEffect, useRef, useState } from 'react'
import { Coins, Crown, Eye, Gavel, KeyRound, LockOpen, Scale, Split, X, type LucideIcon } from 'lucide-react'
import { DOCTRINAS, libroDe, librosCitados } from './doctrinas'

const ICONO: Record<string, LucideIcon> = {
  libertinaje: LockOpen,
  senorio: Crown,
  juicio: Scale,
  mercantilismo: Coins,
  revelaciones: Eye,
  division: Split,
  gnosticismo: KeyRound,
  liderazgo: Gavel,
}

const LIBROS = librosCitados()

/**
 * Las ocho doctrinas como entradas de lectura: índice lateral que sigue la lectura
 * y un filtro por libro bíblico que muestra cuáles denuncia cada libro.
 */
export function Territorios() {
  const [libro, setLibro] = useState<string | null>(null)
  const [actual, setActual] = useState(DOCTRINAS[0].id)
  const entradas = useRef(new Map<string, HTMLElement>())
  const lista = useRef<HTMLOListElement>(null)

  // En el celular el índice es una franja: se desliza para dejar a la vista la doctrina actual.
  useEffect(() => {
    const ol = lista.current
    const li = ol?.querySelector<HTMLElement>('li.actual')
    if (!ol || !li || ol.scrollWidth <= ol.clientWidth) return
    ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' })
  }, [actual])

  // El índice marca la doctrina que se está leyendo.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (vistas) => {
        const visible = vistas
          .filter((v) => v.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActual((visible.target as HTMLElement).dataset.id!)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    entradas.current.forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])

  const coincide = (citas: string[]) => !libro || citas.some((c) => libroDe(c) === libro)
  const cuantas = libro ? DOCTRINAS.filter((d) => coincide(d.citas)).length : DOCTRINAS.length

  const ir = (id: string) => {
    const el = entradas.current.get(id)
    if (!el) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <div className="territorios">
      <div className="filtro" role="group" aria-label="Ver por libro de la Biblia">
        <p className="filtro-titulo">Ver por libro de la Biblia</p>
        <div className="filtro-libros">
          {LIBROS.map(({ libro: l, cuantas: n }) => (
            <button
              key={l}
              type="button"
              aria-pressed={libro === l}
              className={libro === l ? 'activo' : ''}
              onClick={() => setLibro((x) => (x === l ? null : l))}
            >
              {l} <span>{n}</span>
            </button>
          ))}
        </div>
        <p className="filtro-estado" aria-live="polite">
          {libro ? (
            <>
              {libro} denuncia {cuantas === 1 ? 'una doctrina' : `${cuantas} de las ocho doctrinas`}.{' '}
              <button type="button" className="filtro-quitar" onClick={() => setLibro(null)}>
                <X aria-hidden /> Ver todas
              </button>
            </>
          ) : (
            'Elige un libro para ver qué doctrinas denuncia.'
          )}
        </p>
      </div>

      <div className="territorios-cuerpo">
        <aside className="indice" aria-label="Índice de doctrinas">
          <ol ref={lista}>
            {DOCTRINAS.map((d) => {
              const Icono = ICONO[d.id]
              return (
                <li key={d.id} className={`${actual === d.id ? 'actual' : ''}${coincide(d.citas) ? '' : ' apagada'}`}>
                  <a
                    href={`#${d.id}`}
                    aria-current={actual === d.id ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      ir(d.id)
                    }}
                  >
                    <Icono aria-hidden />
                    {d.nombre}
                  </a>
                </li>
              )
            })}
          </ol>
        </aside>

        <div className="entradas">
          {DOCTRINAS.map((d) => {
            const Icono = ICONO[d.id]
            const visible = coincide(d.citas)
            return (
              <article
                key={d.id}
                id={d.id}
                data-id={d.id}
                ref={(el) => {
                  if (el) entradas.current.set(d.id, el)
                  else entradas.current.delete(d.id)
                }}
                className={`entrada-doctrina${visible ? '' : ' apagada'}`}
                aria-labelledby={`nombre-${d.id}`}
              >
                <div className="entrada-sello" aria-hidden="true">
                  <Icono />
                </div>
                <div>
                  <h3 id={`nombre-${d.id}`}>{d.nombre}</h3>
                  <p className="entrada-descripcion">{d.descripcion}</p>
                  <p className="entrada-citas-titulo">Lo denuncia la Escritura</p>
                  <ul className="entrada-citas">
                    {d.citas.map((c) => (
                      <li key={c} className={libro && libroDe(c) === libro ? 'marcada' : ''}>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
