import { useEffect, useRef, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { LIBROS, PUENTES, libro } from './datos'

// Eje: los 66 libros en orden, de izquierda a derecha.
const ANCHO = 1000
const BASE = 330
const x = (orden: number) => 24 + ((orden - 1) * (ANCHO - 48)) / 65

function arco(desde: number, hasta: number) {
  const [a, b] = [x(desde), x(hasta)]
  const alto = Math.min(300, (b - a) * 0.62)
  return `M${a},${BASE} C${a},${BASE - alto} ${b},${BASE - alto} ${b},${BASE}`
}

const ordenDe = (id: string) => libro(id)?.orden ?? 1

interface Props {
  activo: number
  alElegir: (indice: number) => void
  alVerLibro: (id: string) => void
}

/** «Donde las corrientes se encuentran»: cada figura del AT unida por un arco a su cumplimiento en el NT. */
export function Puente({ activo, alElegir, alVerLibro }: Props) {
  const [encima, setEncima] = useState<string | null>(null)
  const [dibujado, setDibujado] = useState(false)
  const figura = useRef<HTMLDivElement>(null)

  // Los arcos se trazan la primera vez que el puente entra en pantalla.
  useEffect(() => {
    const el = figura.current
    if (!el) return
    const observador = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDibujado(true)
          observador.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  const p = PUENTES[activo]
  const enPuentes = new Set(PUENTES.flatMap((q) => [q.at.libro, q.nt.libro]))
  const resaltado = (i: number) =>
    i === activo || (encima !== null && (PUENTES[i].at.libro === encima || PUENTES[i].nt.libro === encima))

  return (
    <section className="puente" id="puente" aria-labelledby="titulo-puente">
      <div className="container">
        <header className="puente-cabecera">
          <p className="puente-lema">Donde las corrientes se encuentran</p>
          <h2 id="titulo-puente">Figuras bíblicas: de Antiguo a Nuevo Testamento</h2>
          <p>
            Descubre las conexiones tipológicas entre ambos testamentos, donde personas, objetos y eventos del Antiguo
            Testamento prefiguran a Cristo y su obra. Cada arco une una figura con el pasaje que la cita en el Nuevo.
          </p>
        </header>

        <div ref={figura} className={`arcos${dibujado ? ' dibujado' : ''}`}>
          <svg
            viewBox={`0 0 ${ANCHO} 400`}
            role="img"
            aria-label={`${PUENTES.length} arcos entre libros del Antiguo y del Nuevo Testamento`}
          >
            <defs>
              <linearGradient id="corriente" x1="0" x2="1">
                <stop offset="0" stopColor="var(--piedra-lt)" />
                <stop offset="0.6" stopColor="var(--confluencia)" />
                <stop offset="1" stopColor="var(--cielo-lt)" />
              </linearGradient>
            </defs>

            {/* Los cuatrocientos años entre Malaquías y Mateo. */}
            <line
              x1={(x(39) + x(40)) / 2}
              x2={(x(39) + x(40)) / 2}
              y1={BASE - 326}
              y2={BASE + 6}
              className="silencio"
            />
            <text x={(x(39) + x(40)) / 2} y={BASE - 338} textAnchor="middle" className="silencio-texto">
              Entre Malaquías y Mateo
            </text>

            {PUENTES.map((q, i) => (
              <g key={q.figura} className={`arco${resaltado(i) ? ' resaltado' : ''}${i === activo ? ' activo' : ''}`}>
                <path
                  d={arco(ordenDe(q.at.libro), ordenDe(q.nt.libro))}
                  pathLength={1}
                  className="arco-trazo"
                  style={{ transitionDelay: `${i * 70}ms` }}
                />
                <path
                  d={arco(ordenDe(q.at.libro), ordenDe(q.nt.libro))}
                  className="arco-toque"
                  onClick={() => alElegir(i)}
                  aria-hidden="true"
                />
              </g>
            ))}

            {LIBROS.map((l) => {
              const conPuente = enPuentes.has(l.id)
              const marcado = l.id === p.at.libro || l.id === p.nt.libro || l.id === encima
              return (
                <g
                  key={l.id}
                  className={`marca marca-${l.testamento}${conPuente ? ' con-puente' : ''}${marcado ? ' marcado' : ''}`}
                  onMouseEnter={() => conPuente && setEncima(l.id)}
                  onMouseLeave={() => setEncima(null)}
                >
                  <rect x={x(l.orden) - 4} y={BASE} width="8" height={conPuente ? 14 : 8} rx="1.5" />
                  {(conPuente || marcado) && (
                    <text x={x(l.orden)} y={BASE + 24} transform={`rotate(70 ${x(l.orden)} ${BASE + 24})`}>
                      {l.nombre}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <div className="puente-detalle" aria-live="polite">
          <p className="puente-figura">{p.figura}</p>
          <div className="orillas">
            <button type="button" className="orilla orilla-at" onClick={() => alVerLibro(p.at.libro)}>
              <small>Antiguo Testamento</small>
              <strong>{p.at.cita}</strong>
              <span>
                <BookOpen aria-hidden /> Ver {libro(p.at.libro)?.nombre} en el estante
              </span>
            </button>
            <div className="orillas-union" aria-hidden="true" />
            <button type="button" className="orilla orilla-nt" onClick={() => alVerLibro(p.nt.libro)}>
              <small>Nuevo Testamento</small>
              <strong>{p.nt.cita}</strong>
              <span>
                <BookOpen aria-hidden /> Ver {libro(p.nt.libro)?.nombre} en el estante
              </span>
            </button>
          </div>
          <p className="puente-nota">{p.nota}</p>
        </div>

        <ol className="puente-lista" aria-label="Las figuras">
          {PUENTES.map((q, i) => (
            <li key={q.figura}>
              <button type="button" aria-pressed={i === activo} onClick={() => alElegir(i)}>
                {q.figura}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
