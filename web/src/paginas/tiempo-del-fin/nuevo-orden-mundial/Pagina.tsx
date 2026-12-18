import { Fragment, useEffect, useId, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { INDICE, PORTADA, SECCIONES } from './contenido'
import { corregir, LUGARES_CRONOLOGIA, partirEnSiglas, SIGLAS, type Trozo } from './datos'
import { ALTO_MAPA, ANCHO_MAPA, TIERRA } from './mapa'

const ACTUAL = '/page/Tiempo del Fin/nuevo-orden-mundial.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'

type Seccion = (typeof SECCIONES)[number]
type Bloque = NonNullable<Seccion['bloques']>[number]

const seccion = (id: string) => SECCIONES.find((s) => s.id === id)!
const FILAS = seccion('cronologia').filas!

function Sigla({ sigla }: { sigla: string }) {
  const [abierta, setAbierta] = useState(false)
  const id = useId()
  return (
    <>
      <button
        type="button"
        className="sigla"
        aria-expanded={abierta}
        aria-controls={id}
        onClick={() => setAbierta(!abierta)}
      >
        {sigla}
      </button>
      {abierta && (
        <span id={id} className="sigla-nombre">
          {' '}
          ({SIGLAS[sigla]})
        </span>
      )}
    </>
  )
}

/**
 * Marca la primera aparición de cada sigla de una sección. Cada sección crea su marcador al dibujarse y lo llama en
 * el orden del texto, así el resultado no depende de cuántas veces React dibuje cada parte.
 */
function marcador() {
  const vistas = new Set<string>()
  return (texto: string) => partirEnSiglas(corregir(texto), vistas)
}
type Marcar = ReturnType<typeof marcador>

function Texto({ trozos }: { trozos: Trozo[] }) {
  return (
    <>
      {trozos.map((t, i) =>
        t.tipo === 'sigla' ? <Sigla key={i} sigla={t.valor} /> : <Fragment key={i}>{t.valor}</Fragment>,
      )}
    </>
  )
}

/** Agrupa los bloques de una sección: lo que va antes del primer subtítulo, cada subtítulo con sus párrafos y lo final. */
function agrupar(bloques: Bloque[]) {
  const antes: Bloque[] = []
  const grupos: { titulo: string; parrafos: Bloque[] }[] = []
  for (const b of bloques) {
    if (b.tipo === 'subtitulo') grupos.push({ titulo: b.texto, parrafos: [] })
    else if (grupos.length) grupos[grupos.length - 1].parrafos.push(b)
    else antes.push(b)
  }
  return { antes, grupos }
}

function parrafos(bloques: Bloque[], marcar: Marcar) {
  return bloques.map((b) => (
    <p key={b.texto} className={b.caja === 'critical-note' ? 'nota-critica' : undefined}>
      <Texto trozos={marcar(b.texto)} />
    </p>
  ))
}

/** El atlas: los ocho hechos de la cronología como sellos sobre el Atlántico norte, unidos en orden. */
function Atlas() {
  const ruta = LUGARES_CRONOLOGIA.map((l, i) => {
    if (i === 0) return `M${l.punto[0]} ${l.punto[1]}`
    const [x0, y0] = LUGARES_CRONOLOGIA[i - 1].punto
    const [x1, y1] = l.punto
    const alto = Math.min(60, Math.hypot(x1 - x0, y1 - y0) / 4)
    return `Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - alto} ${x1} ${y1}`
  }).join(' ')
  return (
    <div className="atlas">
      <svg viewBox={`0 0 ${ANCHO_MAPA} ${ALTO_MAPA}`} role="img" aria-labelledby="atlas-titulo">
        <title id="atlas-titulo">
          Mapa del Atlántico norte con los ocho hechos de la cronología, de Westfalia (1648) a Ginebra (2020)
        </title>
        <g className="atlas-reticula" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`v${i}`} x1={(ANCHO_MAPA / 7) * i} x2={(ANCHO_MAPA / 7) * i} y1={0} y2={ALTO_MAPA} />
          ))}
          {[1, 2, 3].map((i) => (
            <line key={`h${i}`} y1={(ALTO_MAPA / 4) * i} y2={(ALTO_MAPA / 4) * i} x1={0} x2={ANCHO_MAPA} />
          ))}
        </g>
        <path className="atlas-tierra" d={TIERRA} />
        <path className="atlas-ruta" d={ruta} />
        {LUGARES_CRONOLOGIA.map((l, i) => (
          <a key={l.anio} href={`#hecho-${l.anio}`} aria-label={`${l.anio}, ${l.ciudad}: ${FILAS[i].texto}`}>
            <line className="atlas-guia" x1={l.punto[0]} y1={l.punto[1]} x2={l.sello[0]} y2={l.sello[1]} />
            <circle className="atlas-punto" cx={l.punto[0]} cy={l.punto[1]} r={2.6} />
            <circle className="atlas-sello" cx={l.sello[0]} cy={l.sello[1]} r={13} />
            <text className="atlas-numero" x={l.sello[0]} y={l.sello[1] + 4}>
              {i + 1}
            </text>
            <text className="atlas-anio" x={l.sello[0]} y={l.sello[1] + 26}>
              {l.anio}, {l.ciudad}
            </text>
          </a>
        ))}
      </svg>
    </div>
  )
}

