import { Fragment, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { partirEnCitas, type Pasaje } from '../rvr1960'
import { CITA_INICIAL, PORTADA, SECCIONES } from './contenido'
import { CORRECCIONES_RVR1960, DERECHOS_RVR1960, VERSICULOS } from './datos'
import type { Bloque } from './tipos'

const ACTUAL = '/page/Tiempo del Fin/fundamentos/base-profetica.html'
const CLAVES = Object.keys(VERSICULOS)

/** Las negritas del texto viejo vienen entre ** **. */
function conNegritas(texto: string): ReactNode {
  const partes = texto.split('**')
  return partes.map((p, i) => (i % 2 === 1 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>))
}

/** Texto con sus citas convertidas en botones; los versículos abiertos aparecen debajo. */
function Lectura({ texto, como: Como = 'p' }: { texto: string; como?: 'p' | 'span' }) {
  const id = useId()
  const [abiertas, setAbiertas] = useState<string[]>([])
  const trozos = partirEnCitas(texto, CLAVES)
  const alternar = (c: string) => setAbiertas((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]))
  return (
    <>
      <Como>
        {trozos.map((t, i) =>
          t.tipo === 'texto' ? (
            <Fragment key={i}>{conNegritas(t.valor)}</Fragment>
          ) : (
            <button
              key={i}
              type="button"
              className="cita-tocable"
              aria-expanded={abiertas.includes(t.valor)}
              aria-controls={`${id}-${i}`}
              onClick={() => alternar(t.valor)}
            >
              {t.valor}
            </button>
          ),
        )}
      </Como>
      {trozos.map((t, i) =>
        t.tipo === 'cita' && abiertas.includes(t.valor) ? (
          <Versos key={i} id={`${id}-${i}`} pasaje={VERSICULOS[t.valor]} />
        ) : null,
      )}
    </>
  )
}

function Versos({ id, pasaje }: { id?: string; pasaje: Pasaje }) {
  return (
    <blockquote id={id} className="versos">
      <p>
        {pasaje.versos.map((v) => (
          <Fragment key={v.n}>
            <sup>{v.n}</sup> {v.texto}{' '}
          </Fragment>
        ))}
      </p>
      <p className="versos-cita">{pasaje.cita}, Reina-Valera 1960</p>
    </blockquote>
  )
}

/** Las siete promesas, de Génesis a Daniel, como nudos de un mismo hilo. */
function Promesa({ pasos }: { pasos: { texto: string; cita: string }[] }) {
  const id = useId()
  const [abierta, setAbierta] = useState<string | null>(null)
  return (
    <div className="promesa">
      <ol>
        {pasos.map((p, i) => (
          <li key={p.cita}>
            <span className="nudo" aria-hidden="true" />
            <span className="promesa-texto">{p.texto}</span>
            <button
              type="button"
              className="cita-tocable"
              aria-expanded={abierta === p.cita}
              aria-controls={`${id}-p${i} ${id}`}
              onClick={() => setAbierta((a) => (a === p.cita ? null : p.cita))}
            >
              {p.cita}
            </button>
            {abierta === p.cita && <Versos id={`${id}-p${i}`} pasaje={VERSICULOS[p.cita]} />}
          </li>
        ))}
      </ol>
      {/* En pantallas anchas el versículo se abre debajo de los siete nudos; en las angostas, debajo del tocado. */}
      <div id={id} className="promesa-panel">
        {abierta && <Versos pasaje={VERSICULOS[abierta]} />}
      </div>
    </div>
  )
}

function Cita({ texto, cita }: { texto: string; cita: string }) {
  const correccion = CORRECCIONES_RVR1960[cita]
  return (
    <figure className="cita">
      <blockquote>
        <p>{correccion ? correccion.ahora : texto}</p>
      </blockquote>
      <figcaption>{cita}</figcaption>
    </figure>
  )
}

function Bloques({ bloques }: { bloques: Bloque[] }) {
  return bloques.map((b, i) => <UnBloque key={i} b={b} />)
}

function UnBloque({ b }: { b: Bloque }) {
  switch (b.tipo) {
    case 'parrafo':
      return <Lectura texto={b.texto} />
    case 'subtitulo':
      return <h3 className="subtitulo">{b.texto}</h3>
    case 'grupo':
      return null
    case 'lista':
      return <Lista items={b.items} />
    case 'caja':
      return (
        <div className="caja" role="group" aria-label={b.titulo}>
          <p className="caja-titulo">{b.titulo}</p>
          <Lista items={b.items} />
        </div>
      )
    case 'tarjeta':
      return (
        <div className="tarjeta">
          <Bloques bloques={b.bloques} />
        </div>
      )
    case 'versiculo':
      return <Cita texto={b.texto} cita={b.cita} />
    case 'dicho':
      return (
        <figure className="dicho">
          <blockquote>
            <p>{b.texto}</p>
          </blockquote>
          <figcaption>{b.autor}</figcaption>
        </figure>
      )
    case 'libro':
      return <Libro b={b} />
    case 'promesa':
      return <Promesa pasos={b.pasos} />
  }
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="lista">
      {items.map((x) => (
        <li key={x}>
          <Lectura texto={x} como="span" />
        </li>
      ))}
    </ul>
  )
}

