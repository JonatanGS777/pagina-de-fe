import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronLeft, ChevronRight, Link2, ListChecks, Search } from 'lucide-react'
import { PREGUNTAS } from './preguntas'
import { buscar, guardarLeidas, leerLeidas, preguntaDelAncla, type Coincidencia } from './dialogo'

const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
const TOTAL = PREGUNTAS.length

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Corona de laurel que se cierra a medida que se leen las preguntas. */
function Corona({ leidas }: { leidas: number }) {
  const r = 26
  const largo = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 64 64" className="corona" aria-hidden="true">
      <circle cx="32" cy="32" r={r} className="corona-fondo" />
      <circle
        cx="32"
        cy="32"
        r={r}
        className="corona-avance"
        strokeDasharray={largo}
        strokeDashoffset={largo * (1 - leidas / TOTAL)}
      />
      <text x="32" y="37" textAnchor="middle" className="corona-numero">
        {leidas}
      </text>
    </svg>
  )
}

function lugar(c: Coincidencia) {
  if (c.donde === 'pregunta') return null
  if (c.donde === 'planteamiento') return 'en el planteamiento'
  if (c.donde === 'cierre') return 'en la conclusión'
  return `en el argumento ${c.donde}`
}

/** «Preguntas fundamentales» como diálogo en el ágora, argumento por argumento. */
export function Agora() {
  const [actual, setActual] = useState(() => preguntaDelAncla(location.hash, TOTAL) ?? 0)
  const [paso, setPaso] = useState(0)
  const [busqueda, setBusqueda] = useState('')
  const [leidas, setLeidas] = useState<Set<number>>(leerLeidas)
  const [aviso, setAviso] = useState('')
  const escena = useRef<HTMLDivElement>(null)
  const idBuscar = useId()

  const pregunta = PREGUNTAS[actual]
  const total = pregunta.argumentos.length
  const completa = paso >= total
  const coincidencias = useMemo(() => buscar(PREGUNTAS, busqueda), [busqueda])

  // Al llegar al último argumento, la pregunta queda marcada como recorrida.
  useEffect(() => {
    if (!completa || leidas.has(actual)) return
    const nuevas = new Set(leidas).add(actual)
    setLeidas(nuevas)
    guardarLeidas(nuevas)
  }, [completa, actual, leidas])

  // Si alguien llega con #pregunta-4, se abre esa pregunta y se baja hasta ella.
  useEffect(() => {
    const alCambiarAncla = () => {
      const i = preguntaDelAncla(location.hash, TOTAL)
      if (i === null) return
      setActual(i)
      setPaso(0)
    }
    if (preguntaDelAncla(location.hash, TOTAL) !== null) {
      escena.current?.closest('section')?.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth' })
    }
    window.addEventListener('hashchange', alCambiarAncla)
    return () => window.removeEventListener('hashchange', alCambiarAncla)
  }, [])

  const abrir = (i: number, bajar = false) => {
    setActual(i)
    setPaso(0)
    history.replaceState(null, '', `#pregunta-${i + 1}`)
    if (bajar && window.innerWidth < 900) {
      escena.current?.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' })
    }
    escena.current?.focus({ preventScroll: true })
  }

  const avanzar = () => setPaso((p) => Math.min(p + 1, total))
  const retroceder = () => setPaso((p) => Math.max(p - 1, 0))

  const alTeclear = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      avanzar()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      retroceder()
    }
  }

  const compartir = async () => {
    const enlace = `${location.origin}${location.pathname}#pregunta-${actual + 1}`
    try {
      await navigator.clipboard.writeText(enlace)
      setAviso('Enlace copiado. Pégalo donde quieras compartir esta pregunta.')
    } catch {
      setAviso(`Copia este enlace: ${enlace}`)
    }
    window.setTimeout(() => setAviso(''), 4000)
  }

  const visibles = new Map(coincidencias.map((c) => [c.indice, c]))

  return (
    <section className="agora" id="preguntas" aria-labelledby="titulo-agora">
      <div className="section-title">
        <h2 id="titulo-agora">Preguntas fundamentales</h2>
        <p>
          Respuestas bíblicas y razonadas a las interrogantes más desafiantes para la fe cristiana. Escoge una pregunta
          de la plaza y recorre la respuesta argumento por argumento.
        </p>
      </div>

      <div className="plaza">
        <aside className="stoa" aria-label="Las diez preguntas">
          <div className="stoa-mando">
            <div className="buscador">
              <label htmlFor={idBuscar} className="solo-lector">
                Buscar en las preguntas y respuestas
              </label>
              <Search aria-hidden className="buscador-icono" />
              <input
                id={idBuscar}
                type="search"
                placeholder="Buscar: milagros, Lewis, resurrección..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
            <div className="recorrido">
              <Corona leidas={leidas.size} />
              <p>
                Has recorrido <strong>{leidas.size}</strong> de {TOTAL} preguntas
              </p>
            </div>
          </div>

          {coincidencias.length === 0 && (
            <p className="sin-resultado" role="status">
              Ninguna pregunta ni respuesta menciona «{busqueda.trim()}». Prueba con otra palabra.
            </p>
          )}
          <ol className="columnas">
            {PREGUNTAS.map((p, i) => {
              const c = visibles.get(i)
              if (!c) return null
              const donde = busqueda.trim() ? lugar(c) : null
              return (
                <li key={p.titulo}>
                  <button
                    type="button"
                    className={`columna${i === actual ? ' actual' : ''}${leidas.has(i) ? ' leida' : ''}`}
                    aria-current={i === actual ? 'true' : undefined}
                    onClick={() => abrir(i, true)}
                  >
                    <span className="columna-numero">{ROMANOS[i]}</span>
                    <span className="columna-titulo">
                      {p.titulo}
                      {donde && <small>{donde}</small>}
                    </span>
                    {leidas.has(i) && (
                      <span className="columna-leida" title="Recorrida">
                        <Check aria-label="recorrida" />
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ol>
        </aside>

        <div
          ref={escena}
          className="escena"
          tabIndex={-1}
          onKeyDown={alTeclear}
          aria-label={`Pregunta ${ROMANOS[actual]}. Usa las flechas izquierda y derecha para recorrer los argumentos.`}
        >
          <div className="voz" key={`voz-${actual}`}>
            <p className="voz-origen">Se pregunta en la plaza</p>
            <h3>{pregunta.titulo}</h3>
          </div>

          <div className="respuesta">
            <p className="planteamiento">{pregunta.planteamiento}</p>

            <ol className="argumentos">
              {pregunta.argumentos.slice(0, paso).map((a, i) => (
                <li key={`${actual}-${a.titulo}`} className="argumento">
                  <span className="argumento-numero" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h4>{a.titulo}</h4>
                    <p>{a.cuerpo}</p>
                    {a.escritura && (
                      <blockquote className="inscripcion">
                        <p>«{a.escritura.texto}»</p>
                        <cite>{a.escritura.cita}</cite>
                      </blockquote>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {completa && pregunta.cierre && <p className="cierre">{pregunta.cierre}</p>}
          </div>

          <div className="mandos">
            <div className="pasos" role="group" aria-label="Argumentos">
              {pregunta.argumentos.map((a, i) => (
                <button
                  key={a.titulo}
                  type="button"
                  className={`paso${i < paso ? ' visto' : ''}`}
                  aria-label={`Argumento ${i + 1}: ${a.titulo}`}
                  aria-pressed={i < paso}
                  onClick={() => setPaso(i + 1)}
                />
              ))}
            </div>

            <div className="mandos-botones">
              <button type="button" className="boton-sobrio" onClick={retroceder} disabled={paso === 0}>
                <ChevronLeft aria-hidden /> Anterior
              </button>
              {!completa ? (
                <>
                  <button type="button" className="boton-principal" onClick={avanzar}>
                    {paso === 0 ? 'Escuchar el primer argumento' : `Siguiente argumento (${paso + 1} de ${total})`}
                    <ChevronRight aria-hidden />
                  </button>
                  <button type="button" className="boton-sobrio" onClick={() => setPaso(total)}>
                    <ListChecks aria-hidden /> Ver toda la respuesta
                  </button>
                </>
              ) : (
                actual < TOTAL - 1 && (
                  <button type="button" className="boton-principal" onClick={() => abrir(actual + 1)}>
                    Siguiente pregunta <ChevronRight aria-hidden />
                  </button>
                )
              )}
              <button type="button" className="boton-sobrio" onClick={compartir}>
                <Link2 aria-hidden /> Compartir esta pregunta
              </button>
            </div>
            <p className="aviso" role="status">
              {aviso}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
