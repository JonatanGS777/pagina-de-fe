import { useEffect, useRef, useState } from 'react'
import { Box, Layers } from 'lucide-react'
import { CUBIERTAS, ESTACIONES } from './datos'

// Vista lateral en corte, a 18 unidades por codo. Suelo en y = 480; la tienda mide 30 × 10 codos.
const SUELO = 480
const ANCHO_ESCENA = 1500
const TIENDA = { x: 800, ancho: 540, alto: 180 }
const VELO_X = 1160
// Franja visible del dibujo: del cielo bajo al suelo.
const ARRIBA = 230
const ALTO_VISTA = 330

/** El sacerdote, con túnica de lino; mueve las piernas mientras camina. */
function Sacerdote({ x, caminando }: { x: number; caminando: boolean }) {
  return (
    <g className={`sacerdote${caminando ? ' caminando' : ''}`} style={{ transform: `translateX(${x}px)` }}>
      <line x1="-5" y1={SUELO - 30} x2="-7" y2={SUELO} className="pierna pierna-a" />
      <line x1="5" y1={SUELO - 30} x2="7" y2={SUELO} className="pierna pierna-b" />
      <path
        d={`M-14,${SUELO - 24} L-10,${SUELO - 74} Q0,${SUELO - 82} 10,${SUELO - 74} L14,${SUELO - 24} Z`}
        className="tunica"
      />
      <rect x="-12" y={SUELO - 54} width="24" height="5" className="cinto" />
      <circle cy={SUELO - 90} r="10" className="cabeza" />
      <path d={`M-10,${SUELO - 96} Q0,${SUELO - 108} 10,${SUELO - 96} Z`} className="mitra" />
    </g>
  )
}

