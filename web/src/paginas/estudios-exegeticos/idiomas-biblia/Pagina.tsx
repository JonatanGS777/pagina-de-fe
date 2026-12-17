import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { BookOpenText, Columns3, ExternalLink, Play, SearchCode } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import {
  ARAMEO,
  GRIEGO,
  HEBREO,
  IDIOMAS,
  LENGUAS,
  PORTADA,
  POR_QUE,
  RECURSOS,
  TRES,
  VERSICULOS,
  VIDEOS,
  type Lengua,
} from './contenido'
import { direccion, lenguaDeAncla, urlVideo } from './poliglota'

const ICONO_RECURSO = [BookOpenText, Columns3, SearchCode]
// «Dios» tal como aparece en cada versículo de muestra (Génesis 1:1, Juan 1:1, Daniel 2:20),
// para la portada de cada curso en video (hebreo, griego, arameo).
const LETRA_VIDEO = ['אֱלֹהִים', 'θεός', 'אֱלָהָא']
const LENGUA_VIDEO: Lengua[] = ['hebreo', 'griego', 'arameo']

function Versiculo({ v }: { v: { texto: string; ref: string } }) {
  return (
    <figure className="versiculo">
      <blockquote>{v.texto}</blockquote>
      <figcaption>{v.ref}</figcaption>
    </figure>
  )
}

function Rasgos({ lista }: { lista: { titulo: string; texto: string }[] }) {
  return (
    <dl className="rasgos">
      {lista.map((r) => (
        <div key={r.titulo}>
          <dt>{r.titulo}</dt>
          <dd>{r.texto}</dd>
        </div>
      ))}
    </dl>
  )
}

