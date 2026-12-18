import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import {
  ArrowLeft,
  Check,
  Crown,
  Hourglass,
  Landmark,
  Link as IconoEnlace,
  ScrollText,
  Search,
  Sprout,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { Versos } from '../Citas'
import type { Pasaje } from '../rvr1960'
import { CATEGORIAS, PORTADA, PROFECIAS, type Categoria } from './contenido'
import {
  ancla,
  anioDeLaFuente,
  CITAS_FUENTE,
  corregido,
  DERECHOS_RVR1960,
  libroDeLaFuente,
  ORDEN_LIBROS,
  relacionadas,
} from './datos'

const ACTUAL = '/page/Tiempo del Fin/profecias-cumplidas.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'
const SELLOS: Record<Categoria, LucideIcon> = {
  antiguo: ScrollText,
  mesianicas: Crown,
  naciones: Landmark,
  israel: Sprout,
  fin: Hourglass,
}
const NOMBRE_CATEGORIA = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.filtro])) as Record<Categoria, string>

type Profecia = (typeof PROFECIAS)[number]
type Orden = 'pagina' | 'epoca' | 'libro'

const sinTildes = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/** Los pasajes pesan; se cargan la primera vez que alguien toca una fuente. */
let pasajesCargados: Promise<Record<string, Pasaje[]>> | null = null
const cargarPasajes = () => (pasajesCargados ??= import('./pasajes').then((m) => m.PASAJES))

function usePasajes() {
  const [pasajes, setPasajes] = useState<Record<string, Pasaje[]> | null>(null)
  const pedir = useCallback(() => {
    if (!pasajes) void cargarPasajes().then(setPasajes)
  }, [pasajes])
  return { pasajes, pedir }
}

function Fuente({ p }: { p: Profecia }) {
  const id = useId()
  const { pasajes, pedir } = usePasajes()
  const [abiertas, setAbiertas] = useState<string[]>([])
  const fuente = corregido(p.id, 'fuente', p.fuente)
  const fecha = fuente.slice(fuente.lastIndexOf(' ('))
  const citas = CITAS_FUENTE[p.id]
  const alternar = (ref: string) => {
    pedir()
    setAbiertas((a) => (a.includes(ref) ? a.filter((x) => x !== ref) : [...a, ref]))
  }
  return (
    <>
      <p className="fuente">
        {citas.map((c, i) => (
          <span key={c.ref}>
            {i > 0 && ', '}
            <button
              type="button"
              className="cita-tocable"
              aria-expanded={abiertas.includes(c.ref)}
              aria-controls={`${id}-${i}`}
              onClick={() => alternar(c.ref)}
            >
              {c.texto}
            </button>
          </span>
        ))}
        <span className="fuente-fecha">{fecha}</span>
      </p>
      {citas.map((c, i) =>
        abiertas.includes(c.ref) ? (
          <div key={c.ref} id={`${id}-${i}`} className="fuente-pasajes">
            {pasajes ? (
              pasajes[c.ref].map((ps) => <Versos key={ps.cita} pasaje={ps} />)
            ) : (
              <p className="cargando">Cargando {c.ref}…</p>
            )}
          </div>
        ) : null,
      )}
    </>
  )
}

type PropsAsiento = { p: Profecia; copiada: boolean; copiar: (a: string) => void; irA: (a: string) => void }

function Asiento({ p, copiada, copiar, irA }: PropsAsiento) {
  const Sello = SELLOS[p.categoria as Categoria]
  const a = ancla(p.titulo)
  const otras = relacionadas(p.id).map((id) => PROFECIAS.find((x) => x.id === id)!)
  return (
    <article id={a} className={`asiento asiento-${p.categoria}`} aria-labelledby={`${a}-titulo`}>
      <div className="pagina-izq">
        <p className="asiento-numero" aria-hidden="true">
          {String(p.id).padStart(2, '0')}
        </p>
        <p className="sello">
          <Sello aria-hidden="true" /> {NOMBRE_CATEGORIA[p.categoria as Categoria]}
        </p>
        <h2 id={`${a}-titulo`}>{p.titulo}</h2>
        <Fuente p={p} />
        <p className="rotulo">Profecía</p>
        <p>{p.profecia}</p>
      </div>
      <p className="hilo">
        <span>{p.ciclo}</span>
      </p>
      <div className="pagina-der">
        <p className="rotulo">Cumplimiento</p>
        <p>{corregido(p.id, 'cumplimiento', p.cumplimiento)}</p>
        {otras.length > 0 && (
          <p className="ver-tambien">
            Ver también:{' '}
            {otras.map((o, i) => (
              <span key={o.id}>
                {i > 0 && ', '}
                <a
                  href={`#${ancla(o.titulo)}`}
                  onClick={(e) => {
                    e.preventDefault()
                    irA(ancla(o.titulo))
                  }}
                >
                  {o.titulo}
                </a>
              </span>
            ))}
          </p>
        )}
        <button type="button" className="copiar" onClick={() => copiar(a)}>
          {copiada ? <Check aria-hidden="true" /> : <IconoEnlace aria-hidden="true" />}
          <span aria-live="polite">{copiada ? 'Enlace copiado' : 'Copiar enlace a esta profecía'}</span>
        </button>
      </div>
    </article>
  )
}

