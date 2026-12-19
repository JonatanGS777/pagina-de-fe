import { useEffect, useState, type ReactNode } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  Banknote,
  CalendarClock,
  DollarSign,
  Euro,
  Globe2,
  Landmark,
  ScrollText,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { conNegritas, Versos } from '../Citas'
import { DERECHOS_RVR1960 } from '../rvr1960'
import { PORTADA, SECCIONES as SECCIONES_JSON } from './contenido'
import { corregir, VERSICULOS } from './datos'
import { ALTO, ANCHO, BRICS, CASOS, EEUU, RESTO, UE } from './mapa'

const ACTUAL = '/page/Tiempo del Fin/analisisescatologico/economiaglobal.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'

type Bloque =
  | { tipo: 'parrafo' | 'subtitulo' | 'rotulo' | 'aviso' | 'punto'; texto: string }
  | { tipo: 'cifra'; numero: string; etiqueta: string }
  | { tipo: 'hito'; cuando: string; texto: string }
  | { tipo: 'avance'; porcentaje: number; texto: string }
  | { tipo: 'versiculo'; cita: string; texto: string }
type Seccion = { titulo: string; bloques: Bloque[] }

const SECCIONES = SECCIONES_JSON as unknown as Seccion[]
const [PANORAMA, EUROPA, BRICS_S, MONEDAS, EEUU_S, CONVERGENCIAS, CRONOLOGIA, REFLEXION] = SECCIONES

type Parte = { id: string; seccion: Seccion; icono: LucideIcon; tono?: string }
const PANORAMA_P: Parte = { id: 'panorama', seccion: PANORAMA, icono: Globe2 }
const BLOQUES_P: Parte[] = [
  { id: 'europa', seccion: EUROPA, icono: Euro, tono: 'ue' },
  { id: 'brics', seccion: BRICS_S, icono: Landmark, tono: 'brics' },
  { id: 'eeuu', seccion: EEUU_S, icono: DollarSign, tono: 'eeuu' },
]
const DESPUES_P: Parte[] = [
  { id: 'monedas', seccion: MONEDAS, icono: Smartphone },
  { id: 'convergencias', seccion: CONVERGENCIAS, icono: ScrollText },
  { id: 'cronologia', seccion: CRONOLOGIA, icono: CalendarClock },
  { id: 'reflexion', seccion: REFLEXION, icono: Banknote },
]
const ORDEN = [PANORAMA_P, ...BLOQUES_P, ...DESPUES_P]

/** Número de serie de cada billete: la sección y su posición, como en la impresión de seguridad. */
const serie = (i: number) => `AE ${String(i + 1).padStart(2, '0')} ${String(1316 + i * 7).padStart(6, '0')}`

/** La roseta de guilloche: curvas de hipotrocoide superpuestas, como en los billetes. */
function Guilloche({ className, lazos = 18 }: { className?: string; lazos?: number }) {
  const curvas = [0, 1, 2].map((k) => {
    const R = 46 - k * 9
    const r = R / lazos
    const d = 14 - k * 3
    const puntos: string[] = []
    for (let t = 0; t <= Math.PI * 2 + 0.01; t += Math.PI / 360) {
      const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t)
      const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t)
      puntos.push(`${(50 + x).toFixed(2)} ${(50 + y).toFixed(2)}`)
    }
    return 'M' + puntos.join('L')
  })
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      {curvas.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}

/** La cita de cada versículo abre el pasaje completo en Reina-Valera 1960. */
function Leyenda({ cita, texto, id }: { cita: string; texto: string; id: string }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <figure className="leyenda">
      <blockquote>
        <p>«{corregir(texto).replace(/^"|"$/g, '')}»</p>
      </blockquote>
      <figcaption>
        <button
          type="button"
          className="cita-tocable"
          aria-expanded={abierto}
          aria-controls={id}
          onClick={() => setAbierto((a) => !a)}
        >
          {cita}
        </button>
      </figcaption>
      {abierto && <Versos id={id} pasaje={VERSICULOS[cita]} />}
    </figure>
  )
}

