import { useEffect, useRef, useState, type ReactElement } from 'react'
import { AlertTriangle, ArrowLeft, ExternalLink, FileText, ScanLine } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { conNegritas, Versos } from '../Citas'
import { DERECHOS_RVR1960 } from '../rvr1960'
import { CRONOLOGIA, DECEPCION, LLAMADO, PORTADA, PROFECIAS, TECNOLOGIAS } from './contenido'
import { corregir, INFORME, SENALES, VERSICULOS } from './datos'
import { Escaner, type Senal } from './Escaner'

const ACTUAL = '/page/Tiempo del Fin/analisisescatologico/tecnologia.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'
const MODELO_CABEZA = 'https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/LeePerrySmith'

const INDICE = [
  { id: 'profecias', texto: PROFECIAS.titulo },
  { id: 'tecnologias', texto: TECNOLOGIAS.titulo },
  { id: 'cronologia', texto: CRONOLOGIA.titulo },
  { id: 'decepcion', texto: DECEPCION.titulo },
  { id: 'llamado', texto: LLAMADO.titulo },
]

/** Las cuatro señales del escáner, en el orden de la página. Fuera del componente para que no cambien entre dibujos. */
const SENALES_ESCANER: Senal[] = TECNOLOGIAS.tecnologias.map((t, i) => ({
  id: t.id,
  numero: i + 1,
  etiqueta: `${SENALES[t.id].parte}: ${t.titulo}`,
}))

