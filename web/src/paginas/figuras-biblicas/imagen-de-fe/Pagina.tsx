import { useEffect, useRef, useState } from 'react'
import { guardarFavoritas, leerFavoritas } from './favoritas'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'
import { ESCENAS, type Escena } from './escenas'
import { categorias, coincide, dosCifras, rutaImagen } from './filtros'

const CATEGORIAS = categorias(ESCENAS)
const nombreTestamento = (e: Escena) => (e.testament === 'AT' ? 'Antiguo Testamento' : 'Nuevo Testamento')

function Tarjeta({
  e,
  oculta,
  favorita,
  alAbrir,
}: {
  e: Escena
  oculta: boolean
  favorita: boolean
  alAbrir: (boton: HTMLButtonElement) => void
}) {
  const [rota, setRota] = useState(false)
  const alta = e.size === 'tall'
  return (
    <button
      className={`gallery-card${rota ? ' image-error' : ''}${favorita ? ' es-favorita' : ''}`}
      type="button"
      data-scene-id={e.id}
      data-testament={e.testament}
      data-category={e.category}
      data-size={e.size}
      aria-label={`Abrir escena ${e.id}: ${e.title}`}
      hidden={oculta}
      onClick={(ev) => alAbrir(ev.currentTarget)}
    >
      <img
        src={rutaImagen(e)}
        alt={`${rota ? 'Imagen temporalmente no disponible: ' : ''}Representación artística original: ${e.title}`}
        width={alta ? 800 : 1200}
        height={alta ? 1200 : 800}
        loading="lazy"
        decoding="async"
        onError={() => setRota(true)}
      />{' '}
      <span className="card-shade" />{' '}
      <span className="card-index">
        <i />
        {dosCifras(e.id)} · {nombreTestamento(e)}
      </span>{' '}
      <span className="card-open" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </span>{' '}
      <span className="card-copy">
        <span className="card-category">{e.category}</span>
        <h3>{e.title}</h3>
        <span className="card-reference">{e.reference}</span>
      </span>
    </button>
  )
}