function Video({ v, i }: { v: (typeof VIDEOS.items)[number]; i: number }) {
  const [activo, setActivo] = useState(false)
  return (
    <li className={`video video-${LENGUA_VIDEO[i]}`}>
      <div className="video-marco">
        {activo ? (
          <iframe
            src={urlVideo(v.lista)}
            title={v.titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-portada" onClick={() => setActivo(true)}>
            <span className="video-letra" aria-hidden>
              {LETRA_VIDEO[i]}
            </span>
            <span className="video-play">
              <Play aria-hidden />
              Reproducir aquí
            </span>
            <span className="solo-lector">: {v.titulo}</span>
          </button>
        )}
      </div>
      <h3>{v.titulo}</h3>
      <p>{v.texto}</p>
      <a href={v.url} target="_blank" rel="noopener noreferrer">
        {v.boton}
        <ExternalLink aria-hidden />
        <span className="solo-lector"> en YouTube (se abre en otra pestaña)</span>
      </a>
    </li>
  )
}

/** Los idiomas de la Biblia como la página de una políglota: las tres lenguas en columnas paralelas. */
export function Pagina() {
  const [lengua, setLengua] = useState<Lengua>(() => lenguaDeAncla(location.hash) ?? 'hebreo')
  const botones = useRef<(HTMLButtonElement | null)[]>([])
  const estudio = useRef<HTMLElement>(null)
  const base = useId()

  // Las direcciones viejas (#hebreo, #arameo, #griego) abren su pestaña y bajan hasta ella.
  useEffect(() => {
    const ir = () => {
      const l = lenguaDeAncla(location.hash)
      if (!l) return
      setLengua(l)
      requestAnimationFrame(() => estudio.current?.scrollIntoView())
    }
    ir()
    addEventListener('hashchange', ir)
    return () => removeEventListener('hashchange', ir)
  }, [])

  const elegir = (l: Lengua) => {
    setLengua(l)
    history.replaceState(null, '', `#${l}`)
  }
  const teclas = (e: KeyboardEvent) => {
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    const n = (LENGUAS.indexOf(lengua) + paso + 3) % 3
    elegir(LENGUAS[n])
    botones.current[n]?.focus()
  }
  const i = LENGUAS.indexOf(lengua)
  const idioma = IDIOMAS[i]

  return (
    <>
      <EncabezadoSitio actual="/page/Estudios Exegéticos/idiomas-biblia.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <h1 id="titulo-portada">{PORTADA.titulo}</h1>
          <p>{PORTADA.texto}</p>
          <a href="#idiomas" className="boton">
            {PORTADA.boton}
          </a>
        </div>
      </section>

      <main>
        <section className="porque" aria-labelledby="titulo-porque">
          <h2 id="titulo-porque">{POR_QUE.titulo}</h2>
          <p className="entradilla">{POR_QUE.texto}</p>
          <p className="capitular">{POR_QUE.parrafos[0]}</p>
          <p>{POR_QUE.parrafos[1]}</p>
          <ul>
            {POR_QUE.lista.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <Versiculo v={VERSICULOS[0]} />
        </section>

        <section id="idiomas" className="poliglota" aria-labelledby="titulo-tres">
          <div className="poliglota-encabezado">
            <h2 id="titulo-tres">{TRES.titulo}</h2>
            <p>{TRES.texto}</p>
          </div>
          <div className="columnas">
            {IDIOMAS.map((d, j) => {
              const l = LENGUAS[j]
              return (
                <article key={l} className={`columna columna-${l}`} aria-labelledby={`col-${l}`}>
                  <img src={d.imagen} alt={d.alt} width={750} height={500} loading="lazy" />
                  <h3 id={`col-${l}`}>{d.titulo}</h3>
                  <p className="columna-cita">{d.muestra.cita}</p>
                  <p
                    className={`escritura escritura-${l}`}
                    dir={direccion(l)}
                    lang={l === 'griego' ? 'grc' : l === 'hebreo' ? 'hbo' : 'arc'}
                  >
                    {d.muestra.texto}
                  </p>
                  <p className="traduccion">{d.muestra.traduccion}</p>
                  <p className="referencia">{d.muestra.referencia}</p>
                  {d.textos.map((t) => (
                    <p key={t.slice(0, 20)} className="columna-texto">
                      {t}
                    </p>
                  ))}
                  <a
                    href={`#${l}`}
                    className="columna-ir"
                    onClick={(e) => {
                      e.preventDefault()
                      elegir(l)
                      estudio.current?.scrollIntoView()
                    }}
                  >
                    {d.boton}
                  </a>
                </article>
              )
            })}
          </div>
        </section>

        <section ref={estudio} className={`estudio estudio-${lengua}`} aria-label="Cada idioma">
          <div role="tablist" aria-label="Idioma" className="pestanas" onKeyDown={teclas}>
            {LENGUAS.map((l, j) => (
              <button
                key={l}
                ref={(b) => {
                  botones.current[j] = b
                }}
                role="tab"
                id={`${base}-p${j}`}
                aria-selected={l === lengua}
                aria-controls={`${base}-c`}
                tabIndex={l === lengua ? 0 : -1}
                className={`pestana-${l}`}
                onClick={() => elegir(l)}
              >
                {IDIOMAS[j].titulo}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`${base}-c`} aria-labelledby={`${base}-p${i}`} className="panel">
            <h2>{idioma.seccion.titulo}</h2>
            <p className="entradilla">{idioma.seccion.texto}</p>
            {lengua === 'hebreo' && (
              <>
                <p>{HEBREO.intro}</p>
                <Rasgos lista={HEBREO.rasgos} />
              </>
            )}
            {lengua === 'arameo' && (
              <>
                <p>{ARAMEO.parrafos[0]}</p>
                <ul className="pasajes">
                  {ARAMEO.lista.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p>{ARAMEO.parrafos[1]}</p>
                <ul className="frases">
                  {ARAMEO.frases.map((f) => (
                    <li key={f.frase}>
                      <p className="frase">{f.frase}</p>
                      <p>{f.sentido}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {lengua === 'griego' && (
              <>
                <p>{GRIEGO.intro}</p>
                <Rasgos lista={GRIEGO.rasgos} />
              </>
            )}
          </div>
        </section>

        <Versiculo v={VERSICULOS[1]} />

        <section className="recursos" aria-labelledby="titulo-recursos">
          <h2 id="titulo-recursos">{RECURSOS.titulo}</h2>
          <p className="entradilla">{RECURSOS.texto}</p>
          <ul className="recursos-lista">
            {RECURSOS.items.map((r, j) => {
              const Icono = ICONO_RECURSO[j]
              return (
                <li key={r.titulo}>
                  <Icono aria-hidden />
                  <h3>{r.titulo}</h3>
                  <p>{r.texto}</p>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.boton}
                    <ExternalLink aria-hidden />
                    <span className="solo-lector"> (se abre en otra pestaña)</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <h2 className="videos-titulo">{VIDEOS.titulo}</h2>
          <ul className="videos">
            {VIDEOS.items.map((v, j) => (
              <Video key={v.lista} v={v} i={j} />
            ))}
          </ul>
        </section>
      </main>

      <PieContenido />
    </>
  )
}
