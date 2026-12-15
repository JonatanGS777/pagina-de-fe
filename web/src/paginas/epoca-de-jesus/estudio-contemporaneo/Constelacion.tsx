import { useEffect, useRef, useState } from 'react'
import { LINAJE } from './datos'

// Las ocho promesas suben por el cielo: de Génesis 3:15 (abajo) a Cristo (arriba).
const ESTRELLAS: [number, number][] = [
  [62, 560],
  [156, 500],
  [86, 430],
  [196, 366],
  [118, 296],
  [224, 228],
  [146, 158],
  [228, 72],
]

// Fondo de estrellas pequeñas, fijo para que no cambie en cada visita.
const FONDO: [number, number, number][] = [
  [20, 40, 0.8], [70, 120, 1], [260, 30, 0.7], [280, 160, 1.1], [30, 250, 0.9], [270, 320, 0.8],
  [40, 380, 1], [250, 430, 0.9], [200, 520, 0.7], [280, 560, 1], [110, 590, 0.8], [180, 20, 0.9],
  [10, 470, 0.7], [240, 120, 0.6], [100, 210, 0.6], [180, 300, 0.7], [60, 330, 0.6], [210, 470, 0.6],
]

const TRAZOS = ESTRELLAS.slice(1).map(([x, y], i) => `M${ESTRELLAS[i][0]},${ESTRELLAS[i][1]} L${x},${y}`)

/** El cielo: estrellas encendidas hasta la activa, con las líneas trazadas. */
function Cielo({ activa, alElegir }: { activa: number; alElegir: (i: number) => void }) {
  return (
    <svg viewBox="0 0 300 620" className="cielo" role="group" aria-label="Constelación del linaje mesiánico">
      {FONDO.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className="estrella-fondo" />
      ))}
      {TRAZOS.map((d, i) => (
        <path key={d} d={d} pathLength={1} className={`trazo${i < activa ? ' trazado' : ''}`} />
      ))}
      {ESTRELLAS.map(([x, y], i) => {
        const ultima = i === ESTRELLAS.length - 1
        return (
          <g
            key={i}
            className={`estrella${i <= activa ? ' encendida' : ''}${i === activa ? ' actual' : ''}${ultima ? ' de-jacob' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${LINAJE[i].periodo}: ${LINAJE[i].titulo}`}
            aria-current={i === activa ? 'step' : undefined}
            onClick={() => alElegir(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                alElegir(i)
              }
            }}
          >
            <circle cx={x} cy={y} r={ultima ? 22 : 15} className="halo" />
            <circle cx={x} cy={y} r={ultima ? 6 : 4.2} className="nucleo" />
            <circle cx={x} cy={y} r="18" className="zona" />
            <text x={x + (x > 150 ? -16 : 16)} y={y + 4} textAnchor={x > 150 ? 'end' : 'start'} className="estrella-texto">
              {LINAJE[i].referencia}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** «La historia del linaje mesiánico»: el cielo queda fijo y se enciende al leer. */
export function Constelacion() {
  const [activa, setActiva] = useState(0)
  const capitulos = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActiva(Number((e.target as HTMLElement).dataset.indice))
        }
      },
      // Cuenta el capítulo que pasa por la franja central de la pantalla.
      { rootMargin: '-45% 0px -45% 0px' },
    )
    capitulos.current.forEach((c) => c && observador.observe(c))
    return () => observador.disconnect()
  }, [])

  const irA = (i: number) => {
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    capitulos.current[i]?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'center' })
  }

  return (
    <section className="linaje" id="linaje" aria-labelledby="titulo-linaje">
      <div className="linaje-intro">
        <h2 id="titulo-linaje">La historia del linaje mesiánico</h2>
        <p>
          Descubre cómo Dios orquestó a través de los siglos el cumplimiento de sus promesas mesiánicas, desde Adán hasta
          Cristo.
        </p>
      </div>

      <div className="linaje-cuerpo">
        <div className="linaje-cielo">
          <Cielo activa={activa} alElegir={irA} />
          <p className="cielo-cuenta" aria-hidden="true">
            {activa + 1} de {LINAJE.length}
          </p>
        </div>

        <ol className="capitulos">
          {LINAJE.map((e, i) => (
            <li
              key={e.titulo}
              ref={(el) => {
                capitulos.current[i] = el
              }}
              data-indice={i}
              className={`capitulo${i === activa ? ' activo' : ''}`}
            >
              <p className="capitulo-periodo">{e.periodo}</p>
              <h3>{e.titulo}</h3>
              <p>{e.descripcion}</p>
              <blockquote className="capitulo-versiculo">
                <p>«{e.versiculo}»</p>
                <cite>{e.referencia}</cite>
              </blockquote>
              <p className="capitulo-detalle">{e.detalle}</p>
              <ul className="capitulo-temas" aria-label="Temas">
                {e.temas.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
