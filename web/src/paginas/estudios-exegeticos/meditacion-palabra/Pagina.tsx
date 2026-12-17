import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Bell, BellOff, ChevronLeft, ChevronRight, LoaderCircle, Pause, Play, Search, Timer } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { HERRAMIENTA as H, libroDesconocido, MENSAJES, PASOS, PORTADA, QUE_ES } from './contenido'
import {
  AL_AZAR,
  alAzar,
  cita,
  leerLista,
  leerVersiculos,
  libroDe,
  LIBROS,
  TEMAS,
  traer,
  type Referencia,
  type Versiculo,
} from './biblia'

const MINUTOS = [5, 10, 15, 20]

function formato(seg: number): string {
  return `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`
}

/** Una campana suave hecha con el navegador, sin archivos de sonido. */
function campana() {
  try {
    const ctx = new AudioContext()
    for (const [frec, vol] of [
      [528, 0.22],
      [1056, 0.07],
    ]) {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.frequency.value = frec
      g.gain.setValueAtTime(vol, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 4)
      osc.connect(g).connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 4)
    }
    setTimeout(() => void ctx.close(), 4500)
  } catch {
    // Sin sonido si el navegador no lo permite; el aviso escrito se ve igual.
  }
}

/** El árbol plantado junto a corrientes de aguas (Salmo 1:3). */
function Arbol() {
  return (
    <svg className="arbol" viewBox="0 0 320 300" aria-hidden>
      <path className="arbol-agua" d="M0,262 C60,244 110,282 170,266 S270,240 320,258 L320,300 L0,300 Z" />
      <path className="arbol-agua-2" d="M0,280 C70,268 120,296 190,284 S280,266 320,278" />
      <path className="arbol-tronco" d="M150,252 C152,210 146,180 154,150 L166,150 C172,184 168,214 172,252 Z" />
      <path className="arbol-rama" d="M156,186 C136,172 120,170 104,158 M164,176 C184,160 204,158 218,146" />
      <circle className="arbol-copa" cx="160" cy="104" r="62" />
      <circle className="arbol-copa" cx="112" cy="128" r="40" />
      <circle className="arbol-copa" cx="208" cy="126" r="42" />
      <circle className="arbol-copa-luz" cx="146" cy="84" r="30" />
      {[
        [124, 110],
        [190, 98],
        [172, 140],
        [98, 136],
        [222, 132],
        [150, 64],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="arbol-fruto" cx={x} cy={y} r="5" />
      ))}
    </svg>
  )
}

/** El cielo del claro: el sol lo cruza mientras corre el tiempo de meditación. */
function Cielo({ avance }: { avance: number }) {
  const a = Math.PI * (1 - avance)
  const x = 150 + 120 * Math.cos(a)
  const y = 120 - 90 * Math.sin(a)
  return (
    <svg className="cielo" viewBox="0 0 300 130" aria-hidden>
      <path className="cielo-arco" d="M30,120 A120,90 0 0 1 270,120" />
      <circle className="cielo-sol-halo" cx={x} cy={y} r="16" />
      <circle className="cielo-sol" cx={x} cy={y} r="9" />
    </svg>
  )
}

interface Mostrado {
  ref: string
  versiculos: Versiculo[]
}

