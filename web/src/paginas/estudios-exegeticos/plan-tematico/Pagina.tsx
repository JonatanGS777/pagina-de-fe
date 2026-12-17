import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Church,
  Cross,
  HandHeart,
  Heart,
  Mountain,
  Printer,
  RotateCcw,
  Send,
  Sprout,
  Sun,
  Trash2,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { CIERRE, INTRO, PORTADA, TEMAS } from './contenido'
import {
  TOTAL,
  avanceDe,
  guardarLeidas,
  guardarRespuestas,
  leerLeidas,
  leerRespuestas,
  siguienteDe,
  type Almacen,
  type Respuestas,
  type Tema,
} from './progreso'

const LECTURA_ANUAL = '/page/Estudios Exegéticos/lectura-anual.html'
const ICONOS: Record<string, LucideIcon> = {
  dios: Sun,
  salvation: Cross,
  prayer: HandHeart,
  relationships: Heart,
  trials: Mountain,
  church: Church,
  mission: Send,
  growth: Sprout,
}

function almacen(): Almacen | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

const plural = (n: number, uno: string, varios: string) => (n === 1 ? `1 ${uno}` : `${n} ${varios}`)

function useGabinete() {
  const [leidas, setLeidas] = useState<Set<string>>(() => {
    const a = almacen()
    return a ? leerLeidas(a) : new Set()
  })
  const [respuestas, setRespuestas] = useState<Respuestas>(() => {
    const a = almacen()
    return a ? leerRespuestas(a) : {}
  })
  const marcar = (ref: string) =>
    setLeidas((antes) => {
      const l = new Set(antes)
      if (l.has(ref)) l.delete(ref)
      else l.add(ref)
      const a = almacen()
      if (a) guardarLeidas(a, l)
      return l
    })
  const responder = (tema: Tema, i: number, texto: string) =>
    setRespuestas((antes) => {
      const lista = [...(antes[tema.id] ?? tema.preguntas.map(() => ''))]
      lista[i] = texto
      const r = { ...antes, [tema.id]: lista }
      const a = almacen()
      if (a) guardarRespuestas(a, r)
      return r
    })
  const reiniciar = () => {
    setLeidas(new Set())
    const a = almacen()
    if (a) guardarLeidas(a, new Set())
  }
  const borrarRespuestas = () => {
    setRespuestas({})
    const a = almacen()
    if (a) guardarRespuestas(a, {})
  }
  return { leidas, respuestas, marcar, responder, reiniciar, borrarRespuestas }
}
type Gabinete = ReturnType<typeof useGabinete>

