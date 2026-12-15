import { useId, useMemo, useRef, type CSSProperties, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, Search, Waypoints } from 'lucide-react'
import { CATEGORIAS, LIBROS, NOTAS, PUENTES, libro, normalizar, puentesDe, type Testamento } from './datos'

const PUENTES_INDICE = new Map(PUENTES.map((p, i) => [p.figura, i]))

// Alto y ancho de cada lomo, fijos por libro para que el estante no cambie en cada visita.
function medida(nombre: string) {
  let h = 0
  for (const c of nombre) h = (h * 31 + c.charCodeAt(0)) % 997
  return { alto: 132 + (h % 6) * 9, ancho: 30 + Math.min(nombre.length, 14) * 1.1 }
}

interface Props {
  elegido: string
  alElegir: (id: string) => void
  categoria: string | null
  alFiltrar: (categoria: string | null) => void
  busqueda: string
  alBuscar: (texto: string) => void
  alVerPuente: (indice: number) => void
}

/** «Los 66 libros»: dos estantes, uno por testamento, y el atril con el libro elegido. */
export function Estanteria({ elegido, alElegir, categoria, alFiltrar, busqueda, alBuscar, alVerPuente }: Props) {
  const lomos = useRef(new Map<string, HTMLButtonElement>())
  const atril = useRef<HTMLElement>(null)
  const idBuscar = useId()
  const actual = libro(elegido) ?? LIBROS[0]
  const tono = CATEGORIAS.find((c) => c.nombre === actual.categoria)?.tono
  const q = normalizar(busqueda.trim())

  const coincide = useMemo(() => {
    const ids = new Set<string>()
    for (const l of LIBROS) {
      const porCategoria = !categoria || l.categoria === categoria
      const porTexto = !q || normalizar(`${l.nombre} ${l.subtitulo} ${l.descripcion}`).includes(q)
      if (porCategoria && porTexto) ids.add(l.id)
    }
    return ids
  }, [categoria, q])

  const ir = (indice: number) => {
    const destino = LIBROS[(indice + LIBROS.length) % LIBROS.length]
    alElegir(destino.id)
    lomos.current.get(destino.id)?.focus()
  }

  // Un solo lomo se enfoca con Tab; las flechas recorren los 66.
  const alTeclear = (e: KeyboardEvent, indice: number) => {
    const pasos: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (e.key in pasos) {
      e.preventDefault()
      ir(indice + pasos[e.key])
    } else if (e.key === 'Home') {
      e.preventDefault()
      ir(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      ir(LIBROS.length - 1)
    }
  }

  const estante = (t: Testamento) => (
    <div className={`estante estante-${t}`}>
      <header className="estante-cabecera">
        <p className="estante-lema">{NOTAS[t].lema}</p>
        <h3>{NOTAS[t].titulo}</h3>
        <p>{NOTAS[t].texto}</p>
      </header>
      <div className="tabla" role="group" aria-label={`Libros del ${NOTAS[t].titulo}`}>
        {CATEGORIAS.filter((c) => c.testamento === t).map((c) => (
          <div key={c.nombre} className="grupo-lomos" style={{ '--tono': c.tono } as CSSProperties}>
            <div className="lomos">
              {LIBROS.filter((l) => l.categoria === c.nombre).map((l) => {
                const { alto, ancho } = medida(l.nombre)
                const indice = l.orden - 1
                return (
                  <button
                    key={l.id}
                    ref={(el) => {
                      if (el) lomos.current.set(l.id, el)
                    }}
                    type="button"
                    className={`lomo${l.id === actual.id ? ' sacado' : ''}${coincide.has(l.id) ? '' : ' apagado'}`}
                    style={{ height: alto, width: ancho }}
                    tabIndex={l.id === actual.id ? 0 : -1}
                    aria-pressed={l.id === actual.id}
                    onClick={() => {
                      alElegir(l.id)
                      if (window.innerWidth <= 1000)
                        atril.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
                    }}
                    onKeyDown={(e) => alTeclear(e, indice)}
                  >
                    <span>{l.nombre}</span>
                  </button>
                )
              })}
            </div>
            <span className="grupo-nombre">{c.nombre}</span>
          </div>
        ))}
      </div>
      <details className="notas">
        <summary>Notas sobre {NOTAS[t].titulo.replace(/^El /, 'el ')}</summary>
        <div className="notas-columnas">
          <div>
            <h4>Aspectos importantes</h4>
            <ul>
              {NOTAS[t].aspectos.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{NOTAS[t].conexiones.titulo}</h4>
            <ul>
              {NOTAS[t].conexiones.puntos.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </div>
  )

  const puentes = puentesDe(actual.id)

  return (
    <section className="biblioteca" id="biblioteca" aria-labelledby="titulo-biblioteca">
      <div className="container">
        <header className="biblioteca-cabecera">
          <h2 id="titulo-biblioteca">Los 66 libros</h2>
          <p>Saca un libro del estante para leer de qué trata. Con el teclado, las flechas recorren los 66.</p>
        </header>

        <div className="biblioteca-mandos">
          <div className="buscador">
            <label htmlFor={idBuscar} className="solo-lector">
              Buscar un libro
            </label>
            <Search aria-hidden />
            <input
              id={idBuscar}
              type="search"
              placeholder="Buscar: éxodo, sabiduría, cartas..."
              value={busqueda}
              onChange={(e) => alBuscar(e.target.value)}
            />
          </div>
          <div className="filtros" role="group" aria-label="Categorías">
            <button type="button" aria-pressed={categoria === null} onClick={() => alFiltrar(null)}>
              Todos
            </button>
            {CATEGORIAS.map((c) => (
              <button
                key={c.nombre}
                type="button"
                aria-pressed={categoria === c.nombre}
                onClick={() => alFiltrar(categoria === c.nombre ? null : c.nombre)}
                style={{ '--tono': c.tono } as CSSProperties}
              >
                {c.nombre}
              </button>
            ))}
          </div>
          <p className="cuenta" aria-live="polite">
            {coincide.size === LIBROS.length
              ? '66 libros'
              : coincide.size === 0
                ? 'Ningún libro coincide. Prueba con otra palabra o quita el filtro.'
                : `${coincide.size} de 66 libros encendidos`}
          </p>
        </div>

        <div className="sala">
          <div className="estantes">
            {estante('at')}
            {estante('nt')}
          </div>

          <aside ref={atril} className="atril" aria-live="polite" style={{ '--tono': tono } as CSSProperties}>
            <p className="atril-lugar">
              {actual.categoria}, libro {actual.orden} de 66
            </p>
            <h3>{actual.nombre}</h3>
            <p className="atril-subtitulo">{actual.subtitulo}</p>
            <p className="atril-texto">{actual.descripcion}</p>

            {puentes.length > 0 && (
              <div className="atril-puentes">
                <h4>
                  <Waypoints aria-hidden /> Puentes con el otro testamento
                </h4>
                <ul>
                  {puentes.map((p) => (
                    <li key={p.figura}>
                      <button type="button" onClick={() => alVerPuente(PUENTES_INDICE.get(p.figura) ?? 0)}>
                        {p.figura}
                        <small>
                          {p.at.cita} y {p.nt.cita}
                        </small>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="atril-mandos">
              <button type="button" onClick={() => ir(actual.orden - 2)} aria-label="Libro anterior">
                <ChevronLeft aria-hidden />
              </button>
              <span>{actual.testamento === 'at' ? 'Antiguo' : 'Nuevo'} Testamento</span>
              <button type="button" onClick={() => ir(actual.orden)} aria-label="Libro siguiente">
                <ChevronRight aria-hidden />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
