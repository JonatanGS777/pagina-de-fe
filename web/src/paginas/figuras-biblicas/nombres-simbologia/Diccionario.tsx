import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Dices, Search, X } from 'lucide-react'
import { CATEGORIAS, NOMBRES, type Categoria, type Nombre } from './nombres'
import { ORDENADOS, filtrar, formas, idDe, idiomas, letraDe, relacionados, trozos, type Idioma } from './lexico'

const ANGOSTO = '(max-width: 900px)'
const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Marcado({ texto, busqueda }: { texto: string; busqueda: string }) {
  return (
    <>
      {trozos(texto, busqueda).map((t, i) =>
        t.marcado ? <mark key={i}>{t.texto}</mark> : <span key={i}>{t.texto}</span>,
      )}
    </>
  )
}

function desdeAncla(): Nombre {
  const id = /^#nombre-(.+)$/.exec(decodeURIComponent(location.hash))?.[1]
  return NOMBRES.find((n) => idDe(n) === id) ?? ORDENADOS[0]
}

/** La ficha grande del nombre abierto. */
function Ficha({
  n,
  busqueda,
  alAbrir,
  alCerrar,
  anterior,
  siguiente,
}: {
  n: Nombre
  busqueda: string
  alAbrir: (n: Nombre) => void
  alCerrar?: () => void
  anterior: () => void
  siguiente: () => void
}) {
  const parientes = relacionados(n)
  return (
    <article className={`ficha-nombre cat-${n.categoria}`} aria-live="polite" key={idDe(n)}>
      {alCerrar && (
        <button type="button" className="ficha-cerrar" onClick={alCerrar} aria-label="Cerrar la ficha">
          <X aria-hidden />
        </button>
      )}
      <p className="ficha-era">{CATEGORIAS[n.categoria]}</p>
      <div className="ficha-escrituras">
        {formas(n).map((f) => (
          <p key={f.escritura} className="ficha-original" lang={/[֐-׿]/.test(f.escritura) ? 'he' : 'grc'}>
            <span>{f.escritura}</span>
            {f.translit && <small>{f.translit}</small>}
          </p>
        ))}
      </div>
      <h3>
        <Marcado texto={n.nombre} busqueda={busqueda} />
      </h3>
      <p className="ficha-nota">{n.nota}</p>
      <p className="ficha-significado">
        <Marcado texto={n.significado} busqueda={busqueda} />
      </p>
      <p className="ficha-referencia">{n.referencia}</p>

      {parientes.length > 0 && (
        <div className="parientes">
          <h4>Comparten significado</h4>
          <ul>
            {parientes.map((p) => (
              <li key={idDe(p.nombre)}>
                <button type="button" onClick={() => alAbrir(p.nombre)}>
                  {p.nombre.nombre}
                  <small>«{p.frase}»</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="ficha-mandos">
        <button type="button" onClick={anterior} aria-label="Nombre anterior">
          <ChevronLeft aria-hidden />
        </button>
        <button type="button" onClick={siguiente} aria-label="Nombre siguiente">
          <ChevronRight aria-hidden />
        </button>
      </div>
    </article>
  )
}

/** «Diccionario del escriba»: índice alfabético, filtros y la ficha del nombre abierto. */
export function Diccionario() {
  const [abierto, setAbierto] = useState<Nombre>(desdeAncla)
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState<Categoria | 'todas'>('todas')
  const [idioma, setIdioma] = useState<Idioma | 'todos'>('todos')
  const [hoja, setHoja] = useState(false)
  const [barajando, setBarajando] = useState(false)
  const filas = useRef(new Map<string, HTMLButtonElement>())
  const seccion = useRef<HTMLElement>(null)
  const idBuscar = useId()

  const lista = useMemo(() => filtrar({ busqueda, categoria, idioma }), [busqueda, categoria, idioma])
  const letras = useMemo(() => [...new Set(lista.map(letraDe))], [lista])

  useEffect(() => {
    if (/^#nombre-/.test(location.hash))
      seccion.current?.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth' })
  }, [])

  // La hoja del celular se cierra con Escape.
  useEffect(() => {
    if (!hoja) return
    const alTeclear = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setHoja(false)
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [hoja])

  const abrir = (n: Nombre, enfocar = false) => {
    setAbierto(n)
    history.replaceState(null, '', `#nombre-${idDe(n)}`)
    if (window.matchMedia(ANGOSTO).matches) setHoja(true)
    if (enfocar) filas.current.get(idDe(n))?.focus()
  }

  const mover = (paso: number) => {
    const base = lista.length ? lista : ORDENADOS
    const i = base.indexOf(abierto)
    abrir(base[(i + paso + base.length) % base.length], !hoja)
  }

  // «Al azar» pasa rápido por varios nombres antes de detenerse, como quien hojea.
  const alAzar = () => {
    const base = lista.length ? lista : ORDENADOS
    const final = base[Math.floor(Math.random() * base.length)]
    if (sinMovimiento()) return abrir(final)
    setBarajando(true)
    let vueltas = 0
    const reloj = window.setInterval(() => {
      vueltas += 1
      if (vueltas >= 9) {
        window.clearInterval(reloj)
        setBarajando(false)
        abrir(final)
        filas.current.get(idDe(final))?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      } else {
        setAbierto(base[Math.floor(Math.random() * base.length)])
      }
    }, 70)
  }

  const alTeclear = (e: KeyboardEvent, n: Nombre) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const i = lista.indexOf(n) + (e.key === 'ArrowDown' ? 1 : -1)
    const destino = lista[Math.max(0, Math.min(lista.length - 1, i))]
    filas.current.get(idDe(destino))?.focus()
    setAbierto(destino)
  }

  const conteo = (c: Categoria | 'todas') => filtrar({ busqueda, categoria: c, idioma }).length

  return (
    <section ref={seccion} className="diccionario" aria-labelledby="titulo-diccionario">
      <h2 id="titulo-diccionario" className="solo-lector">
        Diccionario de nombres
      </h2>

      <div className="atril-mandos">
        <div className="buscador">
          <label htmlFor={idBuscar} className="solo-lector">
            Buscar un nombre o un significado
          </label>
          <Search aria-hidden />
          <input
            id={idBuscar}
            type="search"
            placeholder="Buscar: salvación, Yahvé, Pedro, Génesis..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <button type="button" className="al-azar" onClick={alAzar} disabled={barajando}>
          <Dices aria-hidden /> Un nombre al azar
        </button>
      </div>

      <div className="filtros-nombres">
        <div className="eras" role="group" aria-label="Época">
          {(['todas', ...Object.keys(CATEGORIAS)] as (Categoria | 'todas')[]).map((c) => (
            <button
              key={c}
              type="button"
              className={`era cat-${c}`}
              aria-pressed={categoria === c}
              onClick={() => setCategoria(c)}
            >
              {c === 'todas' ? 'Todas las épocas' : CATEGORIAS[c]} <span>{conteo(c)}</span>
            </button>
          ))}
        </div>
        <div className="idiomas" role="group" aria-label="Lengua original">
          {(['todos', 'hebreo', 'griego'] as const).map((i) => (
            <button key={i} type="button" aria-pressed={idioma === i} onClick={() => setIdioma(i)}>
              {i === 'todos' ? 'Hebreo y griego' : i === 'hebreo' ? 'Hebreo' : 'Griego'}
            </button>
          ))}
        </div>
      </div>

      <p className="resultado-nombres" aria-live="polite">
        {lista.length === 0
          ? 'Ningún nombre coincide. Prueba con otra palabra, otra época o las dos lenguas.'
          : `${lista.length} ${lista.length === 1 ? 'nombre' : 'nombres'}`}
      </p>

      <div className="mesa-escriba">
        <nav className="riel" aria-label="Letras">
          {letras.map((l) => (
            <a key={l} href={`#letra-${l}`}>
              {l}
            </a>
          ))}
        </nav>

        <div className="indice">
          {letras.map((l) => (
            <div key={l} className="grupo-letra">
              <h3 id={`letra-${l}`} className="letra">
                {l}
              </h3>
              <ul>
                {lista
                  .filter((n) => letraDe(n) === l)
                  .map((n) => {
                    const id = idDe(n)
                    return (
                      <li key={id}>
                        <button
                          ref={(el) => {
                            if (el) filas.current.set(id, el)
                          }}
                          type="button"
                          className={`fila-nombre cat-${n.categoria}`}
                          aria-current={n === abierto ? 'true' : undefined}
                          onClick={() => abrir(n)}
                          onKeyDown={(e) => alTeclear(e, n)}
                        >
                          <span className="fila-titulo">
                            <Marcado texto={n.nombre} busqueda={busqueda} />
                          </span>
                          <span className="fila-original" lang={idiomas(n)[0] === 'griego' ? 'grc' : 'he'}>
                            {formas(n)[0].escritura}
                          </span>
                          <span className="fila-nota">{n.nota}</span>
                        </button>
                      </li>
                    )
                  })}
              </ul>
            </div>
          ))}
        </div>

        {(() => {
          const lector = (
            <div className={`lector${hoja ? ' hoja-abierta' : ''}${barajando ? ' barajando' : ''}`}>
              {hoja && <div className="velo-hoja" onClick={() => setHoja(false)} aria-hidden="true" />}
              <div
                className="lector-papel"
                role={hoja ? 'dialog' : undefined}
                aria-modal={hoja || undefined}
                aria-label={abierto.nombre}
              >
                <Ficha
                  n={abierto}
                  busqueda={busqueda}
                  alAbrir={(n) => abrir(n)}
                  alCerrar={hoja ? () => setHoja(false) : undefined}
                  anterior={() => mover(-1)}
                  siguiente={() => mover(1)}
                />
              </div>
            </div>
          )
          // En el celular la hoja se pinta en el body: el pergamino de la página la recortaría.
          return hoja ? createPortal(<div className="hoja-nombres">{lector}</div>, document.body) : lector
        })()}
      </div>
    </section>
  )
}