function useSeccionActual() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const s of INDICE) {
      const el = document.getElementById(s.id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return actual
}

function Indice() {
  const actual = useSeccionActual()
  return (
    <div className="indice" role="navigation" aria-label="Contenido de la página">
      <ol>
        {INDICE.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === actual ? 'location' : undefined}>
              {s.texto}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Cabecera({ s }: { s: Seccion }) {
  return <h2 id={`${s.id}-titulo`}>{s.titulo}</h2>
}

function Cronologia() {
  const s = seccion('cronologia')
  return (
    <section id={s.id} className="seccion" aria-labelledby={`${s.id}-titulo`}>
      <Cabecera s={s} />
      <ol className="cronologia">
        {FILAS.map((f, i) => (
          <li key={f.anio} id={`hecho-${f.anio}`}>
            <span className="cronologia-sello" aria-hidden="true">
              {i + 1}
            </span>
            <span className="cronologia-anio">{f.anio}</span>
            <span className="cronologia-texto">
              <Texto trozos={marcador()(f.texto)} />
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Las cinco corrientes: en columnas en la computadora y con pestañas en el celular. */
function Corrientes() {
  const s = seccion('corrientes')
  const { antes, grupos } = agrupar(s.bloques!)
  const [activa, setActiva] = useState(0)
  const base = useId()
  const marcar = marcador()
  return (
    <section id={s.id} className="seccion" aria-labelledby={`${s.id}-titulo`}>
      <Cabecera s={s} />
      {parrafos(antes, marcar)}
      <div className="pestanas" role="tablist" aria-label="Corrientes interpretativas">
        {grupos.map((g, i) => (
          <button
            key={g.titulo}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-selected={i === activa}
            aria-controls={`${base}-p${i}`}
            onClick={() => setActiva(i)}
          >
            {g.titulo.split(' / ')[0]}
          </button>
        ))}
      </div>
      <div className="corrientes">
        {grupos.map((g, i) => (
          <div
            key={g.titulo}
            id={`${base}-p${i}`}
            role="tabpanel"
            aria-labelledby={`${base}-t${i}`}
            className={`corriente${i === activa ? ' activa' : ''}${i === grupos.length - 1 ? ' corriente-critica' : ''}`}
          >
            <h3>{g.titulo}</h3>
            {parrafos(g.parrafos, marcar)}
          </div>
        ))}
      </div>
    </section>
  )
}

function Actores() {
  const s = seccion('actores')
  const { antes, grupos } = agrupar(s.bloques!)
  const marcar = marcador()
  return (
    <section id={s.id} className="seccion" aria-labelledby={`${s.id}-titulo`}>
      <Cabecera s={s} />
      {parrafos(antes, marcar)}
      <div className="actores">
        {grupos.map((g) => (
          <div key={g.titulo} className="actor">
            <h3>{g.titulo}</h3>
            {parrafos(g.parrafos, marcar)}
          </div>
        ))}
      </div>
    </section>
  )
}

/** Las perspectivas: un camino que se abre en tres, cada rama lleva a su escenario. */
function Perspectivas() {
  const s = seccion('perspectivas')
  const { antes, grupos } = agrupar(s.bloques!)
  const escenarios = grupos.map((g) => ({
    ...g,
    propios: g.parrafos.filter((p) => p.caja === 'scenario'),
  }))
  const cierre = grupos.flatMap((g) => g.parrafos.filter((p) => p.caja !== 'scenario'))
  const marcar = marcador()
  const ramas = ['M150 150 C150 110, 60 90, 50 40', 'M150 150 V40', 'M150 150 C150 110, 240 90, 250 40']
  return (
    <section id={s.id} className="seccion" aria-labelledby={`${s.id}-titulo`}>
      <Cabecera s={s} />
      {parrafos(antes, marcar)}
      <div className="camino">
        <svg viewBox="0 0 300 170" aria-hidden="true">
          <path className="camino-tronco" d="M150 170 V150" />
          {ramas.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <ol>
          {escenarios.map((e, i) => (
            <li key={e.titulo}>
              <a href={`#escenario-${i + 1}`}>{e.titulo}</a>
            </li>
          ))}
        </ol>
      </div>
      {escenarios.map((e, i) => (
        <div key={e.titulo} id={`escenario-${i + 1}`} className="escenario">
          <h3>
            <span className="escenario-numero" aria-hidden="true">
              {i + 1}.
            </span>{' '}
            {e.titulo}
          </h3>
          {parrafos(e.propios, marcar)}
        </div>
      ))}
      <div className="escenarios-cierre">{parrafos(cierre, marcar)}</div>
    </section>
  )
}

function SeccionSimple({ id }: { id: string }) {
  const s = seccion(id)
  const marcar = marcador()
  const caja = s.bloques![0]?.caja
  return (
    <section id={s.id} className={`seccion seccion-${caja ?? 'simple'}`} aria-labelledby={`${s.id}-titulo`}>
      <Cabecera s={s} />
      {parrafos(s.bloques!, marcar)}
    </section>
  )
}

export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="nom">
        <section className="portada">
          <div className="portada-texto">
            <a className="volver" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
            </a>
            <h1>{PORTADA.titulo}</h1>
            <p className="portada-lema">{PORTADA.texto}</p>
          </div>
          <Atlas />
        </section>

        <div className="cuerpo">
          <Indice />
          <div className="contenido">
            <SeccionSimple id="introduccion" />
            <Cronologia />
            <Corrientes />
            <Actores />
            <SeccionSimple id="teorias-alternativas" />
            <SeccionSimple id="implicaciones" />
            <SeccionSimple id="geopolitica" />
            <Perspectivas />
            <SeccionSimple id="fuentes" />
            <div className="final">
              <a className="boton" href={INTRODUCCION}>
                <ArrowLeft aria-hidden="true" size={18} /> Regresar a Tiempo del fin
              </a>
            </div>
          </div>
        </div>
      </main>
      <PieContenido />
    </>
  )
}