function Herramienta() {
  const [tipo, setTipo] = useState('reference')
  const [libro, setLibro] = useState('')
  const [capitulo, setCapitulo] = useState('')
  const [versiculo, setVersiculo] = useState('')
  const [tema, setTema] = useState(H.tema.opciones[0].valor)
  const [cargando, setCargando] = useState(false)
  const [mensaje, setMensaje] = useState<{ texto: string; error: boolean } | null>(null)
  // Lo leído en esta visita, para ir atrás y adelante.
  const [{ historia, indice }, setLeidos] = useState<{ historia: Mostrado[]; indice: number }>({
    historia: [],
    indice: -1,
  })
  const setIndice = (i: number) => setLeidos((l) => ({ ...l, indice: i }))

  const [total, setTotal] = useState(300)
  const [quedan, setQuedan] = useState(300)
  const [corriendo, setCorriendo] = useState(false)
  const [ajustando, setAjustando] = useState(false)
  const [conCampana, setConCampana] = useState(true)
  const [cumplido, setCumplido] = useState(false)
  const campanaRef = useRef(conCampana)
  campanaRef.current = conCampana

  const mostrar = useCallback((m: Mostrado) => {
    setLeidos(({ historia: h, indice: i }) => {
      const nueva = [...h.slice(0, i + 1), m]
      return { historia: nueva, indice: nueva.length - 1 }
    })
  }, [])

  const cargar = useCallback(
    async (r: Referencia) => {
      const versiculos = await traer(r, MENSAJES)
      mostrar({ ref: cita(r), versiculos })
    },
    [mostrar],
  )

  const azar = useCallback(() => cargar(leerLista(alAzar(AL_AZAR))), [cargar])

  // Un versículo al azar al abrir la página, como en la vieja (una sola vez).
  const abierto = useRef(false)
  useEffect(() => {
    if (abierto.current) return
    abierto.current = true
    azar().catch(() => {})
  }, [azar])

  useEffect(() => {
    if (!mensaje) return
    const t = setTimeout(() => setMensaje(null), 5000)
    return () => clearTimeout(t)
  }, [mensaje])

  useEffect(() => {
    if (!corriendo) return
    const t = setInterval(() => {
      setQuedan((q) => {
        if (q > 1) return q - 1
        setCorriendo(false)
        setCumplido(true)
        if (campanaRef.current) campana()
        return 0
      })
    }, 1000)
    return () => clearInterval(t)
  }, [corriendo])

  const buscar = async (e?: FormEvent) => {
    e?.preventDefault()
    setCargando(true)
    setMensaje(null)
    try {
      if (tipo === 'random') await azar()
      else if (tipo === 'keyword') await cargar(leerLista(alAzar(TEMAS[tema])))
      else {
        if (!libro.trim()) throw new Error(MENSAJES.faltaLibro)
        if (!capitulo.trim()) throw new Error(MENSAJES.faltaCapitulo)
        const l = libroDe(libro)
        if (!l) throw new Error(libroDesconocido(libro.trim()))
        const v = leerVersiculos(versiculo)
        if (!v) throw new Error(MENSAJES.versiculoMal)
        await cargar({ slug: l.slug, capitulo: Number(capitulo), ...v })
      }
      setMensaje({ texto: MENSAJES.cargado, error: false })
    } catch (err) {
      setMensaje({ texto: err instanceof Error ? err.message : String(err), error: true })
    } finally {
      setCargando(false)
    }
  }

  const siguiente = async () => {
    if (indice < historia.length - 1) setIndice(indice + 1)
    else azar().catch((err: Error) => setMensaje({ texto: err.message, error: true }))
  }

  const alternar = () => {
    if (quedan === 0) setQuedan(total)
    setCumplido(false)
    setCorriendo(!corriendo)
  }

  const fijar = (min: number) => {
    setTotal(min * 60)
    setQuedan(min * 60)
    setCorriendo(false)
    setCumplido(false)
    setAjustando(false)
  }

  const actual = historia[indice]

  return (
    <div className="claro">
      <form className="claro-buscar" onSubmit={buscar}>
        <h3>{H.cabecera.titulo}</h3>
        <p className="claro-nota">{H.cabecera.texto}</p>

        <label htmlFor="tipo">{H.tipo.etiqueta}</label>
        <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          {H.tipo.opciones.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.texto}
            </option>
          ))}
        </select>

        {tipo === 'reference' && (
          <>
            <label htmlFor="libro">{H.libro.etiqueta}</label>
            <input
              id="libro"
              list="libros"
              value={libro}
              onChange={(e) => setLibro(e.target.value)}
              placeholder={H.libro.ejemplo}
              autoComplete="off"
            />
            <datalist id="libros">
              {LIBROS.map((l) => (
                <option key={l.slug} value={l.nombre} />
              ))}
            </datalist>
            <div className="claro-fila">
              <div>
                <label htmlFor="capitulo">{H.capitulo.etiqueta}</label>
                <input
                  id="capitulo"
                  type="number"
                  min={1}
                  inputMode="numeric"
                  value={capitulo}
                  onChange={(e) => setCapitulo(e.target.value)}
                  placeholder={H.capitulo.ejemplo}
                />
              </div>
              <div>
                <label htmlFor="versiculo">{H.versiculo.etiqueta}</label>
                <input
                  id="versiculo"
                  value={versiculo}
                  onChange={(e) => setVersiculo(e.target.value)}
                  placeholder={H.versiculo.ejemplo}
                />
              </div>
            </div>
          </>
        )}

        {tipo === 'keyword' && (
          <>
            <label htmlFor="tema">{H.tema.etiqueta}</label>
            <select id="tema" value={tema} onChange={(e) => setTema(e.target.value)}>
              {H.tema.opciones.map((o) => (
                <option key={o.valor} value={o.valor}>
                  {o.texto}
                </option>
              ))}
            </select>
          </>
        )}

        <button type="submit" className="claro-boton" disabled={cargando}>
          {cargando ? <LoaderCircle className="girando" aria-hidden /> : <Search aria-hidden />}
          {H.boton}
        </button>
        <p className={mensaje?.error ? 'aviso aviso-error' : 'aviso'} role="status">
          {mensaje?.texto}
        </p>
      </form>

      <div className="claro-lectura">
        <Cielo avance={total ? 1 - quedan / total : 0} />
        <div className="lectura" aria-live="polite">
          {actual ? (
            <figure>
              <blockquote>
                {actual.versiculos.length === 1
                  ? `"${actual.versiculos[0].texto}"`
                  : actual.versiculos.map((v) => (
                      <span key={v.n}>
                        <sup>{v.n}</sup>
                        {v.texto}{' '}
                      </span>
                    ))}
              </blockquote>
              <figcaption>{actual.ref}</figcaption>
            </figure>
          ) : (
            <p className="lectura-vacia">{H.vacio}</p>
          )}
        </div>

        {cumplido && <p className="cumplido">Tiempo cumplido</p>}

        <div className="mandos">
          <button
            type="button"
            title={H.anterior}
            aria-label={H.anterior}
            onClick={() => setIndice(indice - 1)}
            disabled={indice <= 0}
          >
            <ChevronLeft aria-hidden />
          </button>
          <button type="button" className="mandos-principal" title={H.pausa} aria-label={H.pausa} onClick={alternar}>
            {corriendo ? <Pause aria-hidden /> : <Play aria-hidden />}
          </button>
          <button type="button" title={H.siguiente} aria-label={H.siguiente} onClick={siguiente}>
            <ChevronRight aria-hidden />
          </button>
          <span className="reloj" role="timer" aria-label="Tiempo restante">
            {formato(quedan)}
          </span>
          <button
            type="button"
            className="mandos-texto"
            aria-expanded={ajustando}
            onClick={() => setAjustando(!ajustando)}
          >
            <Timer aria-hidden />
            {H.ajustar}
          </button>
          <button
            type="button"
            className="mandos-texto"
            aria-pressed={conCampana}
            onClick={() => setConCampana(!conCampana)}
          >
            {conCampana ? <Bell aria-hidden /> : <BellOff aria-hidden />}
            Campana
          </button>
        </div>
        {ajustando && (
          <div className="minutos" role="group" aria-label={H.ajustar}>
            {MINUTOS.map((m) => (
              <button key={m} type="button" aria-pressed={total === m * 60} onClick={() => fijar(m)}>
                {m} min
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Meditación en la Palabra: el árbol plantado junto a corrientes de aguas (Salmo 1:3). */
export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual="/page/Estudios Exegéticos/meditacion-palabra.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <h1 id="titulo-portada">{PORTADA.titulo}</h1>
          <p>{PORTADA.texto}</p>
          <div className="portada-botones">
            <a href="#que-es" className="boton">
              {PORTADA.botones[0]}
            </a>
            <a href="#herramienta" className="boton boton-claro">
              {PORTADA.botones[1]}
            </a>
          </div>
        </div>
        <Arbol />
      </section>

      <main>
        <section id="que-es" className="que-es" aria-labelledby="titulo-que-es">
          <h2 id="titulo-que-es">{QUE_ES.titulo}</h2>
          <p>{QUE_ES.parrafo}</p>
          <p>{QUE_ES.salmo.antes}</p>
          <blockquote className="salmo">{QUE_ES.salmo.cita}</blockquote>
          <figure className="josue">
            <blockquote>{QUE_ES.josue.texto}</blockquote>
            <figcaption>{QUE_ES.josue.ref}</figcaption>
          </figure>
        </section>

        <section id="pasos" className="pasos" aria-labelledby="titulo-pasos">
          <div className="pasos-encabezado">
            <h2 id="titulo-pasos">{PASOS.titulo}</h2>
            <p>{PASOS.texto}</p>
          </div>
          <ol className="camino">
            {PASOS.pasos.map((p, i) => (
              <li key={p.titulo} className="parada">
                <span className="parada-piedra" aria-hidden>
                  {i + 1}
                </span>
                <div className="parada-texto">
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                  <ul>
                    {p.puntos.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="herramienta" className="herramienta" aria-labelledby="titulo-herramienta">
          <div className="pasos-encabezado">
            <h2 id="titulo-herramienta">{H.titulo}</h2>
            <p>{H.texto}</p>
          </div>
          <Herramienta />
        </section>
      </main>

      <PieContenido />
    </>
  )
}
