import { useEffect, useState } from 'react'
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { crearLectura } from '../Citas'
import { DERECHOS_RVR1960 } from '../rvr1960'
import { ANALISIS, MEDIOS, PALABRA, PORTADA, SIGUENOS } from './contenido'
import { ancla, diaDe, EN_INGLES, GRUPOS_MEDIOS, medioAlDia, OCULTOS, palabraRvr1960, TEMAS, VERSICULOS } from './datos'

const ACTUAL = '/page/Tiempo del Fin/noticias-fin.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'
const CARPETA = '/page/Tiempo%20del%20Fin/'

const Lectura = crearLectura(VERSICULOS)
const ENTRADAS = ANALISIS.lista
  .filter((a) => !OCULTOS.includes(a.enlace))
  .map((a) => ({ ...a, id: ancla(a.enlace), dia: diaDe(a.fecha) }))
type Entrada = (typeof ENTRADAS)[number]
const PRIMER_DIA = Math.min(...ENTRADAS.map((e) => e.dia))
const ULTIMO_DIA = Math.max(...ENTRADAS.map((e) => e.dia))
const fechaCorta = (f: string) => f.replace(/ de \d{4}$/, '')

/** La muralla del atalaya: almenas sobre el borde de la portada. */
function Muralla() {
  const almenas = Array.from({ length: 24 }, () => `h20 v-12 h20 v12`).join(' ')
  return (
    <svg className="muralla" viewBox="0 0 960 40" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 40 V16 ${almenas} V40 Z`} />
    </svg>
  )
}

/** Los análisis en una línea, del primero al último día, a escala. Cada marca lleva a su entrada. */
function LineaDeTiempo({ visibles, irA }: { visibles: Set<string>; irA: (id: string) => void }) {
  const orden = [...ENTRADAS].sort((a, b) => a.dia - b.dia)
  const lugar = (dia: number) => `${((dia - PRIMER_DIA) / (ULTIMO_DIA - PRIMER_DIA)) * 100}%`
  return (
    <div className="linea" role="group" aria-label="Los análisis por fecha">
      <ol>
        {orden.map((e, i) => (
          <li
            key={e.id}
            style={{ left: lugar(e.dia) }}
            className={
              [i % 2 ? 'abajo' : '', i === 0 ? 'primera' : '', i === orden.length - 1 ? 'ultima' : '']
                .join(' ')
                .trim() || undefined
            }
          >
            <button
              type="button"
              onClick={() => irA(e.id)}
              aria-label={`${e.fecha}: ${e.titulo}`}
              className={visibles.has(e.id) ? undefined : 'apagada'}
            >
              <span className="linea-punto" aria-hidden="true" />
              <span className="linea-fecha">{fechaCorta(e.fecha)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Asiento({ e }: { e: Entrada }) {
  return (
    <li id={e.id} className="asiento" tabIndex={-1}>
      <p className="asiento-margen">
        <span className="asiento-fecha">{e.fecha}</span>
        <span className="asiento-tema">{e.tema}</span>
      </p>
      <div className="asiento-cuerpo">
        <img src={`${CARPETA}images/${e.imagen}`} alt={e.alt} loading="lazy" width={480} height={320} />
        <h3>{e.titulo}</h3>
        <Lectura texto={e.resumen} />
        <a className="asiento-enlace" href={`${CARPETA}${e.enlace}`}>
          <BookOpen aria-hidden="true" size={17} /> Leer análisis completo
        </a>
      </div>
    </li>
  )
}

function Bitacora() {
  const [tema, setTema] = useState<string | null>(null)
  const [destino, setDestino] = useState<string | null>(null)
  const visibles = ENTRADAS.filter((e) => !tema || e.tema === tema)
  const ids = new Set(visibles.map((e) => e.id))

  useEffect(() => {
    if (!destino) return
    const el = document.getElementById(destino)
    el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    el?.focus({ preventScroll: true })
    setDestino(null)
  }, [destino])

  const irA = (id: string) => {
    if (!ids.has(id)) setTema(null)
    setDestino(id)
  }

  return (
    <section id="bitacora" className="bitacora" aria-labelledby="bitacora-titulo">
      <h2 id="bitacora-titulo">{ANALISIS.titulo}</h2>
      <p className="seccion-texto">{ANALISIS.texto}</p>
      <LineaDeTiempo visibles={ids} irA={irA} />
      <div className="temas" role="group" aria-label="Ver por tema">
        {[null, ...TEMAS].map((t) => (
          <button key={t ?? 'todos'} type="button" aria-pressed={tema === t} onClick={() => setTema(t)}>
            {t ?? 'Todos'}
          </button>
        ))}
        <span className="temas-cuenta" aria-live="polite">
          {visibles.length === 1 ? '1 análisis' : `${visibles.length} análisis`}
        </span>
      </div>
      <ol className="asientos">
        {visibles.map((e) => (
          <Asiento key={e.id} e={e} />
        ))}
      </ol>
      <figure className="palabra">
        <figcaption>{PALABRA.titulo}</figcaption>
        <blockquote>
          <p>{palabraRvr1960(PALABRA.texto)}</p>
        </blockquote>
        <p className="palabra-cita">{PALABRA.cita}</p>
      </figure>
      <p className="derechos">{DERECHOS_RVR1960}</p>
    </section>
  )
}

const MEDIOS_POR_NOMBRE = new Map(MEDIOS.lista.map((m) => [m.nombre, medioAlDia(m)]))

function TorresVecinas() {
  return (
    <section id="medios" className="torres" aria-labelledby="medios-titulo">
      <h2 id="medios-titulo">{MEDIOS.titulo}</h2>
      <p className="seccion-texto">{MEDIOS.texto}</p>
      {GRUPOS_MEDIOS.map((g) => (
        <div key={g.nombre} className="torres-grupo">
          <h3>{g.nombre}</h3>
          <ul>
            {g.medios.map((n) => {
              const m = MEDIOS_POR_NOMBRE.get(n)!
              return (
                <li key={n}>
                  <a href={m.url} target="_blank" rel="noopener noreferrer">
                    {m.nombre}
                    {n in EN_INGLES && <span className="idioma"> en inglés</span>}
                    <ExternalLink aria-hidden="true" size={14} />
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                  <p>{m.descripcion}</p>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </section>
  )
}

export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="nf">
        <section className="portada">
          <div className="portada-texto">
            <a className="volver" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
            </a>
            <h1>{PORTADA.titulo}</h1>
            <p>{PORTADA.texto}</p>
          </div>
          <Muralla />
        </section>

        <div className="cuerpo">
          <Bitacora />
          <TorresVecinas />
        </div>

        <section className="siguenos" aria-labelledby="siguenos-titulo">
          <h2 id="siguenos-titulo">{SIGUENOS.titulo}</h2>
          <p>{SIGUENOS.texto}</p>
          <ul>
            {SIGUENOS.redes.map((r) => (
              <li key={r.nombre}>
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  {r.nombre} <ExternalLink aria-hidden="true" size={14} />
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="boton" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={18} /> Regresar a Tiempo del fin
          </a>
        </section>
      </main>
      <PieContenido />
    </>
  )
}