type Campo = { campo: string; texto: string }
const sinComillas = (t: string) => t.replace(/^"|"$/g, '')
const movimientoReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Indice() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    for (const s of INDICE) {
      const el = document.getElementById(s.id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return (
    <div className="indice" role="navigation" aria-label="Contenido de la página">
      <ol>
        {INDICE.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === actual ? 'location' : undefined}>
              <span className="indice-numero">{String(i + 1).padStart(2, '0')}</span>
              {s.texto}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Un versículo con su cita, que se abre completo en Reina-Valera 1960 al tocarla. */
function Versiculo({ texto, cita, clase = 'versiculo' }: { texto: string; cita: string; clase?: string }) {
  const [abierto, setAbierto] = useState(false)
  const referencia = corregir(cita)
  const id = `v-${referencia.replace(/\W+/g, '-')}`
  return (
    <figure className={clase}>
      <blockquote>
        <p>«{conNegritas(sinComillas(corregir(texto)))}»</p>
      </blockquote>
      <figcaption>
        <button
          type="button"
          className="cita-tocable"
          aria-expanded={abierto}
          aria-controls={id}
          onClick={() => setAbierto((a) => !a)}
        >
          {referencia}
        </button>
      </figcaption>
      {abierto && <Versos id={id} pasaje={VERSICULOS[referencia]} />}
    </figure>
  )
}

/** El texto aparece como una lectura de datos, letra por letra; los lectores de pantalla lo reciben entero. */
function Lectura({ texto }: { texto: string }) {
  const [mostradas, setMostradas] = useState(() => (movimientoReducido() ? texto.length : 0))
  useEffect(() => {
    if (movimientoReducido()) return
    let marco = 0
    const inicio = performance.now()
    const paso = (t: number) => {
      const n = Math.min(texto.length, Math.floor((t - inicio) / 9))
      setMostradas(n)
      if (n < texto.length) marco = requestAnimationFrame(paso)
    }
    marco = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(marco)
  }, [texto])
  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {texto.slice(0, mostradas)}
        {mostradas < texto.length && <span className="cursor">▍</span>}
      </span>
    </>
  )
}

function Campos({ campos, leer = false }: { campos: Campo[]; leer?: boolean }) {
  return (
    <dl className="campos">
      {campos.map((c) => (
        <div key={c.campo}>
          <dt>{c.campo}</dt>
          <dd>{leer ? <Lectura texto={c.texto} /> : conNegritas(c.texto)}</dd>
        </div>
      ))}
    </dl>
  )
}

/* La lámina dibujada: se muestra solo si el navegador no puede usar WebGL. */
function Cabeza() {
  return (
    <svg viewBox="0 0 300 340" className="dibujo" aria-hidden="true">
      <g className="trazo">
        <path d="M112 318 C108 286 100 262 92 246 C70 214 62 176 68 140 C76 88 118 52 172 50 C218 48 252 74 262 112 C266 126 266 138 264 148 C270 160 280 174 284 186 C286 192 282 196 274 198 C276 206 276 212 270 216 C274 222 272 228 266 232 C268 244 264 256 252 260 C238 264 222 264 212 270 C206 288 204 304 206 318" />
        <path d="M206 318 C230 322 268 330 292 338 M112 318 C84 322 40 330 10 338" />
        <path d="M128 156 C118 150 108 156 106 168 C104 182 108 196 118 204 C124 208 130 204 130 196 C130 186 124 178 128 170" />
        <path d="M230 142 C238 136 250 136 256 142 M232 152 C238 146 248 146 254 152 C248 156 238 156 232 152 Z" />
      </g>
    </svg>
  )
}

function Mano() {
  return (
    <svg viewBox="0 0 200 280" className="dibujo" aria-hidden="true">
      <g className="trazo">
        <path d="M58 270 C54 240 50 212 44 190 C38 172 24 150 16 132 C12 122 22 116 30 122 C42 132 52 150 60 164 L62 86 C62 74 78 74 78 86 L80 140 L82 52 C82 40 98 40 98 52 L100 138 L104 46 C104 34 120 34 120 46 L120 140 L126 66 C126 54 142 54 142 66 L140 156 C140 186 136 214 128 240 C124 252 122 262 122 272" />
        <path d="M66 200 C80 210 104 212 124 204 M70 228 C88 234 108 234 122 228" />
      </g>
    </svg>
  )
}

function Lamina({ abierta, abrir }: { abierta: string | null; abrir: (id: string) => void }) {
  const figura = (cual: 'cabeza' | 'mano', Dibujo: () => ReactElement) => (
    <div className={`lamina-figura ${cual}`}>
      <Dibujo />
      {SENALES_ESCANER.filter((s) => SENALES[s.id].figura === cual).map((s) => (
        <button
          key={s.id}
          type="button"
          className={abierta === s.id ? 'senal abierta' : 'senal'}
          style={{ left: `${SENALES[s.id].x}%`, top: `${SENALES[s.id].y}%` }}
          aria-label={`${s.numero}. ${s.etiqueta}`}
          aria-controls={`tec-${s.id}`}
          aria-expanded={abierta === s.id}
          onClick={() => abrir(s.id)}
        >
          {s.numero}
        </button>
      ))}
    </div>
  )
  return (
    <div className="lamina">
      {figura('cabeza', Cabeza)}
      {figura('mano', Mano)}
    </div>
  )
}

function Tecnologias({ abierta, alternar }: { abierta: string | null; alternar: (id: string) => void }) {
  return (
    <ol className="tecnologias">
      {TECNOLOGIAS.tecnologias.map((t, i) => (
        <li key={t.id} id={`tec-${t.id}`} className={abierta === t.id ? 'abierta' : undefined}>
          <button
            type="button"
            className="tecnologia-cabeza"
            aria-expanded={abierta === t.id}
            aria-controls={`tec-${t.id}-detalle`}
            onClick={() => alternar(t.id)}
          >
            <span className="tecnologia-numero">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <span className="tecnologia-parte">{SENALES[t.id].parte}</span>
              <span className="tecnologia-titulo">{t.titulo}</span>
              <span className="tecnologia-resumen">{t.resumen}</span>
            </span>
          </button>
          {abierta === t.id && (
            <div id={`tec-${t.id}-detalle`} className="tecnologia-detalle">
              <h4>
                <ScanLine aria-hidden="true" size={16} /> {t.conexion}
              </h4>
              <Campos campos={t.campos} leer />
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

/** La cronología se recorre al bajar: la línea avanza y cada fase se enciende al alcanzarla. */
function Cronologia() {
  const ref = useRef<HTMLOListElement>(null)
  const [avance, setAvance] = useState(() => (movimientoReducido() ? 1 : 0))
  useEffect(() => {
    if (movimientoReducido()) return
    let marco = 0
    const medir = () => {
      cancelAnimationFrame(marco)
      marco = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        const inicio = window.innerHeight * 0.85
        const fin = window.innerHeight * 0.35
        setAvance(Math.max(0, Math.min(1, (inicio - r.top) / (inicio - fin + r.height * 0.6))))
      })
    }
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', medir)
    return () => {
      cancelAnimationFrame(marco)
      window.removeEventListener('scroll', medir)
      window.removeEventListener('resize', medir)
    }
  }, [])
  const total = CRONOLOGIA.fases.length
  return (
    <ol ref={ref} className="fases" style={{ '--avance': avance } as React.CSSProperties}>
      {CRONOLOGIA.fases.map((f, i) => (
        <li key={f.anios} className={avance >= i / total ? 'activa' : undefined}>
          <span className="fase-anios">{f.anios}</span>
          <h3>{f.titulo}</h3>
          <p>{conNegritas(corregir(f.texto))}</p>
        </li>
      ))}
    </ol>
  )
}

export function Pagina() {
  const [abierta, setAbierta] = useState<string | null>(null)
  const alternar = (id: string) => setAbierta((a) => (a === id ? null : id))
  const abrirDesdeEscaner = (id: string) => {
    setAbierta(id)
    requestAnimationFrame(() =>
      document
        .getElementById(`tec-${id}`)
        ?.scrollIntoView({ behavior: movimientoReducido() ? 'auto' : 'smooth', block: 'center' }),
    )
  }
  const datos = DECEPCION.datos as { titulo: string; campos: Campo[] }
  const pasos = LLAMADO.pasos as { titulo: string; campos: Campo[] }
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="mb">
        <div className="mb-volver">
          <a className="volver" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
        </div>
        <section className="portada" aria-labelledby="titulo">
          <div className="portada-texto">
            <h1 id="titulo">{PORTADA.titulo}</h1>
            <p className="portada-subtitulo">{PORTADA.subtitulo}</p>
            <Versiculo texto={PORTADA.versiculo.texto} cita={PORTADA.versiculo.cita} clase="versiculo portada-verso" />
          </div>
          <div className="portada-escaner">
            <Escaner
              senales={SENALES_ESCANER}
              abierta={abierta}
              abrir={abrirDesdeEscaner}
              alternativa={<Lamina abierta={abierta} abrir={abrirDesdeEscaner} />}
            />
            <ol className="escaner-clave">
              {SENALES_ESCANER.map((s) => (
                <li key={s.id}>
                  <span>{s.numero}</span> {SENALES[s.id].parte}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="mb-cuerpo">
          <Indice />
          <div className="mb-hojas">
            <section id="profecias" className="hoja" aria-labelledby="profecias-titulo">
              <h2 id="profecias-titulo">{PROFECIAS.titulo}</h2>
              <div className="versiculos">
                {PROFECIAS.versiculos.map((v) => (
                  <Versiculo key={v.cita} texto={v.texto} cita={v.cita} />
                ))}
              </div>
              <aside className="nota-margen">
                <h3>{PROFECIAS.analisis.titulo}</h3>
                <p>{conNegritas(PROFECIAS.analisis.texto ?? '')}</p>
              </aside>
            </section>

            <section id="tecnologias" className="hoja" aria-labelledby="tecnologias-titulo">
              <h2 id="tecnologias-titulo">{TECNOLOGIAS.titulo}</h2>
              <p className="entrada">{TECNOLOGIAS.entrada}</p>
              <Tecnologias abierta={abierta} alternar={alternar} />
              <aside className="aviso">
                <h3>
                  <AlertTriangle aria-hidden="true" size={18} /> {TECNOLOGIAS.advertencia?.titulo}
                </h3>
                <p>{conNegritas(TECNOLOGIAS.advertencia?.texto ?? '')}</p>
              </aside>
            </section>

            <section id="cronologia" className="hoja" aria-labelledby="cronologia-titulo">
              <h2 id="cronologia-titulo">{CRONOLOGIA.titulo}</h2>
              <Cronologia />
            </section>

            <section id="decepcion" className="hoja" aria-labelledby="decepcion-titulo">
              <h2 id="decepcion-titulo">{DECEPCION.titulo}</h2>
              <div className="ficha">
                <h3>{datos.titulo}</h3>
                <Campos campos={datos.campos} />
                <a className="enlace-informe" href={INFORME} target="_blank" rel="noopener noreferrer">
                  <FileText aria-hidden="true" size={15} /> Ver el informe en el archivo del Departamento de Defensa
                  <ExternalLink aria-hidden="true" size={13} />
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </div>
              <div className="versiculos">
                {DECEPCION.versiculos.map((v) => (
                  <Versiculo key={v.cita} texto={v.texto} cita={v.cita} />
                ))}
              </div>
            </section>

            <section id="llamado" className="hoja llamado" aria-labelledby="llamado-titulo">
              <h2 id="llamado-titulo">{LLAMADO.titulo}</h2>
              <p>{conNegritas(LLAMADO.texto)}</p>
              <Versiculo texto={LLAMADO.versiculo.texto} cita={LLAMADO.versiculo.cita} />
              <div className="pasos">
                <h3>{pasos.titulo}</h3>
                <Campos campos={pasos.campos} />
              </div>
              <p className="derechos">{DERECHOS_RVR1960}</p>
              <p className="creditos">
                Cabeza del escáner: escaneo 3D «Infinite» de Lee Perry-Smith, basado en una obra de triplegangers.com,
                con licencia{' '}
                <a href="https://creativecommons.org/licenses/by/3.0/deed.es" target="_blank" rel="noopener noreferrer">
                  Creative Commons Atribución 3.0
                </a>
                ; tomado de los{' '}
                <a href={MODELO_CABEZA} target="_blank" rel="noopener noreferrer">
                  ejemplos de Three.js
                </a>
                .
              </p>
            </section>

            <a className="boton" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={18} /> Regresar a Tiempo del fin
            </a>
          </div>
        </div>
      </main>
      <PieContenido />
    </>
  )
}
