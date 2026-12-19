import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  Church,
  Coins,
  Globe2,
  HandHeart,
  Landmark,
  ScrollText,
  ShieldAlert,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { crearLectura } from '../Citas'
import { DERECHOS_RVR1960 } from '../rvr1960'
import { CIERRE, GRAFICAS as GRAFICAS_JSON, PORTADA, SECCIONES as SECCIONES_JSON } from './contenido'
import { CLAVE_REGION, corregir, graficaAlDia, numero, portadaAlDia, textoAlDia, VERSICULOS } from './datos'
import { ALTO, ANCHO, LISTA_USCIRF, REGIONES, RESTO } from './mapa'

const ACTUAL = '/page/Tiempo del Fin/analisisescatologico/persecusion.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'

type Tarjeta = { titulo: string; paises?: string; texto: string }
type Seccion = {
  titulo: string
  subtitulo: string
  graficas: { titulo: string; id: string }[]
  tarjetas: Tarjeta[]
  cita: { texto: string; autor: string } | null
}
type Grafica = { tipo: string; etiquetas: string[]; series: { nombre: string | null; valores: number[] }[] }

const SECCIONES = SECCIONES_JSON as unknown as Seccion[]
const GRAFICAS = Object.fromEntries(
  Object.entries(GRAFICAS_JSON as unknown as Record<string, Grafica>).map(([id, g]) => [id, graficaAlDia(id, g)]),
)
const IDS = ['analisis', 'zonas', 'tipos', 'datos', 'respuesta']
const INDICE = [...SECCIONES.map((s, i) => ({ id: IDS[i], texto: s.titulo })), { id: 'fuentes', texto: 'Fuentes' }]

/** «16:33» en la cita de Jesús también abre Juan 16:33. */
const Lectura = crearLectura({ ...VERSICULOS, '16:33': VERSICULOS['Juan 16:33'] })

const ICONOS_TIPOS: LucideIcon[] = [Landmark, Users, ShieldAlert, Coins]
const ICONOS_RESPUESTA: LucideIcon[] = [Globe2, Landmark, HandHeart, Church]
const TONOS = ['oriente', 'asia', 'africa', 'america'] as const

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

/** La llama de la portada: una sola, encendida. */
function Llama() {
  return (
    <svg className="llama" viewBox="0 0 60 120" aria-hidden="true">
      <defs>
        <radialGradient id="llama-luz" cx="50%" cy="60%" r="60%">
          <stop offset="0" stopColor="#ffe2a8" />
          <stop offset="0.45" stopColor="#f0a54a" />
          <stop offset="1" stopColor="#b8541f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="llama-halo" cx="30" cy="48" r="28" />
      <path
        className="llama-fuego"
        d="M30 8 C40 26 46 36 46 50 A16 16 0 0 1 14 50 C14 38 22 30 30 8 Z"
        fill="url(#llama-luz)"
      />
      <path className="llama-centro" d="M30 30 C35 40 38 45 38 52 A8 8 0 0 1 22 52 C22 46 26 41 30 30 Z" />
      <rect className="llama-cirio" x="24" y="66" width="12" height="50" rx="2" />
    </svg>
  )
}