export function Pagina() {
  const [categoria, setCategoria] = useState<Categoria | 'todas'>('todas')
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState<Orden>('pagina')
  const [copiada, setCopiada] = useState<string | null>(null)
  const idBuscar = useId()
  const idOrden = useId()

  const visibles = useMemo(() => {
    const q = sinTildes(busqueda.trim())
    const lista = PROFECIAS.filter(
      (p) =>
        (categoria === 'todas' || p.categoria === categoria) &&
        (!q || sinTildes([p.titulo, p.fuente, p.profecia, p.cumplimiento, p.ciclo].join(' ')).includes(q)),
    )
    if (orden === 'epoca') return [...lista].sort((a, b) => anioDeLaFuente(a.fuente) - anioDeLaFuente(b.fuente))
    if (orden === 'libro')
      return [...lista].sort(
        (a, b) => ORDEN_LIBROS.indexOf(libroDeLaFuente(a.fuente)) - ORDEN_LIBROS.indexOf(libroDeLaFuente(b.fuente)),
      )
    return lista
  }, [categoria, busqueda, orden])

  // Ir a una profecía quita los filtros para que se vea; sirve al llegar con un enlace propio y para «Ver también».
  const [destino, setDestino] = useState<string | null>(null)
  const irA = useCallback((a: string) => {
    setCategoria('todas')
    setBusqueda('')
    if (location.hash !== `#${a}`) history.pushState(null, '', `#${a}`)
    setDestino(a)
  }, [])
  useEffect(() => {
    if (!destino) return
    document.getElementById(destino)?.scrollIntoView({ behavior: 'smooth' })
    setDestino(null)
  }, [destino])
  useEffect(() => {
    const alLlegar = () => {
      const a = decodeURIComponent(location.hash.slice(1))
      if (!PROFECIAS.some((p) => ancla(p.titulo) === a)) return
      setCategoria('todas')
      setBusqueda('')
      requestAnimationFrame(() => document.getElementById(a)?.scrollIntoView())
      void document.fonts?.ready.then(() => document.getElementById(a)?.scrollIntoView())
    }
    alLlegar()
    window.addEventListener('hashchange', alLlegar)
    window.addEventListener('popstate', alLlegar)
    return () => {
      window.removeEventListener('hashchange', alLlegar)
      window.removeEventListener('popstate', alLlegar)
    }
  }, [])

  const copiar = async (a: string) => {
    try {
      await navigator.clipboard.writeText(`${location.origin}${location.pathname}#${a}`)
    } finally {
      history.replaceState(null, '', `#${a}`)
      setCopiada(a)
      setTimeout(() => setCopiada((c) => (c === a ? null : c)), 2500)
    }
  }

  const limpiar = () => {
    setCategoria('todas')
    setBusqueda('')
  }

  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="pc">
        <section className="portada">
          <a className="volver" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
          <h1>{PORTADA.titulo}</h1>
          <p className="portada-sub">{PORTADA.subtitulo}</p>
          <p className="portada-texto">{PORTADA.texto}</p>
        </section>

        <div className="herramientas" role="search">
          <label className="buscar" htmlFor={idBuscar}>
            <Search aria-hidden="true" />
            <span className="solo-lector">Buscar por libro o palabra</span>
            <input
              id={idBuscar}
              type="search"
              placeholder="Buscar por libro o palabra"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </label>
          <div className="filtros" role="group" aria-label="Categorías">
            <button type="button" aria-pressed={categoria === 'todas'} onClick={() => setCategoria('todas')}>
              Todas
            </button>
            {CATEGORIAS.map((c) => {
              const Sello = SELLOS[c.id]
              return (
                <button key={c.id} type="button" aria-pressed={categoria === c.id} onClick={() => setCategoria(c.id)}>
                  <Sello aria-hidden="true" /> {c.filtro}
                </button>
              )
            })}
          </div>
          <div className="herramientas-pie">
            <label htmlFor={idOrden}>
              Ordenar
              <select id={idOrden} value={orden} onChange={(e) => setOrden(e.target.value as Orden)}>
                <option value="pagina">Como en la página</option>
                <option value="epoca">Por la época de la profecía</option>
                <option value="libro">Por libro de la Biblia</option>
              </select>
            </label>
            <p className="contador" aria-live="polite">
              Mostrando {visibles.length} de {PROFECIAS.length}
            </p>
          </div>
        </div>

        <div className="libro">
          {visibles.map((p) => (
            <Asiento key={p.id} p={p} copiada={copiada === ancla(p.titulo)} copiar={copiar} irA={irA} />
          ))}
          {visibles.length === 0 && (
            <div className="vacio">
              <p>
                Ninguna profecía coincide con «{busqueda.trim()}»
                {categoria !== 'todas' && ` en ${NOMBRE_CATEGORIA[categoria]}`}. Prueba con otro libro o palabra.
              </p>
              <button type="button" onClick={limpiar}>
                Ver las 50 profecías
              </button>
            </div>
          )}
        </div>

        <div className="final">
          <a className="boton" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={18} /> Regresar a Tiempo del fin
          </a>
          <p className="derechos">{DERECHOS_RVR1960}</p>
        </div>
      </main>
      <PieContenido />
    </>
  )
}
