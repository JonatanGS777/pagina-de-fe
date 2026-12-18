import { Fragment, useEffect, useState } from 'react'
import {
  Bird,
  BookOpen,
  BookX,
  Check,
  ChevronDown,
  CirclePlay,
  CloudLightning,
  Cpu,
  FileText,
  Flag,
  Globe,
  Link as IconoEnlace,
  Moon,
  Sunrise,
  Sunset,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { CIERRE, CITA, FUNDAMENTOS, LLAMADO, PORTADA, PREGUNTAS, RECURSOS, SENALES } from './contenido'
import {
  ANCLAS_PREGUNTAS,
  DERECHOS_RVR1960,
  MAPA,
  MARCOS,
  RECURSOS_QUITADOS,
  VERSICULOS,
  VIGILIAS,
  partirCitas,
  tipoDeRecurso,
  type IdVigilia,
} from './datos'

const ACTUAL = '/page/Tiempo del Fin/introduccion.html'

const ICONO_VIGILIA: Record<IdVigilia, LucideIcon> = {
  anochecer: Sunset,
  medianoche: Moon,
  gallo: Bird,
  manana: Sunrise,
}

const ICONO_SENAL: Record<string, LucideIcon> = {
  Israel: Flag,
  Globalización: Globe,
  Apostasía: BookX,
  Catástrofes: CloudLightning,
  Tecnología: Cpu,
}

const RECURSOS_VIVOS = RECURSOS.lista.filter((r) => !RECURSOS_QUITADOS.includes(r.href))

/** Marca la vigilia que ocupa el centro de la pantalla. */
function useVigiliaActual() {
  const [actual, setActual] = useState<IdVigilia | null>(null)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id as IdVigilia)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const v of VIGILIAS) {
      const el = document.getElementById(v.id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return actual
}

/** Las cuatro palabras de Marcos 13:35 se vuelven enlaces a su parte de la página. */
function VersoDeLasVigilias() {
  const trozos: (string | IdVigilia)[] = []
  let resto: string = MARCOS.texto
  for (const v of VIGILIAS) {
    const i = resto.indexOf(v.nombre)
    trozos.push(resto.slice(0, i), v.id)
    resto = resto.slice(i + v.nombre.length)
  }
  trozos.push(resto)
  return (
    <figure className="verso-vigilias">
      <blockquote>
        {trozos.map((t, i) => {
          const v = VIGILIAS.find((x) => x.id === t)
          return v ? (
            <a key={i} href={`#${v.id}`}>
              {v.nombre}
            </a>
          ) : (
            <Fragment key={i}>{t}</Fragment>
          )
        })}
      </blockquote>
      <figcaption>{MARCOS.cita}</figcaption>
    </figure>
  )
}

function Reloj({ actual }: { actual: IdVigilia | null }) {
  return (
    <div className="reloj" role="group" aria-label="Las cuatro vigilias de la página">
      {VIGILIAS.map((v) => {
        const Icono = ICONO_VIGILIA[v.id]
        return (
          <a key={v.id} href={`#${v.id}`} aria-current={actual === v.id ? 'true' : undefined}>
            <Icono aria-hidden="true" />
            <span>{v.nombre}</span>
          </a>
        )
      })}
    </div>
  )
}

function MarcaVigilia({ id }: { id: IdVigilia }) {
  const Icono = ICONO_VIGILIA[id]
  const v = VIGILIAS.find((x) => x.id === id)!
  return (
    <p className="marca-vigilia">
      <Icono aria-hidden="true" />
      <span>{v.nombre}</span>
    </p>
  )
}

function Titulo({ etiqueta, titulo, texto }: { etiqueta: string; titulo: string; texto: string }) {
  return (
    <div className="titulo-seccion">
      <p className="etiqueta">{etiqueta}</p>
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </div>
  )
}

/** Respuesta con las citas que se pueden tocar para leer el versículo completo. */
function Respuesta({ texto, id }: { texto: string; id: string }) {
  const [abiertas, setAbiertas] = useState<string[]>([])
  const trozos = partirCitas(texto)
  const alternar = (c: string) => setAbiertas((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]))
  return (
    <>
      <p>
        {trozos.map((t, i) =>
          t.tipo === 'texto' ? (
            <Fragment key={i}>{t.valor}</Fragment>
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
      </p>
      {trozos.map((t, i) => {
        if (t.tipo !== 'cita' || !abiertas.includes(t.valor)) return null
        const v = VERSICULOS[t.valor]
        return (
          <blockquote key={i} id={`${id}-${i}`} className="versiculo">
            <p>
              {v.versos.map((x) => (
                <Fragment key={x.n}>
                  <sup>{x.n}</sup> {x.texto}{' '}
                </Fragment>
              ))}
            </p>
            <p className="versiculo-cita">{v.cita}, Reina-Valera 1960</p>
          </blockquote>
        )
      })}
    </>
  )
}

function anclaDeHash(): string | null {
  const h = decodeURIComponent(location.hash.slice(1))
  return (ANCLAS_PREGUNTAS as readonly string[]).includes(h) ? h : null
}

function Preguntas() {
  const [abierta, setAbierta] = useState<string | null>(() => anclaDeHash())
  const [copiada, setCopiada] = useState<string | null>(null)

  useEffect(() => {
    const inicial = anclaDeHash()
    if (inicial) document.getElementById(inicial)?.scrollIntoView({ block: 'start' })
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
    const url = `${location.origin}${location.pathname}#${ancla}`
    try {
      await navigator.clipboard.writeText(url)
      setCopiada(ancla)
      setTimeout(() => setCopiada((c) => (c === ancla ? null : c)), 2200)
    } catch {
      history.replaceState(null, '', `#${ancla}`)
    }
  }

  return (
    <div className="preguntas">
      {PREGUNTAS.lista.map((p, i) => {
        const ancla = ANCLAS_PREGUNTAS[i]
        const abiertaEsta = abierta === ancla
        return (
          <div key={ancla} id={ancla} className={`pregunta${abiertaEsta ? ' abierta' : ''}`}>
            <h3>
              <button
                type="button"
                aria-expanded={abiertaEsta}
                aria-controls={`${ancla}-respuesta`}
                onClick={() => alternar(ancla)}
              >
                <span>{p.pregunta}</span>
                <ChevronDown aria-hidden="true" />
              </button>
            </h3>
            <div id={`${ancla}-respuesta`} className="respuesta" hidden={!abiertaEsta}>
              <Respuesta texto={p.respuesta} id={ancla} />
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

export function Pagina() {
  const actual = useVigiliaActual()

  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <Reloj actual={actual} />
      <main>
        <section className="portada">
          <div className="contenedor portada-texto">
            <p className="etiqueta">
              <Sunset aria-hidden="true" /> {PORTADA.etiqueta}
            </p>
            <h1>{PORTADA.titulo}</h1>
            <p className="portada-lema">{PORTADA.texto}</p>
            <div className="botones">
              <a className="boton boton-lleno" href="#fundamentos">
                <BookOpen aria-hidden="true" /> {PORTADA.botones[0]}
              </a>
              <a className="boton boton-borde" href="#senales">
                <Moon aria-hidden="true" /> {PORTADA.botones[1]}
              </a>
            </div>
            <VersoDeLasVigilias />
          </div>
          <div className="horizonte" aria-hidden="true" />
        </section>

        <section id="anochecer" className="vigilia vigilia-anochecer">
          <div className="contenedor" id="fundamentos">
            <MarcaVigilia id="anochecer" />
            <Titulo {...FUNDAMENTOS} />
            <div className="fundamentos">
              {FUNDAMENTOS.tarjetas.map((t) => (
                <article key={t.href} className="fundamento">
                  <h3>{t.titulo}</h3>
                  <p>{t.texto}</p>
                  <a href={t.href}>
                    {t.enlace}
                    <span className="oculto">: {t.titulo}</span>
                  </a>
                </article>
              ))}
            </div>
            <figure className="cita-grande">
              <blockquote>{CITA.texto}</blockquote>
              <figcaption>{CITA.cita}</figcaption>
            </figure>
          </div>
        </section>

        <section id="medianoche" className="vigilia vigilia-medianoche">
          <div className="estrellas" aria-hidden="true" />
          <div className="contenedor" id="senales">
            <MarcaVigilia id="medianoche" />
            <Titulo {...SENALES} />
            <ol className="muralla">
              {SENALES.lista.map((s) => {
                const Icono = ICONO_SENAL[s.etiqueta] ?? Flag
                return (
                  <li key={s.etiqueta} className="almena">
                    <span className="fuego" aria-hidden="true">
                      <Icono />
                    </span>
                    <p className="almena-etiqueta">{s.etiqueta}</p>
                    <h3>{s.titulo}</h3>
                    <p>{s.texto}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        <section id="gallo" className="vigilia vigilia-gallo">
          <div className="contenedor">
            <MarcaVigilia id="gallo" />
            <div className="llamado">
              <h2>{LLAMADO.titulo}</h2>
              <p>{LLAMADO.texto}</p>
              <div className="botones">
                {LLAMADO.botones.map((b, i) => (
                  <a key={b.href} className={`boton ${i === 0 ? 'boton-lleno' : 'boton-borde'}`} href={b.href}>
                    {b.texto}
                  </a>
                ))}
              </div>
            </div>

            <div id="mapa" className="mapa">
              <h2>Las páginas de Tiempo del Fin</h2>
              <div className="mapa-grupos">
                {MAPA.map((g) => (
                  <div key={g.grupo} className="mapa-grupo">
                    <h3>{g.grupo}</h3>
                    <ul>
                      {g.paginas.map((p) => (
                        <li key={p.href}>
                          <a href={p.href}>{p.titulo}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div id="recursos">
              <Titulo {...RECURSOS} />
              <ul className="recursos">
                {RECURSOS_VIVOS.map((r) => {
                  const tipo = tipoDeRecurso(r.href)
                  const Icono = tipo === 'Video' ? CirclePlay : FileText
                  return (
                    <li key={r.href} className="recurso">
                      <span className={`recurso-tipo tipo-${tipo.toLowerCase()}`}>
                        <Icono aria-hidden="true" /> {tipo}
                      </span>
                      <h3>{r.titulo}</h3>
                      <a href={r.href} target="_blank" rel="noopener noreferrer">
                        {r.enlace}
                        <span className="oculto">
                          : {r.titulo} ({tipo}, se abre en otra pestaña)
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        <section id="manana" className="vigilia vigilia-manana">
          <div className="contenedor" id="faq">
            <MarcaVigilia id="manana" />
            <Titulo {...PREGUNTAS} />
            <Preguntas />
            <p className="derechos-biblia">{DERECHOS_RVR1960}</p>
          </div>
        </section>

        <section className="cierre">
          <div className="contenedor">
            <p className="etiqueta">{CIERRE.etiqueta}</p>
            <h2>{CIERRE.titulo}</h2>
            <p>{CIERRE.texto}</p>
            <ul className="cierre-enlaces">
              {CIERRE.enlaces.map((e) => {
                const externo = e.href.startsWith('http')
                return (
                  <li key={e.href}>
                    <a href={e.href} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {e.texto}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      </main>
      <PieContenido />
    </>
  )
}