function Indice() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    for (const p of ORDEN) {
      const el = document.getElementById(p.id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return (
    <div className="indice" role="navigation" aria-label="Contenido de la página">
      <ol>
        {ORDEN.map((p) => (
          <li key={p.id}>
            <a href={`#${p.id}`} aria-current={p.id === actual ? 'location' : undefined}>
              {corregir(p.seccion.titulo)}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Mapa() {
  return (
    <figure className="mapa">
      <svg
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        role="img"
        aria-label="Mapa del mundo con la Unión Europea, los diez países de BRICS, Estados Unidos y los cuatro casos de monedas digitales"
      >
        <path className="pais resto" d={RESTO} />
        <path className="pais ue" d={UE} />
        <path className="pais brics" d={BRICS} />
        <path className="pais eeuu" d={EEUU} />
        {Object.entries(CASOS).map(([nombre, [x, y]]) => (
          <g key={nombre} className="caso" transform={`translate(${x} ${y})`}>
            <rect x="-3.5" y="-3.5" width="7" height="7" transform="rotate(45)" />
            <text x="7" y="3">
              {nombre}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mapa-clave">
        <span>
          <i className="muestra ue" /> Unión Europea
        </span>
        <span>
          <i className="muestra brics" /> BRICS
        </span>
        <span>
          <i className="muestra eeuu" /> Estados Unidos
        </span>
        <span>
          <i className="muestra caso" /> Casos de monedas digitales
        </span>
      </figcaption>
    </figure>
  )
}

/** Agrupa los puntos seguidos en una lista y las cifras e hitos en su propio bloque. */
function Contenido({ bloques, id }: { bloques: Bloque[]; id: string }) {
  const salida: ReactNode[] = []
  let i = 0
  while (i < bloques.length) {
    const b = bloques[i]
    const tipo = b.tipo
    let j = i
    while (j < bloques.length && bloques[j].tipo === tipo && ['punto', 'cifra', 'hito'].includes(tipo)) j++
    const grupo = bloques.slice(i, Math.max(j, i + 1))
    const clave = `${id}-${i}`
    if (tipo === 'punto')
      salida.push(
        <ul key={clave} className="puntos">
          {grupo.map((p) => (
            <li key={(p as { texto: string }).texto}>{conNegritas((p as { texto: string }).texto)}</li>
          ))}
        </ul>,
      )
    else if (tipo === 'cifra')
      salida.push(
        <ul key={clave} className="denominaciones">
          {grupo.map((c) => {
            const { numero, etiqueta } = c as Extract<Bloque, { tipo: 'cifra' }>
            return (
              <li key={etiqueta}>
                <Guilloche className="denominacion-roseta" lazos={12} />
                <span className="denominacion-numero">{numero}</span>
                <span className="denominacion-etiqueta">{etiqueta}</span>
              </li>
            )
          })}
        </ul>,
      )
    else if (tipo === 'hito')
      salida.push(
        <ol key={clave} className="hitos">
          {grupo.map((h) => {
            const { cuando, texto } = h as Extract<Bloque, { tipo: 'hito' }>
            const [fecha, nombre] = cuando.split(': ')
            return (
              <li key={cuando}>
                <span className="hito-fecha">{fecha}</span>
                <span className="hito-nombre">{nombre}</span>
                <span className="hito-texto">{texto}</span>
              </li>
            )
          })}
        </ol>,
      )
    else if (b.tipo === 'parrafo') salida.push(<p key={clave}>{conNegritas(corregir(b.texto))}</p>)
    else if (b.tipo === 'subtitulo') salida.push(<h3 key={clave}>{corregir(b.texto)}</h3>)
    else if (b.tipo === 'rotulo') salida.push(<h4 key={clave}>{corregir(b.texto)}</h4>)
    else if (b.tipo === 'aviso')
      salida.push(
        <h4 key={clave} className="aviso">
          <AlertTriangle aria-hidden="true" size={16} /> {b.texto}
        </h4>,
      )
    else if (b.tipo === 'avance')
      salida.push(
        <div key={clave} className="avance">
          <div
            className="avance-barra"
            role="progressbar"
            aria-valuenow={b.porcentaje}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Avance del euro digital"
          >
            <span style={{ width: `${b.porcentaje}%` }} />
          </div>
          <small>{corregir(b.texto)}</small>
        </div>,
      )
    else if (b.tipo === 'versiculo')
      salida.push(<Leyenda key={clave} id={`${clave}-v`} cita={b.cita} texto={b.texto} />)
    i = Math.max(j, i + 1)
  }
  return <>{salida}</>
}

function Billete({ parte, numero, sinVersiculo = false }: { parte: Parte; numero: number; sinVersiculo?: boolean }) {
  const Icono = parte.icono
  const bloques = sinVersiculo ? parte.seccion.bloques.filter((b) => b.tipo !== 'versiculo') : parte.seccion.bloques
  return (
    <section id={parte.id} className={`billete ${parte.tono ?? ''}`} aria-labelledby={`${parte.id}-titulo`}>
      <div className="billete-cabeza">
        <Icono aria-hidden="true" size={20} />
        <span className="serie">{serie(numero)}</span>
      </div>
      <h2 id={`${parte.id}-titulo`}>{corregir(parte.seccion.titulo)}</h2>
      <Contenido bloques={bloques} id={parte.id} />
    </section>
  )
}

export function Pagina() {
  const versoEEUU = EEUU_S.bloques.find((b) => b.tipo === 'versiculo') as Extract<Bloque, { tipo: 'versiculo' }>
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="eg">
        <div className="eg-volver">
          <a className="volver" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
        </div>

        <section className="portada" aria-labelledby="titulo">
          <div className="portada-billete">
            <span className="portada-serie">AP 13 16 17</span>
            <Guilloche className="portada-roseta" />
            <div className="portada-texto">
              <h1 id="titulo">{PORTADA.titulo}</h1>
              <p className="portada-subtitulo">{PORTADA.subtitulo}</p>
            </div>
            <div className="portada-leyenda">
              <Leyenda id="portada-v" cita={PORTADA.versiculo.cita} texto={PORTADA.versiculo.texto} />
            </div>
            <span className="franja" aria-hidden="true" />
          </div>
        </section>

        <div className="eg-cuerpo">
          <Indice />
          <div className="eg-mesa">
            <Billete parte={PANORAMA_P} numero={0} />

            <div className="bloques">
              <Mapa />
              <div className="bloques-columnas">
                {BLOQUES_P.map((p, i) => (
                  <Billete key={p.id} parte={p} numero={i + 1} sinVersiculo={p.id === 'eeuu'} />
                ))}
              </div>
              <Leyenda id="eeuu-v" cita={versoEEUU.cita} texto={versoEEUU.texto} />
            </div>

            {DESPUES_P.map((p, i) => (
              <Billete key={p.id} parte={p} numero={i + 4} />
            ))}

            <p className="derechos">{DERECHOS_RVR1960}</p>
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
