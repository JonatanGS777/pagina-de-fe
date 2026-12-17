import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BookMarked,
  Clock,
  Compass,
  Home,
  Languages,
  NotebookPen,
  Share2,
  Smartphone,
  Target,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { CIERRE, CITAS, CONSEJOS, INTRO, JORNADA, MINISTROS, PLANES, PORTADA, RECURSOS } from './contenido'
import { leerAvances, type Avance } from './avance'

const RAIZ = '/page/Estudios Exegéticos/'
const AQUI = RAIZ + 'lectura-anual.html'
const CONSEJO_ICONOS: LucideIcon[] = [Clock, Home, Compass, Target, NotebookPen, Share2]
const RECURSO_ICONOS: LucideIcon[] = [BookMarked, Smartphone, Languages]

/** Días de cada período del plan cronológico, para dibujar su friso a escala. */
const FRISO = [31, 57, 58, 36, 88, 1, 35, 29, 22, 8]

function useAvances() {
  const leer = () => {
    try {
      return leerAvances(window.localStorage)
    } catch {
      return {}
    }
  }
  const [avances, setAvances] = useState<Record<string, Avance | null>>(leer)
  useEffect(() => {
    const alCambiar = () => setAvances(leer())
    window.addEventListener('storage', alCambiar)
    window.addEventListener('pageshow', alCambiar)
    return () => {
      window.removeEventListener('storage', alCambiar)
      window.removeEventListener('pageshow', alCambiar)
    }
  }, [])
  return avances
}

/** La miniatura de cada plan: un trozo de su propio diseño, con el avance si lo hay. */
function Miniatura({ id, avance }: { id: string; avance: Avance | null }) {
  const hechos = avance?.hechos ?? 0
  if (id === 'plan-acelerado')
    return (
      <div className="mini mini-acelerado" aria-hidden>
        {Array.from({ length: 6 }, (_, f) => (
          <div key={f} className="mini-fila" style={{ '--etapa': `var(--etapa-${f + 1})` } as React.CSSProperties}>
            {Array.from({ length: 15 }, (_, c) => (
              <span key={c} data-lleno={f * 15 + c < hechos || undefined} />
            ))}
          </div>
        ))}
      </div>
    )
  if (id === 'plan-cronologico')
    return (
      <div className="mini mini-cronologico" aria-hidden>
        <div className="mini-friso">
          {FRISO.map((d, i) => (
            <span key={i} style={{ flexGrow: d, background: `var(--periodo-${i + 1})` }} />
          ))}
        </div>
        <div className="mini-friso-avance">
          <span style={{ width: `${(hechos / 112) * 100}%` }} />
        </div>
      </div>
    )
  if (id === 'plan-devocional')
    return (
      <div className="mini mini-devocional" aria-hidden>
        <div className="mini-hoja">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
    )
  return (
    <div className="mini mini-tematico" aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} className="mini-cajon" />
      ))}
      {hechos > 0 && (
        <div className="mini-friso-avance mini-tematico-avance">
          <span style={{ width: `${(hechos / 42) * 100}%` }} />
        </div>
      )}
    </div>
  )
}