/** Cada gráfica se puede leer también como tabla. */
function Datos({ g }: { g: Grafica }) {
  return (
    <details className="datos">
      <summary>Ver los datos</summary>
      <table>
        <thead>
          <tr>
            <th scope="col">Dato</th>
            {g.series.map((s, i) => (
              <th key={i} scope="col">
                {s.nombre ?? 'Valor'}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {g.etiquetas.map((e, i) => (
            <tr key={e}>
              <th scope="row">{e}</th>
              {g.series.map((s, j) => (
                <td key={j}>{numero(s.valores[i])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}

/** Barras horizontales grabadas; la más larga ocupa el ancho. */
function Barras({ g, maximo, sufijo = '' }: { g: Grafica; maximo?: number; sufijo?: string }) {
  const valores = g.series[0].valores
  const tope = maximo ?? Math.max(...valores)
  return (
    <ul className="barras" aria-hidden="true">
      {g.etiquetas.map((e, i) => (
        <li key={e}>
          <span className="barra-nombre">{e}</span>
          <span className="barra-pista">
            <span className="barra" style={{ width: `${(valores[i] / tope) * 100}%` }} />
          </span>
          <span className="barra-valor">
            {numero(valores[i])}
            {sufijo}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** La distribución regional como una franja de piedra repartida (los valores suman 100). */
function Reparto({ g }: { g: Grafica }) {
  const valores = g.series[0].valores
  return (
    <div aria-hidden="true">
      <div className="reparto">
        {valores.map((v, i) => (
          <span key={i} className={`reparto-${i}`} style={{ flexGrow: v }}>
            {v} %
          </span>
        ))}
      </div>
      <ul className="reparto-clave">
        {g.etiquetas.map((e, i) => (
          <li key={e}>
            <i className={`reparto-${i}`} /> {e}, {valores[i]} %
          </li>
        ))}
      </ul>
    </div>
  )
}

/** El crecimiento de la iglesia: una línea por país, cada una con su propia escala. */
function Lineas({ g }: { g: Grafica }) {
  return (
    <div className="lineas" aria-hidden="true">
      {g.series.map((s) => {
        const max = Math.max(...s.valores)
        const min = 0
        const x = (i: number) => 20 + (i * 260) / (g.etiquetas.length - 1)
        const y = (v: number) => 110 - ((v - min) / (max - min)) * 90
        const d = s.valores.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
        return (
          <figure key={s.nombre} className="linea">
            <figcaption>{s.nombre}</figcaption>
            <svg viewBox="0 0 300 140">
              <line className="eje" x1="20" x2="280" y1="110" y2="110" />
              <path className="area" d={`${d}L${x(s.valores.length - 1)} 110L20 110Z`} />
              <path className="trazo" d={d} />
              {s.valores.map((v, i) => (
                <g key={i}>
                  <circle cx={x(i)} cy={y(v)} r="3.5" />
                  <text className="punto-valor" x={x(i)} y={y(v) - 9} textAnchor="middle">
                    {numero(v)}
                  </text>
                  <text className="punto-anio" x={x(i)} y="128" textAnchor="middle">
                    {g.etiquetas[i]}
                  </text>
                </g>
              ))}
            </svg>
          </figure>
        )
      })}
    </div>
  )
}

function Grafica({ id, titulo }: { id: string; titulo: string }) {
  const g = GRAFICAS[id]
  let dibujo: ReactNode
  if (id === 'regionalChart') dibujo = <Reparto g={g} />
  else if (id === 'growthChart') dibujo = <Lineas g={g} />
  else if (id === 'causesChart' || id === 'cpcChart') dibujo = <Barras g={g} maximo={100} />
  else dibujo = <Barras g={g} />
  const nombre = g.series.length === 1 && g.series[0].nombre ? `${g.series[0].nombre}` : null
  return (
    <figure className={`grafica grafica-${id}`}>
      <figcaption>
        <h3>{titulo}</h3>
        {nombre && <span className="grafica-serie">{nombre}</span>}
      </figcaption>
      {dibujo}
      <Datos g={g} />
    </figure>
  )
}

function Mapa({ elegida }: { elegida: string | null }) {
  return (
    <figure className="mapa">
      <svg
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        role="img"
        aria-label="Mapa del mundo con las cuatro zonas críticas y los diez países de especial preocupación"
      >
        <path className="pais resto" d={RESTO} />
        {TONOS.map((t) => (
          <path key={t} className={`pais ${t}${elegida && elegida !== t ? ' apagada' : ''}`} d={REGIONES[t]} />
        ))}
        {Object.entries(LISTA_USCIRF).map(([nombre, [x, y]]) => (
          <g key={nombre} className="uscirf" transform={`translate(${x} ${y})`}>
            <circle r="3.2" />
          </g>
        ))}
      </svg>
      <figcaption className="mapa-clave">
        {SECCIONES[1].tarjetas.map((t) => (
          <span key={t.titulo}>
            <i className={`muestra ${CLAVE_REGION[t.titulo]}`} /> {t.titulo}
          </span>
        ))}
        <span>
          <i className="muestra uscirf" /> Países de especial preocupación (USCIRF)
        </span>
      </figcaption>
    </figure>
  )
}

function Cita({ cita }: { cita: { texto: string; autor: string } }) {
  return (
    <figure className="inscripcion">
      <blockquote>
        <p>«{corregir(cita.texto)}»</p>
      </blockquote>
      <Lectura como="div" className="inscripcion-autor" texto={corregir(cita.autor)} />
    </figure>
  )
}

function Seccion({ s, i }: { s: Seccion; i: number }) {
  const [elegida, setElegida] = useState<string | null>(null)
  const iconos = i === 2 ? ICONOS_TIPOS : ICONOS_RESPUESTA
  return (
    <section id={IDS[i]} className="placa" aria-labelledby={`${IDS[i]}-titulo`}>
      <h2 id={`${IDS[i]}-titulo`}>{s.titulo}</h2>
      <p className="placa-subtitulo">{s.subtitulo}</p>
      {i === 1 && <Mapa elegida={elegida} />}
      {s.graficas.length > 0 && (
        <div className={s.graficas.length > 2 ? 'graficas tres' : 'graficas'}>
          {s.graficas.map((g) => (
            <Grafica key={g.id} id={g.id} titulo={textoAlDia(g.titulo)} />
          ))}
        </div>
      )}
      {s.tarjetas.length > 0 && (
        <ul className={i === 1 ? 'zonas' : 'lapidas'}>
          {s.tarjetas.map((t, j) => {
            const Icono = iconos[j]
            const tono = i === 1 ? CLAVE_REGION[t.titulo] : undefined
            return (
              <li
                key={t.titulo}
                className={tono}
                onMouseEnter={() => tono && setElegida(tono)}
                onMouseLeave={() => setElegida(null)}
              >
                {i !== 1 && <Icono aria-hidden="true" size={22} strokeWidth={1.6} />}
                <h3>{t.titulo}</h3>
                {t.paises && <p className="zona-paises">{t.paises}</p>}
                <p>{textoAlDia(t.texto)}</p>
              </li>
            )
          })}
        </ul>
      )}
      {s.cita && <Cita cita={s.cita} />}
    </section>
  )
}

export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="pe">
        <div className="pe-volver">
          <a className="volver" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
        </div>
        <section className="portada" aria-labelledby="titulo">
          <Llama />
          <h1 id="titulo">{PORTADA.titulo}</h1>
          <p className="portada-subtitulo">{PORTADA.subtitulo}</p>
          <ul className="grabadas">
            {portadaAlDia(PORTADA.cifras).map((c) => (
              <li key={c.etiqueta}>
                <span className="grabada-numero">{c.numero}</span>
                <span className="grabada-etiqueta">{c.etiqueta}</span>
                <span className="grabada-nota">{c.nota}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="pe-cuerpo">
          <Indice />
          <div className="pe-muro">
            {SECCIONES.map((s, i) => (
              <Seccion key={IDS[i]} s={s} i={i} />
            ))}
            <section id="fuentes" className="placa fuentes" aria-labelledby="fuentes-titulo">
              <ScrollText aria-hidden="true" size={22} strokeWidth={1.6} />
              <h2 id="fuentes-titulo">{CIERRE.titulo}</h2>
              <Lectura texto={corregir(CIERRE.texto)} />
              <p className="derechos">{DERECHOS_RVR1960}</p>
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