export function Pagina() {
  const v = useVistos({ threshold: 0.15, rootMargin: '0px' })
  const [testamento, setTestamento] = useState('all')
  const [categoria, setCategoria] = useState('all')
  const [busqueda, setBusqueda] = useState('')
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [desplazado, setDesplazado] = useState(false)
  const [escenaId, setEscenaId] = useState<number | null>(null)
  const [copiado, setCopiado] = useState('')
  const [favoritas, setFavoritas] = useState<Set<number>>(leerFavoritas)
  const [soloFavoritas, setSoloFavoritas] = useState(false)
  const [presentando, setPresentando] = useState(false)
  const refVisor = useRef<HTMLDialogElement>(null)
  const ultimoBoton = useRef<HTMLButtonElement | null>(null)

  const visibles = ESCENAS.filter(
    (e) => coincide(e, { testamento, categoria, busqueda }) && (!soloFavoritas || favoritas.has(e.id)),
  )
  const idsVisibles = new Set(visibles.map((e) => e.id))
  const escena = ESCENAS.find((e) => e.id === escenaId) ?? null
  const indice = visibles.findIndex((e) => e.id === escenaId)

  useEffect(() => {
    const alBajar = () => setDesplazado(window.scrollY > 32)
    alBajar()
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  const mostrar = (id: number) => {
    setEscenaId(id)
    setCopiado('')
    history.replaceState(null, '', `#escena-${id}`)
  }

  // Precarga las escenas vecinas para que pasar de una a otra sea instantáneo.
  useEffect(() => {
    if (indice < 0) return
    for (const paso of [-1, 1]) {
      const vecina = visibles[(indice + paso + visibles.length) % visibles.length]
      if (vecina) new Image().src = rutaImagen(vecina)
    }
  }, [indice, visibles])

  // Presentación: avanza sola cada siete segundos mientras el visor está abierto.
  useEffect(() => {
    if (!presentando || escenaId === null) return
    const reloj = window.setTimeout(() => moverRef.current(1), 7000)
    return () => window.clearTimeout(reloj)
  }, [presentando, escenaId])

  const alternarFavorita = (id: number) =>
    setFavoritas((previas) => {
      const n = new Set(previas)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      guardarFavoritas(n)
      return n
    })

  const mover = (paso: number) => {
    if (!visibles.length) return
    const siguiente = (indice + paso + visibles.length) % visibles.length
    mostrar(visibles[siguiente].id)
  }

  // Flechas del teclado con el visor abierto.
  const moverRef = useRef(mover)
  moverRef.current = mover
  useEffect(() => {
    const alTeclear = (ev: KeyboardEvent) => {
      if (!refVisor.current?.open) return
      if (ev.key === 'ArrowLeft') moverRef.current(-1)
      if (ev.key === 'ArrowRight') moverRef.current(1)
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [])

  const abrir = (boton: HTMLButtonElement | null, id: number) => {
    ultimoBoton.current = boton
    mostrar(id)
    document.body.classList.add('dialog-open')
    const visor = refVisor.current
    if (!visor) return
    if (typeof visor.showModal === 'function') visor.showModal()
    else visor.setAttribute('open', '')
  }

  const limpiar = () => {
    setTestamento('all')
    setCategoria('all')
    setBusqueda('')
    setSoloFavoritas(false)
  }

  // Quien llega con #escena-12 abre esa escena.
  useEffect(() => {
    const m = /^#escena-(\d+)$/.exec(location.hash)
    const id = m ? Number(m[1]) : NaN
    if (ESCENAS.some((e) => e.id === id)) abrir(null, id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pantallaCompleta = () => {
    const visor = refVisor.current
    if (!visor) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else void visor.requestFullscreen?.()
  }

  const copiar = async () => {
    if (!escena) return
    const texto = `${escena.title}: ${escena.reference}`
    try {
      await navigator.clipboard.writeText(texto)
    } catch {
      const temporal = document.createElement('textarea')
      temporal.value = texto
      temporal.style.position = 'fixed'
      temporal.style.opacity = '0'
      document.body.append(temporal)
      temporal.select()
      document.execCommand('copy')
      temporal.remove()
    }
    setCopiado('Referencia copiada')
  }

  return (
    <Contenido
      p={{
        v,
        desplazado,
        menuAbierto,
        alternarMenu: () => setMenuAbierto((a) => !a),
        cerrarMenu: () => setMenuAbierto(false),
        busqueda,
        buscar: setBusqueda,
        testamento,
        elegirTestamento: setTestamento,
        categoria,
        elegirCategoria: setCategoria,
        opcionesCategoria: CATEGORIAS.map((c) => (
          <option key={c.nombre} value={c.nombre}>
            {`${c.nombre} (${c.total})`}
          </option>
        )),
        visibles: visibles.length,
        hayFiltros: testamento !== 'all' || categoria !== 'all' || Boolean(busqueda) || soloFavoritas,
        limpiar,
        tarjetas: ESCENAS.map((e) => (
          <Tarjeta
            key={e.id}
            e={e}
            oculta={!idsVisibles.has(e.id)}
            favorita={favoritas.has(e.id)}
            alAbrir={(b) => abrir(b, e.id)}
          />
        )),
        refVisor,
        escena,
        imagen: rutaImagen,
        cerrarVisor: () => refVisor.current?.open && refVisor.current.close(),
        alCerrarVisor: () => {
          document.body.classList.remove('dialog-open')
          setEscenaId(null)
          setPresentando(false)
          if (document.fullscreenElement) void document.exitFullscreen()
          history.replaceState(null, '', location.pathname)
          ultimoBoton.current?.focus({ preventScroll: true })
        },
        mover,
        avance: escena ? `${indice + 1} / ${visibles.length}` : '',
        copiar,
        copiado,
        favoritas,
        alternarFavorita,
        soloFavoritas,
        alternarSoloFavoritas: () => setSoloFavoritas((s) => !s),
        presentando,
        alternarPresentacion: () => setPresentando((p) => !p),
        recorrer: () => {
          limpiar()
          setPresentando(true)
          abrir(null, ESCENAS[0].id)
        },
        pantallaCompleta,
        miniaturas: visibles,
        irA: mostrar,
      }}
    />
  )
}