function Camino({ plan, avance }: { plan: (typeof PLANES.planes)[number]; avance: Avance | null }) {
  const href = `${RAIZ}planes/${plan.id}.html`
  return (
    <article className={`camino camino-${plan.id}`} aria-labelledby={`t-${plan.id}`}>
      <Miniatura id={plan.id} avance={avance} />
      <div className="camino-cuerpo">
        <h3 id={`t-${plan.id}`}>{plan.titulo}</h3>
        <p className="camino-sub">{plan.subtitulo}</p>
        <ul>
          {plan.rasgos.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        {avance && (
          <p className="camino-avance">
            Llevas {avance.hechos} de {avance.total} {avance.unidad}
          </p>
        )}
        <a className="boton" href={href}>
          {avance ? 'Seguir' : PLANES.boton} <ArrowRight aria-hidden />
        </a>
      </div>
    </article>
  )
}

/** Cuatro sendas que salen de un mismo punto: una por plan, con su color. */
function Senderos() {
  return (
    <svg className="senderos" viewBox="0 0 600 360" aria-hidden preserveAspectRatio="xMidYMid meet">
      <path d="M40 330 C 200 320, 300 250, 580 40" style={{ stroke: 'var(--c-cronologico)' }} />
      <path d="M40 330 C 220 320, 340 230, 580 130" style={{ stroke: 'var(--c-tematico)' }} />
      <path d="M40 330 C 240 325, 360 260, 580 220" style={{ stroke: 'var(--c-devocional)' }} />
      <path d="M40 330 C 260 330, 380 310, 580 310" style={{ stroke: 'var(--c-acelerado)' }} />
      <circle cx="40" cy="330" r="9" />
    </svg>
  )
}

export function Pagina() {
  const avances = useAvances()
  return (
    <>
      <EncabezadoSitio actual={AQUI} />
      <main>
        <section className="portada">
          <div className="portada-texto">
            <p className="etiqueta">{PORTADA.etiqueta}</p>
            <h1>{PORTADA.titulo}</h1>
            <p className="portada-lead">{PORTADA.texto}</p>
            <a className="boton boton-claro" href="#planes">
              {PORTADA.boton}
            </a>
          </div>
          <Senderos />
        </section>

        <section id="planes" className="seccion caminos" aria-labelledby="planes-titulo">
          <div className="seccion-cabeza">
            <h2 id="planes-titulo">{PLANES.titulo}</h2>
            <p>{PLANES.subtitulo}</p>
          </div>
          <div className="caminos-lista">
            {PLANES.planes.map((p) => (
              <Camino key={p.id} plan={p} avance={avances[p.id] ?? null} />
            ))}
          </div>
        </section>

        <section className="seccion por-que" aria-labelledby="porque-titulo">
          <div>
            <h2 id="porque-titulo">{INTRO.titulo}</h2>
            <p>{INTRO.texto}</p>
            <ul>
              {INTRO.rasgos.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="jornada">
            <h2>{JORNADA.titulo}</h2>
            <p className="jornada-sub">{JORNADA.texto}</p>
            <p>{JORNADA.intro}</p>
            <ul>
              {JORNADA.rasgos.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p>{JORNADA.cierre}</p>
          </div>
          <blockquote className="versiculo">
            <p>{INTRO.versiculo}</p>
            <cite>{INTRO.cita}</cite>
          </blockquote>
        </section>

        <section className="seccion consejos" aria-labelledby="consejos-titulo">
          <div className="seccion-cabeza">
            <h2 id="consejos-titulo">{CONSEJOS.titulo}</h2>
            <p>{CONSEJOS.subtitulo}</p>
          </div>
          <div className="consejos-lista">
            {CONSEJOS.items.map((c, i) => {
              const Icono = CONSEJO_ICONOS[i]
              return (
                <div key={c.titulo} className="consejo">
                  <Icono aria-hidden />
                  <h3>{c.titulo}</h3>
                  <p>{c.texto}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="seccion ministros" aria-labelledby="ministros-titulo">
          <div className="seccion-cabeza">
            <h2 id="ministros-titulo">{MINISTROS.titulo}</h2>
            <p>{MINISTROS.subtitulo}</p>
          </div>
          <div className="citas">
            {CITAS.map((c) => (
              <figure key={c.autor} className="cita">
                <blockquote>«{c.texto}»</blockquote>
                <figcaption>
                  <img src={RAIZ + c.foto} alt={c.autor} width={64} height={64} loading="lazy" />
                  <span>
                    <strong>{c.autor}</strong>
                    <span className="cita-cargo">{c.cargo}</span>
                    <span className="cita-fuente">{c.fuente}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="seccion recursos" aria-labelledby="recursos-titulo">
          <div className="seccion-cabeza">
            <h2 id="recursos-titulo">{RECURSOS.titulo}</h2>
            <p>{RECURSOS.subtitulo}</p>
          </div>
          <div className="recursos-lista">
            {RECURSOS.items.map((r, i) => {
              const Icono = RECURSO_ICONOS[i]
              return (
                <a key={r.titulo} className="recurso" href={RAIZ + r.enlace}>
                  <Icono aria-hidden />
                  <span className="recurso-titulo">{r.titulo}</span>
                  <span className="recurso-texto">{r.texto}</span>
                  <span className="recurso-ir">
                    {RECURSOS.boton} <ArrowRight aria-hidden />
                  </span>
                </a>
              )
            })}
          </div>
        </section>

        <section className="seccion cierre">
          <blockquote>
            <p>{CIERRE.versiculo}</p>
            <cite>{CIERRE.cita}</cite>
          </blockquote>
        </section>
      </main>
      <PieContenido />
    </>
  )
}
