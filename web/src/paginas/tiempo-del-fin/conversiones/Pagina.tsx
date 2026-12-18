import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, Droplet, Sprout } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { conNegritas, crearLectura, Versos } from '../Citas'
import { DERECHOS_RVR1960 } from '../rvr1960'
import { CIERRE, PORTADA, SECCIONES as SECCIONES_JSON } from './contenido'
import { corregir, escribirCifra, partirCierre, partirCifra, partirPais, VERSICULOS } from './datos'
import { ALTO, ANCHO, LUGARES, TIERRA } from './mapa'

const ACTUAL = '/page/Tiempo del Fin/analisisescatologico/conversiones.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'

type Bloque =
  | { tipo: 'parrafo'; texto: string }
  | { tipo: 'cifra'; numero: string; etiqueta: string }
  | { tipo: 'registro'; cuando: string; texto: string }
  | { tipo: 'pais'; texto: string }
  | { tipo: 'profecia'; texto: string; cita: string }
  | { tipo: 'subtitulo'; texto: string }
  | { tipo: 'versiculo'; cita: string; texto: string }
  | { tipo: 'oracion'; texto: string }
type Seccion = { titulo: string; subtitulo?: string; bloques: Bloque[] }

const SECCIONES = SECCIONES_JSON as unknown as Seccion[]
const IDS = [
  'despertar',
  'cifras',
  'cronologia',
  'epicentros',
  'profecia',
  'causas',
  'significado',
  'paradoja',
  'oracion',
]

const Lectura = crearLectura(VERSICULOS)
const de = <T extends Bloque['tipo']>(s: Seccion, tipo: T) =>
  s.bloques.filter((b): b is Extract<Bloque, { tipo: T }> => b.tipo === tipo)

/** ** marca negrita y _ _ lo que la página vieja ponía como cita (se muestra en cursiva). */
function formato(texto: string): ReactNode {
  return texto
    .split('_')
    .map((trozo, i) =>
      i % 2 === 1 ? <em key={i}>{conNegritas(trozo)}</em> : <Fragment key={i}>{conNegritas(trozo)}</Fragment>,
    )
}

const sinComillas = (t: string) => t.replace(/^"|"$/g, '')
const movimientoReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Se activa una sola vez, cuando el elemento entra en pantalla. */
function useVisto<T extends Element>() {
  const ref = useRef<T>(null)
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observador = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true)
          observador.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])
  return [ref, visto] as const
}

/** El número sube desde cero; al terminar queda escrito igual que en la página vieja. */
function Cifra({ numero, visto }: { numero: string; visto: boolean }) {
  const partes = partirCifra(numero)
  const [mostrado, setMostrado] = useState(partes ? escribirCifra(0, partes.decimales) + partes.resto : numero)
  useEffect(() => {
    if (!partes || !visto) return
    if (movimientoReducido()) return setMostrado(numero)
    let marco = 0
    const inicio = performance.now()
    const paso = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / 1400)
      const suave = 1 - Math.pow(1 - t, 3)
      setMostrado(t < 1 ? escribirCifra(partes.valor * suave, partes.decimales) + partes.resto : numero)
      if (t < 1) marco = requestAnimationFrame(paso)
    }
    marco = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(marco)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visto, numero])
  return (
    <span className="lectura-numero" aria-hidden="true">
      {mostrado}
    </span>
  )
}

