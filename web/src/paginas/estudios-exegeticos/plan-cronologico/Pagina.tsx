import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  BookOpenText,
  CalendarPlus,
  Check,
  Clock,
  Landmark,
  Link2,
  Printer,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { CIERRE, INTRO, NOTAS, PERIODOS, PLAN, PORTADA } from './contenido'
import {
  calendario,
  CLAVE_AVANCE,
  CLAVE_INICIO,
  diaDeHoy,
  diasLeidos,
  diasTexto,
  fechaLocal,
  guardarAvance,
  LECTURAS,
  lecturaDelDia,
  leerAvance,
  leerInicio,
  pendientes,
  siguienteSinLeer,
  TOTAL,
  TRAMOS,
  type Lectura,
} from './progreso'

const BENEFICIOS: LucideIcon[] = [Landmark, Link2, BookOpenText]
const LECTURA_ANUAL = '/page/Estudios Exegéticos/lectura-anual.html'

const color = (periodo: number) => ({ '--periodo': `var(--periodo-${periodo + 1})` }) as React.CSSProperties
const dias = (l: { inicio: number; fin: number }) => l.fin - l.inicio + 1

function almacen(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function fechaLarga(f: string): string {
  const [a, m, d] = f.split('-').map(Number)
  return new Date(a, m - 1, d).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })
}

function usePlan() {
  const [leidas, setLeidas] = useState<Set<string>>(() => {
    const a = almacen()
    return a ? leerAvance(a) : new Set()
  })
  const [inicio, setInicioEstado] = useState<string | null>(() => {
    const a = almacen()
    return a ? leerInicio(a) : null
  })

  // Si el lector marca lecturas en otra pestaña, esta se pone al día.
  useEffect(() => {
    const alCambiar = (e: StorageEvent) => {
      const a = almacen()
      if (!a) return
      if (e.key === CLAVE_AVANCE || e.key === null) setLeidas(leerAvance(a))
      if (e.key === CLAVE_INICIO || e.key === null) setInicioEstado(leerInicio(a))
    }
    window.addEventListener('storage', alCambiar)
    return () => window.removeEventListener('storage', alCambiar)
  }, [])

  const alternar = (ref: string) => {
    const nuevo = new Set(leidas)
    if (nuevo.has(ref)) nuevo.delete(ref)
    else nuevo.add(ref)
    setLeidas(nuevo)
    const a = almacen()
    if (a) guardarAvance(a, nuevo)
  }

  const setInicio = (f: string) => {
    setInicioEstado(f)
    almacen()?.setItem(CLAVE_INICIO, f)
  }

  const reiniciar = () => {
    setLeidas(new Set())
    almacen()?.removeItem(CLAVE_AVANCE)
  }

  return { leidas, alternar, inicio, setInicio, reiniciar }
}

type Plan = ReturnType<typeof usePlan>

/**
 * El friso: el año del plan de punta a punta. Cada período ocupa el ancho de los días que se le dedican,
 * se rellena con lo leído y una marca señala el día de hoy.
 */
