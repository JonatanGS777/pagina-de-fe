import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, ChevronDown, ChevronUp, Search, X } from 'lucide-react'
import { GLOSARIO, SECCIONES, type Bloque } from './contenido'
import { hallazgosPorSeccion, librosCitados, normalizar } from './texto'
import { LecturaContexto, Texto } from './Marcado'
import { Comparador } from './Comparador'
import { Codices } from './Codices'

const LIBROS = librosCitados()

interface Nota {
  clave: string
  izquierda: number
  arriba: number
}

function BloqueDe({ b, expandido }: { b: Bloque; expandido: boolean }) {
  switch (b.tipo) {
    case 'p':
      return (
        <p>
          <Texto texto={b.texto} />
        </p>
      )
    case 'h3':
      return (
        <h3 id={b.id}>
          <Texto texto={b.texto} />
        </h3>
      )
    case 'h4':
      return (
        <h4>
          <Texto texto={b.texto} />
        </h4>
      )
    case 'lista':
      return (
        <ul className="lista">
          {b.items.map((t, i) => (
            <li key={i}>
              <Texto texto={t} />
            </li>
          ))}
        </ul>
      )
    case 'comparador':
      return <Comparador expandido={expandido} />
    case 'codices':
      return <Codices codices={b.codices} expandido={expandido} />
    case 'fases':
      return (
        <ol className="fases">
          {b.fases.map((f) => (
            <li key={f.periodo}>
              <h4>
                <Texto texto={f.periodo} />
              </h4>
              <p>
                <Texto texto={f.intro} />
              </p>
              <ul className="lista">
                {f.items.map((t, i) => (
                  <li key={i}>
                    <Texto texto={t} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )
  }
}

/**
 * El estudio completo: índice que sigue la lectura, búsqueda sin tildes,
 * pasajes bíblicos por libro y términos con su definición.
 */
export function Lectura() {
  const [consulta, setConsulta] = useState('')
  const [libro, setLibro] = useState<string | null>(null)
  const diferida = useDeferredValue(consulta)
  const buscando = normalizar(diferida.trim()).length >= 2
  const activa = libro !== null || buscando
  const firma = libro ? `libro:${libro}` : `texto:${normalizar(diferida.trim())}`

  const porSeccion = useMemo(
    () => (activa ? hallazgosPorSeccion(libro ? '' : diferida, libro) : null),
    [activa, diferida, libro],
  )
  const total = porSeccion ? Object.values(porSeccion).reduce((a, b) => a + b, 0) : 0

  // El hallazgo actual solo vale para la búsqueda en que se eligió.
  const [posicion, setPosicion] = useState({ firma: '', i: -1 })
  const actualHallazgo = posicion.firma === firma ? posicion.i : -1

  const [actual, setActual] = useState(SECCIONES[0].id)
  const [nota, setNota] = useState<Nota | null>(null)
  const secciones = useRef(new Map<string, HTMLElement>())
  const cuerpo = useRef<HTMLDivElement>(null)
  const lista = useRef<HTMLOListElement>(null)
  const notaRef = useRef<HTMLDivElement>(null)

  const suave = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // El índice marca la sección que se está leyendo.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (vistas) => {
        const visible = vistas
          .filter((v) => v.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActual((visible.target as HTMLElement).dataset.id!)
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )
    secciones.current.forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])

  // En el celular el índice es una franja: se desliza hasta la sección actual.
  useEffect(() => {
    const ol = lista.current
    const li = ol?.querySelector<HTMLElement>('li.actual')
    if (!ol || !li || ol.scrollWidth <= ol.clientWidth) return
    ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' })
  }, [actual])

  // Marca el hallazgo actual en el texto.
  useEffect(() => {
    const marcas = cuerpo.current?.querySelectorAll('mark.hallazgo') ?? []
    marcas.forEach((m, i) => m.classList.toggle('actual', i === actualHallazgo))
  })

  // La nota de un término se cierra con Escape o al hacer clic fuera.
  useEffect(() => {
    if (!nota) return
    const cerrar = () => setNota(null)
    const alClic = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (!el.closest('.termino, .nota-termino')) cerrar()
    }
    const alTecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar()
    document.addEventListener('click', alClic)
    document.addEventListener('keydown', alTecla)
    return () => {
      document.removeEventListener('click', alClic)
      document.removeEventListener('keydown', alTecla)
    }
  }, [nota])

  const contexto = useMemo(
    () => ({
      consulta: libro ? '' : diferida,
      libro,
      abrirTermino: (clave: string, boton: HTMLElement) => {
        const r = boton.getBoundingClientRect()
        const ancho = Math.min(300, window.innerWidth - 24)
        const izquierda = Math.max(12, Math.min(r.left, window.innerWidth - ancho - 12))
        // Se ubica en la página (no en la pantalla) para que acompañe al texto al desplazarse.
        const abajo = r.bottom + 170 < window.innerHeight
        const arriba = (abajo ? r.bottom + 8 : Math.max(12, r.top - 160)) + window.scrollY
        setNota((n) => (n?.clave === clave ? null : { clave, izquierda, arriba }))
      },
    }),
    [diferida, libro],
  )

  const irSeccion = (id: string) => {
    secciones.current.get(id)?.scrollIntoView({ behavior: suave() ? 'smooth' : 'auto', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  const irHallazgo = (paso: number) => {
    const marcas = cuerpo.current?.querySelectorAll<HTMLElement>('mark.hallazgo')
    if (!marcas?.length) return
    const i =
      ((((actualHallazgo === -1 && paso < 0 ? 0 : actualHallazgo) + paso) % marcas.length) + marcas.length) %
      marcas.length
    setPosicion({ firma, i })
    marcas[i].scrollIntoView({ behavior: suave() ? 'smooth' : 'auto', block: 'center' })
  }

  const limpiar = () => {
    setConsulta('')
    setLibro(null)
  }

  const termino = nota ? GLOSARIO.find((g) => g.clave === nota.clave) : null
  const indiceActual = SECCIONES.findIndex((s) => s.id === actual)

  return (
    <LecturaContexto.Provider value={contexto}>
      <div className="herramientas">
        <div className="buscador">
          <label htmlFor="buscar-estudio">Buscar en el estudio</label>
          <div className="buscador-campo">
            <Search aria-hidden />
            <input
              id="buscar-estudio"
              type="search"
              value={consulta}
              placeholder="Por ejemplo: demiurgo, Valentín, Nag Hammadi"
              autoComplete="off"
              onChange={(e) => {
                setConsulta(e.target.value)
                setLibro(null)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  irHallazgo(e.shiftKey ? -1 : 1)
                }
              }}
            />
          </div>
        </div>
        <div className="pasajes" role="group" aria-labelledby="titulo-pasajes">
          <p id="titulo-pasajes" className="pasajes-titulo">
            <BookOpen aria-hidden /> Pasajes bíblicos citados
          </p>
          <div className="pasajes-libros">
            {LIBROS.map(({ libro: l, veces }) => (
              <button
                key={l}
                type="button"
                aria-pressed={libro === l}
                onClick={() => {
                  setLibro((x) => (x === l ? null : l))
                  setConsulta('')
                }}
              >
                {l} <span>{veces}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lectura">
        <aside className="indice" aria-label="Índice del estudio">
          <ol ref={lista}>
            {SECCIONES.map((s, i) => {
              const n = porSeccion?.[s.id] ?? 0
              const clases = [
                s.id === actual ? 'actual' : '',
                i < indiceActual ? 'leida' : '',
                porSeccion && n === 0 ? 'apagada' : '',
              ]
              return (
                <li key={s.id} className={clases.filter(Boolean).join(' ')}>
                  <a
                    href={`#${s.id}`}
                    aria-current={s.id === actual ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      irSeccion(s.id)
                    }}
                  >
                    {s.corto}
                    {porSeccion && n > 0 && <span className="indice-cuenta">{n}</span>}
                  </a>
                </li>
              )
            })}
          </ol>
        </aside>

        <div className="cuerpo" ref={cuerpo}>
          {SECCIONES.map((s) => (
            <section
              key={s.id}
              id={s.id}
              data-id={s.id}
              className="capitulo"
              aria-labelledby={`titulo-${s.id}`}
              ref={(el) => {
                if (el) secciones.current.set(s.id, el)
                else secciones.current.delete(s.id)
              }}
            >
              <h2 id={`titulo-${s.id}`}>
                <Texto texto={s.titulo} />
              </h2>
              {s.bloques.map((b, i) => (
                <BloqueDe key={i} b={b} expandido={activa} />
              ))}
            </section>
          ))}
        </div>
      </div>

      {activa && (
        <div className="navegador" role="region" aria-label="Resultados">
          <p aria-live="polite">
            {total === 0
              ? libro
                ? `${libro} no se cita en el estudio.`
                : 'No aparece en el estudio.'
              : actualHallazgo >= 0
                ? `${actualHallazgo + 1} de ${total}`
                : libro
                  ? `${libro}: ${total === 1 ? '1 cita' : `${total} citas`}`
                  : total === 1
                    ? '1 resultado'
                    : `${total} resultados`}
          </p>
          <button type="button" onClick={() => irHallazgo(-1)} disabled={!total} aria-label="Anterior">
            <ChevronUp aria-hidden />
          </button>
          <button type="button" onClick={() => irHallazgo(1)} disabled={!total} aria-label="Siguiente">
            <ChevronDown aria-hidden />
          </button>
          <button type="button" onClick={limpiar} aria-label="Quitar la búsqueda">
            <X aria-hidden />
          </button>
        </div>
      )}

      {nota && termino && (
        <div
          ref={notaRef}
          className="nota-termino"
          role="dialog"
          aria-label={termino.nombre}
          style={{ left: nota.izquierda, top: nota.arriba }}
        >
          <p className="nota-nombre">{termino.nombre}</p>
          <p>{termino.definicion}</p>
          <button type="button" onClick={() => setNota(null)} aria-label="Cerrar">
            <X aria-hidden />
          </button>
        </div>
      )}
    </LecturaContexto.Provider>
  )
}