/** Cada cifra es la lectura de un pluviómetro: el agua sube mientras el número cuenta. */
function Lecturas({ cifras }: { cifras: Extract<Bloque, { tipo: 'cifra' }>[] }) {
  const [ref, visto] = useVisto<HTMLUListElement>()
  return (
    <ul ref={ref} className={visto ? 'lecturas vistas' : 'lecturas'}>
      {cifras.map((c, i) => (
        <li key={c.etiqueta} className="lectura" style={{ '--i': i } as React.CSSProperties}>
          <span className="tubo" aria-hidden="true">
            <span className="agua" />
          </span>
          <span className="lectura-texto">
            <Cifra numero={c.numero} visto={visto} />
            <span className="sr-only">{c.numero}: </span>
            <span className="lectura-etiqueta">{c.etiqueta}</span>
          </span>
        </li>
      ))}
    </ul>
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
    for (const id of IDS) {
      const el = document.getElementById(id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return (
    <div className="indice" role="navigation" aria-label="Contenido de la página">
      <ol>
        {SECCIONES.map((s, i) => (
          <li key={IDS[i]}>
            <a href={`#${IDS[i]}`} aria-current={IDS[i] === actual ? 'location' : undefined}>
              {s.titulo}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** El pluviómetro grande de la portada: el agua sube una vez al cargar. */
function Pluviometro() {
  const marcas = Array.from({ length: 11 }, (_, i) => i)
  return (
    <svg className="pluviometro" viewBox="0 0 120 400" aria-hidden="true">
      <defs>
        <clipPath id="tubo-interior">
          <rect x="34" y="50" width="52" height="320" rx="4" />
        </clipPath>
      </defs>
      <path className="embudo" d="M14 20 H106 L86 50 H34 Z" />
      <rect className="tubo-vidrio" x="34" y="50" width="52" height="320" rx="4" />
      <g clipPath="url(#tubo-interior)">
        <rect className="agua-grande" x="34" y="50" width="52" height="320" />
      </g>
      {marcas.map((i) => (
        <g key={i}>
          <line className="marca" x1="86" x2={i % 5 === 0 ? 100 : 94} y1={370 - i * 32} y2={370 - i * 32} />
          {i % 5 === 0 && (
            <text className="marca-texto" x="104" y={374 - i * 32}>
              {i * 10}
            </text>
          )}
        </g>
      ))}
      <rect className="base" x="26" y="370" width="68" height="14" rx="2" />
    </svg>
  )
}

function Mapa({ paises }: { paises: Extract<Bloque, { tipo: 'pais' }>[] }) {
  const [elegido, setElegido] = useState<string | null>(null)
  const lista = paises.map((p) => partirPais(p.texto))
  return (
    <div className="mapa">
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label="Mapa de África y Asia con los ocho países marcados">
        <path className="tierra" d={TIERRA} />
        {lista.map(({ nombre }) => {
          const [x, y] = LUGARES[nombre]
          return (
            <g
              key={nombre}
              className={elegido === nombre ? 'gota elegida' : 'gota'}
              transform={`translate(${x} ${y})`}
              onMouseEnter={() => setElegido(nombre)}
              onMouseLeave={() => setElegido(null)}
            >
              <circle r="11" className="gota-halo" />
              <path d="M0 -8 C4 -2 6 1 6 4 A6 6 0 0 1 -6 4 C-6 1 -4 -2 0 -8 Z" />
              <text y="22" textAnchor="middle">
                {nombre}
              </text>
            </g>
          )
        })}
      </svg>
      <ol className="paises">
        {lista.map(({ nombre, nota }) => (
          <li
            key={nombre}
            className={elegido === nombre ? 'elegido' : undefined}
            onMouseEnter={() => setElegido(nombre)}
            onMouseLeave={() => setElegido(null)}
          >
            <Droplet aria-hidden="true" size={15} />
            <span>
              <strong>{nombre}</strong>, {nota}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Zacarías 10:1 se cita a medias; tocar la cita abre el versículo completo. */
function VersoFinal({ cita, texto }: { cita: string; texto: string }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <figure className="verso-final">
      <blockquote>
        <p>«{sinComillas(texto)}»</p>
      </blockquote>
      <figcaption>
        <button
          type="button"
          className="cita-tocable"
          aria-expanded={abierto}
          aria-controls="zacarias"
          onClick={() => setAbierto((a) => !a)}
        >
          {cita}
        </button>
      </figcaption>
      {abierto && <Versos id="zacarias" pasaje={VERSICULOS[cita]} />}
    </figure>
  )
}

function Cuerpo({ s }: { s: Seccion }): ReactNode {
  const cifras = de(s, 'cifra')
  const registros = de(s, 'registro')
  const paises = de(s, 'pais')
  const profecias = de(s, 'profecia')
  const oraciones = de(s, 'oracion')
  return (
    <>
      {s.subtitulo && <h3 className="subtitulo">{s.subtitulo}</h3>}
      {paises.length > 0 && <Mapa paises={paises} />}
      {cifras.length > 0 && <Lecturas cifras={cifras} />}
      {registros.length > 0 && (
        <table className="temporadas">
          <thead>
            <tr>
              <th scope="col">Temporada</th>
              <th scope="col">Anotación</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((r) => {
              const [cuando, donde] = r.cuando.split(': ')
              return (
                <tr key={r.cuando}>
                  <th scope="row">
                    <span className="cuando">{cuando}</span>
                    <span className="donde">{donde}</span>
                  </th>
                  <td>{formato(r.texto)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
      {profecias.map((p) => (
        <figure key={p.cita} className="profecia">
          <blockquote>
            <p>«{sinComillas(corregir(p.texto))}»</p>
          </blockquote>
          <figcaption>{p.cita}</figcaption>
        </figure>
      ))}
      {s.bloques.map((b, i) => {
        if (b.tipo === 'subtitulo') return <h3 key={i}>{b.texto}</h3>
        if (b.tipo === 'parrafo')
          return b.texto.includes('Joel 2:28-32') ? (
            <Lectura key={i} texto={b.texto} />
          ) : (
            <p key={i}>{formato(corregir(b.texto))}</p>
          )
        return null
      })}
      {oraciones.length > 0 && (
        <ul className="oraciones">
          {oraciones.map((o) => (
            <li key={o.texto}>
              <Sprout aria-hidden="true" size={18} />
              <span>{conNegritas(o.texto)}</span>
            </li>
          ))}
        </ul>
      )}
      {de(s, 'versiculo').map((v) => (
        <VersoFinal key={v.cita} cita={v.cita} texto={v.texto} />
      ))}
    </>
  )
}

export function Pagina() {
  const cierre = partirCierre(CIERRE)
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="cv">
        <div className="cv-volver">
          <a className="volver" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
        </div>
        <section className="portada" aria-labelledby="titulo">
          <div className="portada-texto">
            <h1 id="titulo">{PORTADA.titulo}</h1>
            <p className="portada-subtitulo">{PORTADA.subtitulo}</p>
            <figure className="portada-verso">
              <blockquote>
                <p>«{sinComillas(PORTADA.versiculo.texto)}»</p>
              </blockquote>
              <figcaption>{PORTADA.versiculo.cita}</figcaption>
            </figure>
          </div>
          <Pluviometro />
        </section>

        <div className="cv-cuerpo">
          <Indice />
          <div className="cv-libreta">
            {SECCIONES.map((s, i) => (
              <section
                key={IDS[i]}
                id={IDS[i]}
                className={IDS[i] === 'profecia' ? 'entrada entrada-lluvia' : 'entrada'}
                aria-labelledby={`${IDS[i]}-titulo`}
              >
                <h2 id={`${IDS[i]}-titulo`}>{s.titulo}</h2>
                <Cuerpo s={s} />
              </section>
            ))}
            <figure className="cierre">
              <blockquote>
                <p>«{cierre.texto}»</p>
              </blockquote>
              <figcaption>{cierre.cita}</figcaption>
            </figure>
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
