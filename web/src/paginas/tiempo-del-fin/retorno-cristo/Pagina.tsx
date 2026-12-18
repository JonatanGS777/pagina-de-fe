import { useEffect, useState } from 'react'
import { ArrowLeft, Check, ChevronDown, Link as IconoEnlace } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { conNegritas, crearLectura } from '../Citas'
import { CIERRE, PORTADA, SECCIONES } from './contenido'
import { ANCLAS_PREGUNTAS, CORRECCIONES_RVR1960, DERECHOS_RVR1960, MOMENTO_DEL_RAPTO, VERSICULOS } from './datos'
import type { Bloque } from './tipos'

const ACTUAL = '/page/Tiempo del Fin/fundamentos/retorno-cristo.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'
const Lectura = crearLectura(VERSICULOS)

type De<T extends Bloque['tipo']> = Extract<Bloque, { tipo: T }>

/** Banco de nubes que separa una sección de la anterior. */
function Nubes() {
  return (
    <svg className="nubes" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 90V52c60-30 120-34 170-14 30-34 96-44 140-12 40-30 110-30 150 4 46-38 128-36 170 2 34-24 92-26 130 0 44-34 120-36 160 4 40-26 100-30 150-4 50-22 90-16 130 8V90Z" />
    </svg>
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

/** Los tres hitos van en el orden de la página: Antiguo Testamento, Jesús y los apóstoles. */
function Hitos({ hitos }: De<'hitos'>) {
  return (
    <ol className="hitos">
      {hitos.map((h) => (
        <li key={h.titulo} className="hito">
          <h4>{h.titulo}</h4>
          {h.parrafos.map((p) => (
            <Lectura key={p} texto={p} />
          ))}
          <Lectura texto={h.citas} className="hito-citas" />
        </li>
      ))}
    </ol>
  )
}

function Terminos({ terminos }: De<'terminos'>) {
  return (
    <dl className="terminos">
      {terminos.map((t) => (
        <div key={t.termino}>
          <dt>{t.termino}</dt>
          <dd>
            <Lectura texto={t.texto} como="span" />
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Escudos({ escudos }: De<'escudos'>) {
  return (
    <div className={`escudos escudos-${escudos.length}`}>
      {escudos.map((e) => (
        <div key={e.titulo} className="escudo">
          <h3>{e.titulo}</h3>
          <Lectura texto={e.texto} />
        </div>
      ))}
    </div>
  )
}

/** Una barra de la tribulación con el momento del rapto que da cada postura, y debajo las tres tarjetas. */
function Posturas({ posturas }: De<'posturas'>) {
  const orden = ['antes', 'mitad', 'final'] as const
  const enOrden = [...posturas].sort(
    (a, b) => orden.indexOf(MOMENTO_DEL_RAPTO[a.nombre].lugar) - orden.indexOf(MOMENTO_DEL_RAPTO[b.nombre].lugar),
  )
  return (
    <>
      <div className="linea-posturas" role="group" aria-label="Momento del rapto según cada postura">
        <div className="tribulacion" aria-hidden="true">
          <span>tribulación</span>
        </div>
        <ol>
          {enOrden.map((p) => {
            const m = MOMENTO_DEL_RAPTO[p.nombre]
            return (
              <li key={p.nombre} className={`momento momento-${m.lugar}`}>
                <span className="momento-marca" aria-hidden="true" />
                <span className="momento-nombre">{p.nombre}</span>
                <span className="momento-palabras">{m.palabras}</span>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="posturas">
        {enOrden.map((p) => (
          <article key={p.nombre} className="postura">
            <h3>{p.nombre}</h3>
            <p className="postura-autores">{p.autores}</p>
            <p>{p.texto}</p>
            <Lista items={p.items} />
          </article>
        ))}
      </div>
    </>
  )
}

function Tabla({ encabezados, filas }: De<'tabla'>) {
  return (
    <div className="tabla">
      <table>
        <thead>
          <tr>
            {encabezados.map((e) => (
              <th key={e} scope="col">
                {e}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.evento}>
              <th scope="row">{f.evento}</th>
              <td data-titulo={encabezados[1]}>{f.descripcion}</td>
              <td data-titulo={encabezados[2]}>
                <Lectura texto={f.referencias} como="span" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function anclaDeHash(): string | null {
  const a = decodeURIComponent(location.hash.slice(1))
  return (ANCLAS_PREGUNTAS as readonly string[]).includes(a) ? a : null
}

/** Primera y segunda venida en dos columnas: los dos puntos de la lista de la página vieja. */
function DosVenidas({ items }: { items: string[] }) {
  return (
    <div className="dos-venidas">
      {items.map((x) => (
        <p key={x}>{conNegritas(x)}</p>
      ))}
    </div>
  )
}

function Preguntas({ preguntas }: De<'preguntas'>) {
  const [abierta, setAbierta] = useState<string | null>(() => anclaDeHash())
  const [copiada, setCopiada] = useState<string | null>(null)

  useEffect(() => {
    const inicial = anclaDeHash()
    // Se vuelve a bajar cuando cargan las letras: al cambiar de tamaño, el texto de arriba mueve la pregunta.
    const ir = () => inicial && document.getElementById(inicial)?.scrollIntoView({ block: 'start' })
    ir()
    void document.fonts?.ready.then(ir)
    const alCambiar = () => {
      const a = anclaDeHash()
      if (a) setAbierta(a)
    }
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const alternar = (ancla: string) => {
    const nueva = abierta === ancla ? null : ancla
    setAbierta(nueva)
    history.replaceState(null, '', nueva ? `#${nueva}` : location.pathname + location.search)
  }

  const copiar = async (ancla: string) => {
    try {
      await navigator.clipboard.writeText(`${location.origin}${location.pathname}#${ancla}`)
      setCopiada(ancla)
      setTimeout(() => setCopiada((c) => (c === ancla ? null : c)), 2200)
    } catch {
      history.replaceState(null, '', `#${ancla}`)
    }
  }

  return (
    <div className="preguntas">
      {preguntas.map((p, i) => {
        const ancla = ANCLAS_PREGUNTAS[i]
        const esta = abierta === ancla
        return (
          <div key={ancla} id={ancla} className={`pregunta${esta ? ' abierta' : ''}`}>
            <h3>
              <button
                type="button"
                aria-expanded={esta}
                aria-controls={`${ancla}-respuesta`}
                onClick={() => alternar(ancla)}
              >
                <span>{p.pregunta}</span>
                <ChevronDown aria-hidden="true" />
              </button>
            </h3>
            <div id={`${ancla}-respuesta`} className="respuesta" hidden={!esta}>
              {p.bloques.map((b, j) =>
                b.tipo === 'lista' && ancla === 'dos-venidas' ? (
                  <DosVenidas key={j} items={b.items} />
                ) : (
                  <UnBloque key={j} b={b} />
                ),
              )}
              <button type="button" className="copiar-enlace" onClick={() => void copiar(ancla)}>
                {copiada === ancla ? <Check aria-hidden="true" /> : <IconoEnlace aria-hidden="true" />}
                <span aria-live="polite">{copiada === ancla ? 'Enlace copiado' : 'Copiar enlace a esta pregunta'}</span>
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function UnBloque({ b }: { b: Bloque }) {
  switch (b.tipo) {
    case 'parrafo':
      return <Lectura texto={b.texto} />
    case 'subtitulo':
      return <h3 className="subtitulo">{b.texto}</h3>
    case 'lista':
      return <Lista items={b.items} />
    case 'tarjeta':
      return (
        <div className="tarjeta">
          {b.bloques.map((x, i) => (
            <UnBloque key={i} b={x} />
          ))}
        </div>
      )
    case 'versiculo':
      return <Cita texto={b.texto} cita={b.cita} />
    case 'hitos':
      return <Hitos {...b} />
    case 'terminos':
      return <Terminos {...b} />
    case 'escudos':
      return <Escudos {...b} />
    case 'posturas':
      return <Posturas {...b} />
    case 'figura':
      return (
        <figure className="lamina">
          <img
            src={`/page/Tiempo del Fin/images/${b.src.split('/').pop()}`}
            alt={b.alt}
            width={1024}
            height={1536}
            loading="lazy"
          />
          <figcaption>
            <Lectura texto={b.pie} como="span" />
          </figcaption>
        </figure>
      )
    case 'tabla':
      return <Tabla {...b} />
    case 'nota':
      return (
        <div className="nota" role="note">
          <p className="nota-titulo">{b.titulo}</p>
          <p>{b.texto}</p>
        </div>
      )
    case 'preguntas':
      return <Preguntas {...b} />
  }
}

export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="rc">
        <section className="portada">
          <div className="cielo" aria-hidden="true">
            <span className="banco banco-izq" />
            <span className="banco banco-der" />
            <span className="luz" />
          </div>
          <div className="portada-texto">
            <a className="volver" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
            </a>
            <p className="etiqueta">{PORTADA.etiqueta}</p>
            <h1>{PORTADA.titulo}</h1>
            <p className="portada-lema">{PORTADA.texto}</p>
          </div>
          <div className="indice" role="navigation" aria-label="Secciones de la página">
            <ol>
              {SECCIONES.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.indice}</a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {SECCIONES.map((s, i) => (
          <section key={s.id} id={s.id} className={`capa capa-${i + 1}`} aria-labelledby={`${s.id}-titulo`}>
            <Nubes />
            <div className="capa-cuerpo">
              <h2 id={`${s.id}-titulo`}>{s.titulo}</h2>
              {s.bloques.map((b, j) => (
                <UnBloque key={j} b={b} />
              ))}
            </div>
          </section>
        ))}

        <section className="cierre" aria-labelledby="cierre-titulo">
          <Nubes />
          <div className="capa-cuerpo">
            <h2 id="cierre-titulo">{CIERRE.titulo}</h2>
            <p>{CIERRE.texto}</p>
            <a className="boton" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={18} /> {CIERRE.enlace.texto}
            </a>
            <p className="derechos">{DERECHOS_RVR1960}</p>
          </div>
        </section>
      </main>
      <PieContenido />
    </>
  )
}