/** «Estructura y componentes» como el camino del sacerdote: de la puerta del atrio al arca. */
export function Camino() {
  const [activa, setActiva] = useState(0)
  const [caminando, setCaminando] = useState(false)
  const [capas, setCapas] = useState(CUBIERTAS.length)
  const [ancho, setAncho] = useState(900)
  const escena = useRef<HTMLDivElement>(null)
  const fichas = useRef<(HTMLElement | null)[]>([])

  // La ficha que pasa por el centro de la pantalla es la estación donde está el sacerdote.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(Number((e.target as HTMLElement).dataset.indice))
      },
      { rootMargin: '-50% 0px -45% 0px' },
    )
    fichas.current.forEach((f) => f && observador.observe(f))
    return () => observador.disconnect()
  }, [])

  // Ancho visible de la escena en unidades del dibujo, según la forma de la pantalla.
  useEffect(() => {
    const el = escena.current
    if (!el) return
    const medir = () => setAncho(Math.min(ANCHO_ESCENA, (ALTO_VISTA * el.clientWidth) / Math.max(1, el.clientHeight)))
    medir()
    const o = new ResizeObserver(medir)
    o.observe(el)
    return () => o.disconnect()
  }, [])

  useEffect(() => {
    setCaminando(true)
    const reloj = window.setTimeout(() => setCaminando(false), 1100)
    return () => window.clearTimeout(reloj)
  }, [activa])

  const estacion = ESTACIONES[activa]
  const vista = Math.max(0, Math.min(ANCHO_ESCENA - ancho, estacion.x - ancho * 0.42))
  const adentro = estacion.x >= TIENDA.x

  const irA = (i: number) => {
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    fichas.current[i]?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'center' })
  }

  return (
    <section className="camino" id="camino" aria-labelledby="titulo-camino">
      <div className="camino-cabecera">
        <span className="section-index">Ficha técnica</span>
        <h2 className="section-title" id="titulo-camino">
          Estructura y componentes
        </h2>
        <div className="section-rule" />
        <p className="section-subtitle">
          Diez elementos, descritos primero a partir del texto bíblico y después mediante conexiones canónicas
          presentadas con prudencia. Baja la página y el sacerdote avanza de la puerta del atrio hasta el arca.
        </p>
      </div>

      <div className="escenario">
        <div ref={escena} className={`escena-lateral${adentro ? ' adentro' : ''}`}>
          <svg viewBox={`0 ${ARRIBA} ${ancho} ${ALTO_VISTA}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="cielo-desierto" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f3d7a3" />
                <stop offset="1" stopColor="#e9c48a" />
              </linearGradient>
            </defs>
            <rect y={ARRIBA} width={ancho} height={ALTO_VISTA} fill="url(#cielo-desierto)" />
            <g className="paneo" style={{ transform: `translateX(${-vista}px)` }}>
              {/* Dunas lejanas */}
              <path
                d={`M0,${SUELO - 40} Q300,${SUELO - 110} 600,${SUELO - 50} T1200,${SUELO - 60} T1800,${SUELO - 40} V600 H0 Z`}
                className="duna"
              />
              <rect x="0" y={SUELO} width={ANCHO_ESCENA} height="120" className="suelo" />

              {/* Cerca del atrio: cortinas de lino de 5 codos */}
              <rect x="40" y={SUELO - 90} width="1420" height="90" className="cerca" />
              {Array.from({ length: 29 }, (_, i) => (
                <line key={i} x1={40 + i * 50} y1={SUELO - 96} x2={40 + i * 50} y2={SUELO} className="poste" />
              ))}
              <rect x="120" y={SUELO - 90} width="60" height="90" className="puerta-atrio" />

              {/* Altar de bronce, 5 × 3 codos, con cuernos */}
              <rect x="285" y={SUELO - 54} width="90" height="54" className="bronce" />
              <path d="M285,426 l6,-12 6,12 M369,426 l6,-12 6,12" className="cuernos" />
              <path d="M300,420 q15,-30 30,-8 q10,-26 25,0" className="fuego" />

              {/* Fuente de bronce */}
              <path d={`M535,${SUELO} L545,${SUELO - 40} L575,${SUELO - 40} L585,${SUELO} Z`} className="bronce" />
              <ellipse cx="560" cy={SUELO - 44} rx="34" ry="8" className="bronce" />

              {/* La tienda en corte: tablas al fondo y las cubiertas encima */}
              <rect
                x={TIENDA.x}
                y={SUELO - TIENDA.alto}
                width={TIENDA.ancho}
                height={TIENDA.alto}
                className="interior"
              />
              {Array.from({ length: 21 }, (_, i) => (
                <line
                  key={i}
                  x1={TIENDA.x + i * 27}
                  y1={SUELO - TIENDA.alto}
                  x2={TIENDA.x + i * 27}
                  y2={SUELO}
                  className="tabla-oro"
                />
              ))}
              {CUBIERTAS.map((c, i) => (
                <path
                  key={c.nombre}
                  d={`M${TIENDA.x - 6 - i * 6},${SUELO - 30 + i * 0} L${TIENDA.x - 6 - i * 6},${SUELO - TIENDA.alto - 6 - i * 7} L${TIENDA.x + TIENDA.ancho + 6 + i * 6},${SUELO - TIENDA.alto - 6 - i * 7} L${TIENDA.x + TIENDA.ancho + 6 + i * 6},${SUELO - 30}`}
                  className={`cubierta${i < capas ? '' : ' quitada'}`}
                  style={{ stroke: c.color }}
                />
              ))}
              <rect
                x={TIENDA.x - 4}
                y={SUELO - TIENDA.alto}
                width="8"
                height={TIENDA.alto}
                className="cortina-entrada"
              />

              {/* Lugar santo: candelero, mesa y altar del incienso */}
              <g className="candelero">
                <line x1="930" y1={SUELO} x2="930" y2={SUELO - 70} />
                {[-24, -12, 12, 24].map((d) => (
                  <path key={d} d={`M930,${SUELO - 40} Q${930 + d},${SUELO - 40} ${930 + d},${SUELO - 70}`} />
                ))}
                {[-24, -12, 0, 12, 24].map((d) => (
                  <circle key={d} cx={930 + d} cy={SUELO - 74} r="3.5" className="llama" />
                ))}
              </g>
              <rect x="985" y={SUELO - 27} width="50" height="27" className="oro" />
              <rect x="990" y={SUELO - 34} width="40" height="7" className="panes" />
              <rect x="1100" y={SUELO - 36} width="20" height="36" className="oro" />
              <path d="M1110,440 q-6,-14 0,-24 q6,-10 0,-20" className="humo" />

              {/* Velo y lugar santísimo */}
              <rect x={VELO_X - 3} y={SUELO - TIENDA.alto} width="6" height={TIENDA.alto} className="velo" />
              <rect x="1220" y={SUELO - 27} width="60" height="27" className="oro" />
              <path d="M1222,453 q8,-26 24,-14 M1278,453 q-8,-26 -24,-14" className="querubines" />
              <circle cx="1250" cy={SUELO - 60} r="40" className="gloria" />

              <Sacerdote x={estacion.x} caminando={caminando} />
            </g>
          </svg>

          <p className="vista-norte">Vista desde el norte: entrada al oriente, lugar santísimo al occidente</p>
          <ol className="estaciones" aria-label="Estaciones del camino">
            {ESTACIONES.map((e, i) => (
              <li key={e.id}>
                <button
                  type="button"
                  aria-current={i === activa ? 'step' : undefined}
                  className={i < activa ? 'pasada' : undefined}
                  onClick={() => irA(i)}
                  title={e.titulo}
                >
                  <span className="solo-lector">{e.titulo}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="fichas">
          {ESTACIONES.map((e, i) => (
            <article
              key={e.id}
              ref={(el) => {
                fichas.current[i] = el
              }}
              data-indice={i}
              className={`ficha-estacion${i === activa ? ' activa' : ''}`}
              id={`estacion-${e.id}`}
            >
              <figure className="plate">
                <img src={e.imagen} alt={e.alt} loading="lazy" />
                <figcaption className="plate-cap">
                  <span>
                    Estación {i + 1} de {ESTACIONES.length}
                  </span>
                  <span>{e.lamina}</span>
                </figcaption>
              </figure>
              <div className="ficha-texto">
                <h3 className="component-title">{e.titulo}</h3>
                <p className="component-ref">{e.referencia}</p>
                <div className="component-desc">
                  <h4>Descripción</h4>
                  <p>{e.descripcion}</p>
                </div>
                <div className="component-sym">
                  <h4>Lectura canónica</h4>
                  <p>{e.lectura}</p>
                </div>

                {e.id === 'tienda' && (
                  <div className="capas">
                    <h4>
                      <Layers aria-hidden /> Las cuatro cubiertas
                    </h4>
                    <p className="capas-ayuda">Quita o pon las capas y mira el techo de la tienda arriba.</p>
                    <ol>
                      {CUBIERTAS.map((c, j) => (
                        <li key={c.nombre}>
                          <button
                            type="button"
                            aria-pressed={j < capas}
                            onClick={() => setCapas(j < capas ? j : j + 1)}
                          >
                            <i style={{ background: c.color }} aria-hidden="true" />
                            <span>
                              <strong>{c.nombre}</strong>
                              <small>
                                {c.detalle}. {c.referencia}
                              </small>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="enlaces-3d">
                  {e.enlaces3d.map((l) => (
                    <a key={l.href} href={l.href} className="component-3d-link">
                      <Box aria-hidden /> {l.texto}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