/** El mueble: 8 cajones, uno por tema; el abierto sobresale. */
function Mueble({ abierto, leidas, abrir }: { abierto: string; leidas: Set<string>; abrir: (id: string) => void }) {
  return (
    <div className="mueble" role="group" aria-label="Temas del gabinete">
      <ul>
        {TEMAS.map((t) => {
          const { hechas, total } = avanceDe(t, leidas)
          const Icono = ICONOS[t.id]
          return (
            <li key={t.id}>
              <button
                type="button"
                className="cajon"
                aria-current={t.id === abierto || undefined}
                aria-controls="cajon"
                onClick={() => abrir(t.id)}
                style={{ '--tema': `var(--t-${t.id})` } as React.CSSProperties}
              >
                <span className="cajon-placa">
                  <Icono aria-hidden />
                  {t.corto}
                </span>
                <span className="cajon-cuenta">
                  {hechas} de {total}
                </span>
                <span className="cajon-tirador" aria-hidden />
                <span className="cajon-llenado" aria-hidden style={{ width: `${(hechas / total) * 100}%` }} />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Respuesta({ valor, cambiar, etiqueta }: { valor: string; cambiar: (v: string) => void; etiqueta: string }) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    const t = ref.current
    if (!t) return
    t.style.height = 'auto'
    t.style.height = `${Math.max(t.scrollHeight, 64)}px`
  }, [valor])
  return (
    <textarea
      ref={ref}
      className="renglones"
      aria-label={etiqueta}
      placeholder="Escribe aquí tu respuesta"
      value={valor}
      onChange={(e) => cambiar(e.target.value)}
      rows={2}
    />
  )
}

/** El cajón abierto: sus compartimentos con las fichas de lectura, los versículos y las preguntas. */
function Cajon({ tema, g, mover }: { tema: Tema; g: Gabinete; mover: (paso: number) => void }) {
  const { hechas, total } = avanceDe(tema, g.leidas)
  const siguiente = siguienteDe(tema, g.leidas)
  const i = TEMAS.findIndex((t) => t.id === tema.id)
  const Icono = ICONOS[tema.id]
  const respuestas = g.respuestas[tema.id] ?? tema.preguntas.map(() => '')
  return (
    <section
      id="cajon"
      className="cajon-abierto"
      aria-labelledby="cajon-titulo"
      style={{ '--tema': `var(--t-${tema.id})` } as React.CSSProperties}
    >
      <div className="cajon-frente">
        <Icono aria-hidden className="cajon-frente-icono" />
        <div>
          <h2 id="cajon-titulo">{tema.titulo}</h2>
          <p>{tema.descripcion}</p>
        </div>
        <p className="cajon-frente-avance">
          <strong>
            {hechas} de {total}
          </strong>{' '}
          {total === 1 ? 'lectura leída' : 'lecturas leídas'}
          {siguiente ? <a href={`#l-${siguiente.dia}`}>Sigue: Día {siguiente.dia}</a> : <span>Tema completo</span>}
        </p>
      </div>

      <div className="fieltro">
        <div className="compartimentos">
          {tema.grupos.map((gr) => (
            <div key={gr.titulo} className="compartimento">
              <h3>{gr.titulo}</h3>
              <ul>
                {gr.lecturas.map((l) => {
                  const leida = g.leidas.has(l.ref)
                  return (
                    <li key={l.ref} id={`l-${l.dia}`} className="ficha" data-leida={leida || undefined}>
                      <span className="ficha-dia">Día {l.dia}</span>
                      <span className="ficha-ref">{l.ref}</span>
                      <span className="ficha-nota">{l.nota}</span>
                      <button
                        type="button"
                        className="ficha-marca"
                        aria-pressed={leida}
                        aria-label={`${leida ? 'Desmarcar' : 'Marcar como leída'}: ${l.ref}`}
                        onClick={() => g.marcar(l.ref)}
                      >
                        <Check aria-hidden />
                        {leida ? 'Leída' : 'Marcar leída'}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {tema.versiculos && (
          <div className="versiculos">
            <h3>{tema.versiculos.titulo}</h3>
            <div className="versiculos-lista">
              {tema.versiculos.lista.map((v) => (
                <blockquote key={v.cita}>
                  <p>{v.texto}</p>
                  <cite>{v.cita}</cite>
                </blockquote>
              ))}
            </div>
          </div>
        )}

        {tema.preguntas.length > 0 && (
          <div className="preguntas">
            <h3>Preguntas para reflexionar</h3>
            <p className="preguntas-nota">Lo que escribas se guarda solo en este navegador.</p>
            <ol>
              {tema.preguntas.map((p, n) => (
                <li key={p}>
                  <p>{p}</p>
                  <Respuesta
                    valor={respuestas[n]}
                    cambiar={(v) => g.responder(tema, n, v)}
                    etiqueta={`Respuesta: ${p}`}
                  />
                </li>
              ))}
            </ol>
          </div>
        )}

        {tema.recursos.length > 0 && (
          <div className="recursos">
            {tema.recursos.map((r) => (
              <div key={r.titulo} className="recurso">
                <BookOpen aria-hidden />
                <div>
                  <h4>{r.titulo}</h4>
                  <p>{r.texto}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="cajon-pasos">
        {i > 0 && (
          <button type="button" className="boton boton-borde" onClick={() => mover(-1)}>
            <ChevronLeft aria-hidden /> {TEMAS[i - 1].corto}
          </button>
        )}
        {i < TEMAS.length - 1 && (
          <button type="button" className="boton boton-borde cajon-pasos-sig" onClick={() => mover(1)}>
            {TEMAS[i + 1].corto} <ChevronRight aria-hidden />
          </button>
        )}
      </div>
    </section>
  )
}

function Herramientas({ g }: { g: Gabinete }) {
  const [confirmar, setConfirmar] = useState<'leidas' | 'respuestas' | null>(null)
  const escritas = Object.values(g.respuestas).filter((r) => r.some((x) => x.trim())).length
  return (
    <section className="seccion herramientas" aria-labelledby="herr-titulo">
      <h2 id="herr-titulo" className="oculto">
        Herramientas
      </h2>
      <p>
        Llevas <strong>{g.leidas.size}</strong> de {TOTAL} lecturas.
      </p>
      <div className="herramientas-botones">
        <button type="button" className="boton boton-borde" onClick={() => window.print()}>
          <Printer aria-hidden /> Imprimir el plan
        </button>
        {g.leidas.size > 0 && (
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar('leidas')}>
            <RotateCcw aria-hidden /> Desmarcar lecturas
          </button>
        )}
        {escritas > 0 && (
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar('respuestas')}>
            <Trash2 aria-hidden /> Borrar mis respuestas
          </button>
        )}
      </div>
      {confirmar && (
        <div className="confirmar" role="alert">
          <p>
            {confirmar === 'leidas'
              ? `¿Desmarcar ${plural(g.leidas.size, 'lectura leída', 'lecturas leídas')}? Tus respuestas se quedan.`
              : `¿Borrar lo que escribiste en ${plural(escritas, 'tema', 'temas')}? No se puede deshacer.`}
          </p>
          <button
            type="button"
            className="boton boton-peligro"
            onClick={() => {
              if (confirmar === 'leidas') g.reiniciar()
              else g.borrarRespuestas()
              setConfirmar(null)
            }}
          >
            {confirmar === 'leidas' ? 'Sí, desmarcar' : 'Sí, borrar'}
          </button>
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar(null)}>
            Cancelar
          </button>
        </div>
      )}
    </section>
  )
}

/** Solo al imprimir: los 8 temas con sus lecturas, versículos, preguntas y lo que hayas respondido. */
function Impresion({ g }: { g: Gabinete }) {
  return (
    <div className="impresion" aria-hidden>
      <h1>{PORTADA.titulo}</h1>
      {TEMAS.map((t) => (
        <section key={t.id} className="i-tema">
          <h2>{t.titulo}</h2>
          <p className="i-desc">{t.descripcion}</p>
          {t.grupos.map((gr) => (
            <div key={gr.titulo} className="i-grupo">
              <h3>{gr.titulo}</h3>
              <ul>
                {gr.lecturas.map((l) => (
                  <li key={l.ref}>
                    <span className="i-casilla">{g.leidas.has(l.ref) ? '✓' : ''}</span>
                    <strong>Día {l.dia}.</strong> {l.ref}: {l.nota}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {t.versiculos && (
            <div className="i-grupo">
              <h3>{t.versiculos.titulo}</h3>
              {t.versiculos.lista.map((v) => (
                <p key={v.cita} className="i-versiculo">
                  {v.texto} <strong>{v.cita}</strong>
                </p>
              ))}
            </div>
          )}
          {t.preguntas.length > 0 && (
            <div className="i-grupo">
              <h3>Preguntas para reflexionar</h3>
              <ol>
                {t.preguntas.map((p, n) => (
                  <li key={p}>
                    {p}
                    {g.respuestas[t.id]?.[n]?.trim() && <p className="i-respuesta">{g.respuestas[t.id][n]}</p>}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      ))}
    </div>
  )
}

function temaDelEnlace(): string {
  const h = typeof window === 'undefined' ? '' : window.location.hash.slice(1)
  return TEMAS.some((t) => t.id === h) ? h : TEMAS[0].id
}

export function Pagina() {
  const g = useGabinete()
  const [abierto, setAbierto] = useState(temaDelEnlace)
  const tema = TEMAS.find((t) => t.id === abierto) ?? TEMAS[0]

  const abrir = (id: string, ir = true) => {
    setAbierto(id)
    history.replaceState(null, '', `#${id}`)
    if (ir) document.getElementById('cajon')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const mover = (paso: number) => abrir(TEMAS[TEMAS.findIndex((t) => t.id === abierto) + paso].id)

  return (
    <>
      <EncabezadoSitio actual={LECTURA_ANUAL} />
      <main>
        <section className="portada">
          <div className="portada-texto">
            <p className="etiqueta">{PORTADA.etiqueta}</p>
            <h1>{PORTADA.titulo}</h1>
            <p>{PORTADA.texto}</p>
          </div>
          <Mueble abierto={abierto} leidas={g.leidas} abrir={abrir} />
        </section>

        <section className="seccion intro" aria-labelledby="intro-titulo">
          <h2 id="intro-titulo">{INTRO.titulo}</h2>
          {INTRO.parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul>
            {INTRO.rasgos.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <Cajon tema={tema} g={g} mover={mover} />

        <Herramientas g={g} />

        <section className="seccion cierre" aria-labelledby="cierre-titulo">
          <h2 id="cierre-titulo">{CIERRE.titulo}</h2>
          <p>{CIERRE.texto}</p>
          <div className="cierre-botones">
            <button type="button" className="boton boton-laton" onClick={() => abrir(TEMAS[0].id)}>
              {CIERRE.comenzar} <ArrowRight aria-hidden />
            </button>
            <a className="boton boton-borde" href={`${LECTURA_ANUAL}#planes`}>
              {CIERRE.otros}
            </a>
            <a className="boton boton-borde" href={LECTURA_ANUAL}>
              <ArrowLeft aria-hidden /> {CIERRE.volver}
            </a>
          </div>
        </section>
      </main>
      <Impresion g={g} />
      <PieContenido />
    </>
  )
}