function Friso({ plan, hoy, ir }: { plan: Plan; hoy: number | null; ir: (periodo: number) => void }) {
  const { total, porPeriodo } = diasLeidos(plan.leidas)
  const enPlan = hoy !== null && hoy >= 1 && hoy <= TOTAL
  return (
    <div className="friso">
      <div className="friso-cabeza">
        <p className="friso-total">
          <span className="cifra">{total}</span> de {TOTAL} días leídos
        </p>
        {enPlan && <p className="friso-hoy-texto">Hoy es el día {hoy}</p>}
      </div>
      <div className="friso-banda" aria-hidden>
        {PERIODOS.map((p, i) => (
          <span
            key={p.id}
            className="friso-tramo"
            style={{ ...color(i), flexGrow: dias(TRAMOS[i]) }}
            title={`${p.titulo}: ${diasTexto(TRAMOS[i])}`}
          >
            <span className="friso-lleno" style={{ width: `${(porPeriodo[i] / dias(TRAMOS[i])) * 100}%` }} />
          </span>
        ))}
        {enPlan && <span className="friso-marca" style={{ left: `${((hoy - 0.5) / TOTAL) * 100}%` }} />}
      </div>
      <div className="friso-regla" aria-hidden>
        {[1, 100, 200, 300, 365].map((d) => (
          <span key={d} style={{ left: `${((d - 0.5) / TOTAL) * 100}%` }}>
            {d}
          </span>
        ))}
      </div>
      <ol className="friso-periodos">
        {PERIODOS.map((p, i) => (
          <li key={p.id} style={color(i)}>
            <a
              href={`#${p.id}`}
              onClick={(e) => {
                e.preventDefault()
                ir(i)
              }}
            >
              <span className="friso-nombre">{p.corto}</span>
              <span className="friso-fechas">{p.fechas}</span>
              <span className="friso-dias">
                {porPeriodo[i]}/{dias(TRAMOS[i])} {dias(TRAMOS[i]) === 1 ? 'día' : 'días'}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Marcar({ plan, l, corto }: { plan: Plan; l: Lectura; corto?: boolean }) {
  const leida = plan.leidas.has(l.ref)
  return (
    <button
      type="button"
      className={leida ? 'marcar marcar-hecho' : 'marcar'}
      aria-pressed={leida}
      aria-label={corto ? `${l.ref}: ${leida ? 'leída' : 'marcar como leída'}` : undefined}
      onClick={() => plan.alternar(l.ref)}
    >
      <Check aria-hidden />
      {!corto && (leida ? 'Leída' : 'Marcar como leída')}
    </button>
  )
}

/** La ficha de la portada: abre en la lectura de hoy y muestra cualquier lectura que se elija. */
function Ficha({ plan, l, hoy, elegir }: { plan: Plan; l: Lectura; hoy: number | null; elegir: (n: number) => void }) {
  const [cambiando, setCambiando] = useState(false)
  const [fecha, setFecha] = useState(plan.inicio ?? fechaLocal(new Date()))
  const deHoy = hoy !== null ? lecturaDelDia(hoy) : null
  const esHoy = deHoy?.n === l.n

  const fijar = (f: string) => {
    plan.setInicio(f)
    setCambiando(false)
    const x = lecturaDelDia(diaDeHoy(f, new Date()))
    if (x) elegir(x.n)
  }

  let pie: React.ReactNode
  if (!plan.inicio || cambiando) {
    pie = (
      <>
        <p>Indica el día en que empezaste el plan y te diremos qué lectura te toca cada día.</p>
        <form
          className="ficha-fecha"
          onSubmit={(e) => {
            e.preventDefault()
            if (fecha) fijar(fecha)
          }}
        >
          <label htmlFor="inicio">Empecé el</label>
          <input id="inicio" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
          <button type="submit" className="boton">
            Guardar
          </button>
          <button type="button" className="boton boton-claro" onClick={() => fijar(fechaLocal(new Date()))}>
            Empiezo hoy
          </button>
        </form>
      </>
    )
  } else {
    const faltan = esHoy && hoy ? pendientes(plan.leidas, hoy) : []
    const sigue = siguienteSinLeer(plan.leidas)
    pie = (
      <>
        {hoy !== null && hoy < 1 && <p>Tu plan empieza el {fechaLarga(plan.inicio)}. Ese día te tocará el día 1.</p>}
        {hoy !== null && hoy > TOTAL && (
          <p>
            Ya pasó el año desde el {fechaLarga(plan.inicio)}.{' '}
            {sigue
              ? `Puedes seguir con ${sigue.ref}, la primera lectura que no has marcado.`
              : 'Marcaste todas las lecturas.'}
          </p>
        )}
        {faltan.length > 0 && (
          <p>
            {faltan.length === 1
              ? `Te falta marcar ${faltan[0].ref}.`
              : `Te faltan ${faltan.length} lecturas anteriores; la primera es ${faltan[0].ref}.`}{' '}
            No hace falta leer el doble: añade unos minutos a las próximas lecturas hasta ponerte al día.
          </p>
        )}
        <div className="ficha-enlaces">
          {deHoy && !esHoy && (
            <button type="button" className="enlace" onClick={() => elegir(deHoy.n)}>
              Ir a la lectura de hoy ({deHoy.ref})
            </button>
          )}
          <button type="button" className="enlace" onClick={() => setCambiando(true)}>
            Cambiar fecha de inicio
          </button>
        </div>
      </>
    )
  }

  const p = PERIODOS[l.periodo]
  return (
    <div className="ficha" style={color(l.periodo)}>
      <div aria-live="polite">
        <p className="ficha-dia">
          {esHoy && <strong>Lectura de hoy · </strong>}
          {diasTexto(l)} de {TOTAL} · {p.corto}
        </p>
        <h2 className="ficha-titulo">{l.ref}</h2>
        <p className="ficha-nota">{l.nota}</p>
        <p className="ficha-datos">
          <Clock aria-hidden /> {dias(l) === 1 ? '1 día' : `${dias(l)} días`}
        </p>
        <Marcar plan={plan} l={l} />
      </div>
      <div className="ficha-pie">{pie}</div>
    </div>
  )
}

function Acciones({ plan }: { plan: Plan }) {
  const [confirmar, setConfirmar] = useState(false)
  const [aviso, setAviso] = useState('')
  const marcadas = plan.leidas.size

  const descargar = () => {
    const inicio = plan.inicio ?? fechaLocal(new Date())
    const url = window.location.origin + window.location.pathname
    const blob = new Blob([calendario(inicio, new Date(), url)], { type: 'text/calendar;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'plan-cronologico-365-dias.ics'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    setAviso(
      `Se descargó el calendario con las ${LECTURAS.length} lecturas desde el ${fechaLarga(inicio)}. Ábrelo para añadirlo a tu calendario.`,
    )
  }

  return (
    <div className="acciones">
      <div className="acciones-botones">
        <button type="button" className="boton boton-borde" onClick={descargar}>
          <CalendarPlus aria-hidden /> Añadir al calendario
        </button>
        <button type="button" className="boton boton-borde" onClick={() => window.print()}>
          <Printer aria-hidden /> Imprimir o guardar en PDF
        </button>
        {marcadas > 0 && !confirmar && (
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar(true)}>
            <RotateCcw aria-hidden /> Reiniciar progreso
          </button>
        )}
      </div>
      {confirmar && (
        <div className="confirmar" role="alert">
          <p>
            ¿Borrar {marcadas === 1 ? 'la lectura que has marcado' : `las ${marcadas} lecturas que has marcado`}? No se
            puede deshacer.
          </p>
          <button
            type="button"
            className="boton"
            onClick={() => {
              plan.reiniciar()
              setConfirmar(false)
            }}
          >
            Sí, reiniciar
          </button>
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar(false)}>
            Cancelar
          </button>
        </div>
      )}
      {!plan.inicio && (
        <p className="acciones-nota">El calendario empieza hoy si no has indicado otra fecha de inicio.</p>
      )}
      {aviso && (
        <p className="acciones-nota" role="status">
          {aviso}
        </p>
      )}
    </div>
  )
}

/** Solo al imprimir: el plan en tablas por período, con una casilla para marcar a mano. */
function Impresion() {
  return (
    <div className="impresion">
      <h1>{PORTADA.titulo}</h1>
      <p>{PLAN.subtitulo}</p>
      {PERIODOS.map((p, i) => (
        <table key={p.id}>
          <caption>
            {p.titulo} · {p.fechas}
          </caption>
          <tbody>
            {LECTURAS.filter((l) => l.periodo === i).map((l) => (
              <tr key={l.n}>
                <td className="i-casilla">☐</td>
                <td className="i-dias">{diasTexto(l)}</td>
                <td className="i-ref">{l.ref}</td>
                <td>{l.nota}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  )
}

export function Pagina() {
  const plan = usePlan()
  const hoy = useMemo(() => (plan.inicio ? diaDeHoy(plan.inicio, new Date()) : null), [plan.inicio])
  const deHoy = hoy !== null ? lecturaDelDia(hoy) : null
  const [elegida, setElegida] = useState<number>(() => deHoy?.n ?? siguienteSinLeer(plan.leidas)?.n ?? 1)
  const l = LECTURAS[elegida - 1]

  const ir = (periodo: number) => {
    document.getElementById(PERIODOS[periodo].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <EncabezadoSitio actual={LECTURA_ANUAL} />
      <main>
        <section className="portada">
          <div className="portada-texto">
            <p className="etiqueta">{PORTADA.etiqueta}</p>
            <h1>{PORTADA.titulo}</h1>
            <p className="portada-lead">{PORTADA.texto}</p>
          </div>
          <Ficha plan={plan} l={l} hoy={hoy} elegir={setElegida} />
          <Friso plan={plan} hoy={hoy} ir={ir} />
        </section>

        <section className="seccion intro" aria-labelledby="intro-titulo">
          <div className="intro-texto">
            <h2 id="intro-titulo">{INTRO.titulo}</h2>
            <p>{INTRO.parrafos[0]}</p>
            <p>{INTRO.parrafos[1]}</p>
            <ul>
              {INTRO.rasgos.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p>{INTRO.cierre}</p>
          </div>
          <div className="beneficios">
            {INTRO.beneficios.map((b, i) => {
              const Icono = BENEFICIOS[i]
              return (
                <div key={b.titulo} className="beneficio">
                  <Icono aria-hidden />
                  <h3>{b.titulo}</h3>
                  <p>{b.texto}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="seccion plan" aria-labelledby="plan-titulo">
          <div className="plan-cabeza">
            <h2 id="plan-titulo">{PLAN.titulo}</h2>
            <p>{PLAN.subtitulo}</p>
            <p className="plan-encabezado">
              <strong>{PLAN.encabezado}.</strong> {PLAN.texto}
            </p>
            <Acciones plan={plan} />
          </div>

          {PERIODOS.map((p, i) => (
            <article key={p.id} id={p.id} className="periodo" style={color(i)}>
              <div className="periodo-margen">
                <p className="periodo-fechas">{p.fechas}</p>
                <p className="periodo-dias">{diasTexto(TRAMOS[i])}</p>
              </div>
              <div className="periodo-cuerpo">
                <h3>{p.titulo}</h3>
                <p className="periodo-texto">{p.texto}</p>
                {p.grupos.map((g) => (
                  <div key={g.titulo} className="grupo">
                    <h4>{g.titulo}</h4>
                    <p className="grupo-texto">{g.texto}</p>
                    {g.lecturas.length > 0 && (
                      <ol className="lecturas">
                        {LECTURAS.filter((x) => x.periodo === i && g.lecturas.some((y) => y.ref === x.ref)).map((x) => (
                          <li
                            key={x.n}
                            className="lectura"
                            data-leida={plan.leidas.has(x.ref) || undefined}
                            data-hoy={x.n === deHoy?.n || undefined}
                          >
                            <Marcar plan={plan} l={x} corto />
                            <span className="lectura-dias">{diasTexto(x)}</span>
                            <span className="lectura-texto">
                              <button
                                type="button"
                                className="lectura-ref"
                                onClick={() => {
                                  setElegida(x.n)
                                  window.scrollTo({ top: 0, behavior: 'smooth' })
                                }}
                              >
                                {x.ref}
                              </button>
                              <span className="lectura-nota">{x.nota}</span>
                            </span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="seccion notas" aria-labelledby="notas-titulo">
          <h2 id="notas-titulo">{NOTAS.titulo}</h2>
          <dl>
            {NOTAS.items.map((n) => (
              <div key={n.titulo}>
                <dt>{n.titulo}</dt>
                <dd>{n.texto}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="seccion cierre">
          <h2>{CIERRE.titulo}</h2>
          <p>{CIERRE.texto}</p>
          <div className="cierre-botones">
            <a className="boton" href={LECTURA_ANUAL + '#planes'}>
              {CIERRE.boton}
            </a>
            <a className="boton boton-borde" href={LECTURA_ANUAL}>
              <ArrowLeft aria-hidden /> {CIERRE.volver}
            </a>
          </div>
        </section>
      </main>
      <Impresion />
      <PieContenido />
    </>
  )
}