function Libro({ b }: { b: Extract<Bloque, { tipo: 'libro' }> }) {
  return (
    <article className="libro">
      <h4>{b.nombre}</h4>
      {b.referencia && <p className="libro-referencia">{b.referencia}</p>}
      <p>{b.texto}</p>
      <Lista items={b.items} />
    </article>
  )
}

/** La sección de los libros se reparte en dos columnas, una por Testamento. */
function Testamentos({ bloques }: { bloques: Bloque[] }) {
  const grupos: { titulo: string; bloques: Bloque[] }[] = []
  const resto: Bloque[] = []
  for (const b of bloques) {
    if (b.tipo === 'grupo') grupos.push({ titulo: b.texto, bloques: [] })
    else if (b.tipo === 'libro' && grupos.length > 0) grupos[grupos.length - 1].bloques.push(b)
    else resto.push(b)
  }
  return (
    <>
      <div className="testamentos">
        {grupos.map((g) => (
          <div key={g.titulo} className="testamento" role="group" aria-labelledby={`t-${g.titulo}`}>
            <h3 id={`t-${g.titulo}`} className="testamento-titulo">
              {g.titulo}
            </h3>
            <Bloques bloques={g.bloques} />
          </div>
        ))}
      </div>
      <Bloques bloques={resto} />
    </>
  )
}

function useSeccionActual() {
  const [actual, setActual] = useState<string>(SECCIONES[0].id)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const s of SECCIONES) {
      const el = document.getElementById(s.id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return actual
}

/** El hilo se tiñe de grana hasta el punto que se está leyendo. */
function useTenido(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      const leido = (window.innerHeight * 0.5 - r.top) / r.height
      el.style.setProperty('--tenido', String(Math.min(1, Math.max(0, leido))))
    }
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      cancelAnimationFrame(cuadro)
    }
  }, [ref])
}

export function Pagina() {
  const actual = useSeccionActual()
  const recorrido = useRef<HTMLDivElement>(null)
  useTenido(recorrido)
  const indiceActual = SECCIONES.findIndex((s) => s.id === actual)

  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="bp">
        <section className="portada">
          <a className="volver" href="/page/Tiempo%20del%20Fin/introduccion.html">
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
          <h1>{PORTADA.titulo}</h1>
          <p className="portada-texto">{PORTADA.texto}</p>
        </section>

        <div className="cuerpo">
          <div className="indice" role="navigation" aria-label="Secciones de la página">
            <ol>
              {SECCIONES.map((s, i) => (
                <li key={s.id} className={i <= indiceActual ? 'tenida' : undefined}>
                  <a href={`#${s.id}`} aria-current={s.id === actual ? 'location' : undefined}>
                    <span className="nudo" aria-hidden="true" />
                    {s.indice}
                  </a>
                </li>
              ))}
            </ol>
            <figure className="cita cita-inicial">
              <blockquote>
                <p>{CITA_INICIAL.texto}</p>
              </blockquote>
              <figcaption>{CITA_INICIAL.cita}</figcaption>
            </figure>
          </div>

          <div className="recorrido" ref={recorrido}>
            <div className="hilo" aria-hidden="true">
              <span className="hilo-tenido" />
            </div>
            <p className="extremo extremo-inicio" aria-hidden="true">
              Génesis 3:15
            </p>
            {SECCIONES.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className={`seccion${i <= indiceActual ? ' tenida' : ''}`}
                aria-labelledby={`${s.id}-titulo`}
              >
                <span className="nudo nudo-seccion" aria-hidden="true">
                  {i + 1}
                </span>
                <h2 id={`${s.id}-titulo`}>{s.titulo}</h2>
                {s.id === 'libros' ? <Testamentos bloques={s.bloques} /> : <Bloques bloques={s.bloques} />}
              </section>
            ))}
            <p className="extremo extremo-fin" aria-hidden="true">
              Apocalipsis
            </p>
            <p className="derechos">{DERECHOS_RVR1960}</p>
          </div>
        </div>
      </main>
      <PieContenido />
    </>
  )
}
