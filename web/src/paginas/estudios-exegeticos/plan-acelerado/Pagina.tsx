import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Brain,
  CalendarPlus,
  Check,
  Clock,
  Flame,
  Printer,
  Repeat,
  RotateCcw,
  Telescope,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { CELEBRACION, CIERRE, COMO, CONSEJO, FAQ, INTRO, PLAN, PORTADA, PROGRESO } from './contenido'
import {
  calendario,
  CLAVE_AVANCE,
  CLAVE_CELEBRADAS,
  CLAVE_INICIO,
  DIAS,
  diaDeHoy,
  etapaDe,
  etapaPorCelebrar,
  fechaLocal,
  guardarAvance,
  leerAvance,
  leerCelebradas,
  leerInicio,
  pendientes,
  POR_ETAPA,
  porEtapa,
  siguienteSinLeer,
  TOTAL,
  type Dia,
} from './progreso'

const RASGOS: LucideIcon[] = [Flame, Telescope, Repeat, Brain]
/** Nombre corto de cada etapa, tomado de su pestaña («Etapa 1 · Pentateuco» → «Pentateuco»). */
const CORTO = PLAN.etapas.map((e) => e.pestana.split('·')[1].trim())
const FOTO = '/page/Estudios Exegéticos/planes/' + CONSEJO.foto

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
  const [leidos, setLeidos] = useState<Set<number>>(() => {
    const a = almacen()
    return a ? leerAvance(a) : new Set()
  })
  const [inicio, setInicioEstado] = useState<string | null>(() => {
    const a = almacen()
    return a ? leerInicio(a) : null
  })
  const [celebrar, setCelebrar] = useState<number | null>(null)

  // Si el lector marca días en otra pestaña, esta se pone al día.
  useEffect(() => {
    const alCambiar = (e: StorageEvent) => {
      const a = almacen()
      if (!a) return
      if (e.key === CLAVE_AVANCE || e.key === null) setLeidos(leerAvance(a))
      if (e.key === CLAVE_INICIO || e.key === null) setInicioEstado(leerInicio(a))
    }
    window.addEventListener('storage', alCambiar)
    return () => window.removeEventListener('storage', alCambiar)
  }, [])

  const alternar = (dia: number) => {
    const nuevo = new Set(leidos)
    if (nuevo.has(dia)) nuevo.delete(dia)
    else nuevo.add(dia)
    setLeidos(nuevo)
    const a = almacen()
    if (!a) return
    guardarAvance(a, nuevo)
    const celebradas = leerCelebradas(a)
    const etapa = etapaPorCelebrar(nuevo, celebradas)
    if (etapa) {
      a.setItem(CLAVE_CELEBRADAS, JSON.stringify([...celebradas, etapa]))
      setCelebrar(etapa)
    }
  }

  const setInicio = (f: string | null) => {
    setInicioEstado(f)
    const a = almacen()
    if (!a) return
    if (f) a.setItem(CLAVE_INICIO, f)
    else a.removeItem(CLAVE_INICIO)
  }

  // Como la página vieja: reiniciar borra los días marcados.
  const reiniciar = () => {
    setLeidos(new Set())
    almacen()?.removeItem(CLAVE_AVANCE)
  }

  return { leidos, alternar, inicio, setInicio, reiniciar, celebrar, cerrarCelebracion: () => setCelebrar(null) }
}

type Plan = ReturnType<typeof usePlan>

/** La tabla de 90 casillas: una fila por etapa, una casilla por día. */
function Tabla({
  plan,
  hoy,
  elegido,
  elegir,
}: {
  plan: Plan
  hoy: number | null
  elegido: number
  elegir: (d: number) => void
}) {
  const cuenta = porEtapa(plan.leidos)
  return (
    <div className="tabla" role="group" aria-label={PROGRESO.viaje}>
      {PLAN.etapas.map((e, i) => (
        <div
          key={e.titulo}
          className="tabla-fila"
          style={{ '--etapa': `var(--etapa-${i + 1})` } as React.CSSProperties}
        >
          <span className="tabla-nombre">{CORTO[i]}</span>
          <div className="tabla-casillas">
            {e.dias.map((d) => {
              const leido = plan.leidos.has(d.dia)
              return (
                <button
                  key={d.dia}
                  type="button"
                  className="casilla"
                  data-leido={leido || undefined}
                  data-hoy={d.dia === hoy || undefined}
                  aria-pressed={d.dia === elegido}
                  aria-label={`Día ${d.dia}: ${d.titulo}${leido ? ' (leído)' : ''}`}
                  title={`Día ${d.dia}: ${d.titulo}`}
                  onClick={() => elegir(d.dia)}
                />
              )
            })}
          </div>
          <span className="tabla-cuenta">
            {cuenta[i]}/{POR_ETAPA}
          </span>
        </div>
      ))}
    </div>
  )
}

function Lecturas({ d }: { d: Dia }) {
  return (
    <span className="lecturas">
      {d.lecturas.map((l) => (
        <span key={l}>{l}</span>
      ))}
    </span>
  )
}

function Marcar({ plan, dia }: { plan: Plan; dia: number }) {
  const leido = plan.leidos.has(dia)
  return (
    <button
      type="button"
      className={leido ? 'marcar marcar-hecho' : 'marcar'}
      aria-pressed={leido}
      onClick={() => plan.alternar(dia)}
    >
      <Check aria-hidden />
      {leido ? 'Leído' : 'Marcar como leído'}
    </button>
  )
}

/**
 * La ficha de la portada. Abre en la lectura de hoy (si el lector dio su fecha de inicio) y muestra el día
 * de cualquier casilla que se toque. Debajo, separado, lo que depende de la fecha de inicio.
 */
function Ficha({
  plan,
  dia,
  hoy,
  elegir,
}: {
  plan: Plan
  dia: number
  hoy: number | null
  elegir: (d: number) => void
}) {
  const [cambiando, setCambiando] = useState(false)
  const [fecha, setFecha] = useState(plan.inicio ?? fechaLocal(new Date()))
  const d = DIAS[dia - 1]
  const hoyEnPlan = hoy !== null && hoy >= 1 && hoy <= TOTAL ? hoy : null
  const esHoy = dia === hoyEnPlan

  const fijar = (f: string) => {
    plan.setInicio(f)
    setCambiando(false)
    const n = diaDeHoy(f, new Date())
    if (n >= 1 && n <= TOTAL) elegir(n)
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
    const faltan = hoyEnPlan ? pendientes(plan.leidos, hoyEnPlan) : []
    const sigue = siguienteSinLeer(plan.leidos)
    pie = (
      <>
        {hoy !== null && hoy < 1 && <p>Tu plan empieza el {fechaLarga(plan.inicio)}. Ese día te tocará el día 1.</p>}
        {hoy !== null && hoy > TOTAL && (
          <p>
            Ya pasaron los 90 días desde el {fechaLarga(plan.inicio)}.{' '}
            {sigue ? `Puedes seguir con el día ${sigue}, el primero que no has marcado.` : 'Marcaste los 90 días.'}
          </p>
        )}
        {esHoy && faltan.length > 0 && (
          <p>
            {faltan.length === 1
              ? `Te falta marcar el día ${faltan[0]}.`
              : `Te faltan ${faltan.length} días anteriores; el primero es el día ${faltan[0]}.`}{' '}
            No hace falta leer el doble: añade unos minutos a las próximas lecturas hasta ponerte al día.
          </p>
        )}
        <div className="ficha-enlaces">
          {hoyEnPlan && !esHoy && (
            <button type="button" className="enlace" onClick={() => elegir(hoyEnPlan)}>
              Ir a la lectura de hoy (día {hoyEnPlan})
            </button>
          )}
          <button type="button" className="enlace" onClick={() => setCambiando(true)}>
            Cambiar fecha de inicio
          </button>
        </div>
      </>
    )
  }

  return (
    <div className="ficha" style={{ '--etapa': `var(--etapa-${etapaDe(dia)})` } as React.CSSProperties}>
      <div aria-live="polite">
        <p className="ficha-dia">
          {esHoy ? (
            <>
              <strong>Lectura de hoy</strong> · Día {d.dia} de {TOTAL}
            </>
          ) : (
            <>
              Día {d.dia} · {CORTO[etapaDe(dia) - 1]}
            </>
          )}
        </p>
        <h2 className="ficha-titulo">{d.titulo}</h2>
        <Lecturas d={d} />
        <p className="ficha-datos">
          <Clock aria-hidden /> {d.minutos} minutos · {d.paginas} páginas
        </p>
        <Marcar plan={plan} dia={dia} />
      </div>
      <div className="ficha-pie">{pie}</div>
    </div>
  )
}

function Celebracion({ etapa, cerrar }: { etapa: number | null; cerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (etapa && !d.open) d.showModal()
    if (!etapa && d.open) d.close()
  }, [etapa])
  return (
    <dialog ref={ref} className="celebracion" onClose={cerrar} aria-labelledby="titulo-celebracion">
      <Trophy aria-hidden />
      <h2 id="titulo-celebracion">{CELEBRACION.titulo}</h2>
      <p>
        {CELEBRACION.antes} {etapa}
        {CELEBRACION.despues}
      </p>
      <button type="button" className="boton" onClick={cerrar} autoFocus>
        {CELEBRACION.boton}
      </button>
    </dialog>
  )
}

function Acciones({ plan }: { plan: Plan }) {
  const [confirmar, setConfirmar] = useState(false)
  const [aviso, setAviso] = useState('')

  const descargarCalendario = () => {
    const inicio = plan.inicio ?? fechaLocal(new Date())
    const url = `${location.origin}${location.pathname}`
    const archivo = new Blob([calendario(inicio, new Date(), url)], { type: 'text/calendar;charset=utf-8' })
    const enlace = document.createElement('a')
    enlace.href = URL.createObjectURL(archivo)
    enlace.download = 'plan-acelerado-90-dias.ics'
    enlace.click()
    setTimeout(() => URL.revokeObjectURL(enlace.href), 1000)
    setAviso(
      `Se descargó el calendario con las 90 lecturas desde el ${fechaLarga(inicio)}. Ábrelo para añadirlo a tu calendario.`,
    )
  }

  return (
    <div className="acciones">
      <div className="acciones-botones">
        <button type="button" className="boton" onClick={() => window.print()}>
          <Printer aria-hidden />
          Imprimir o guardar en PDF
        </button>
        <button type="button" className="boton boton-borde" onClick={descargarCalendario}>
          <CalendarPlus aria-hidden />
          Añadir al calendario
        </button>
        <button
          type="button"
          className="boton boton-borde"
          aria-expanded={confirmar}
          onClick={() => setConfirmar(true)}
          disabled={plan.leidos.size === 0}
        >
          <RotateCcw aria-hidden />
          {PROGRESO.reiniciar}
        </button>
      </div>
      {!plan.inicio && (
        <p className="acciones-nota">El calendario empieza hoy si no has indicado otra fecha de inicio.</p>
      )}
      {confirmar && (
        <div className="confirmar" role="alertdialog" aria-labelledby="texto-confirmar">
          <p id="texto-confirmar">¿Borrar los {plan.leidos.size} días que has marcado? No se puede deshacer.</p>
          <button
            type="button"
            className="boton boton-peligro"
            onClick={() => {
              plan.reiniciar()
              setConfirmar(false)
            }}
          >
            Sí, reiniciar
          </button>
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar(false)} autoFocus>
            Cancelar
          </button>
        </div>
      )}
      <p className="aviso" role="status">
        {aviso}
      </p>
    </div>
  )
}

/** Solo al imprimir: el plan completo en hojas, con una casilla por día. */
function Impresion({ plan }: { plan: Plan }) {
  return (
    <section className="impresion" aria-hidden>
      <h1>{PORTADA.titulo}</h1>
      {PLAN.etapas.map((e) => (
        <table key={e.titulo}>
          <caption>
            {e.titulo} · {e.dias_texto}
          </caption>
          <tbody>
            {e.dias.map((d) => (
              <tr key={d.dia}>
                <td className="impresion-casilla">{plan.leidos.has(d.dia) ? '✓' : ''}</td>
                <td>Día {d.dia}</td>
                <td>{d.titulo}</td>
                <td>{d.lecturas.join(', ')}</td>
                <td>{d.minutos} min</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </section>
  )
}

/** Plan acelerado: la Biblia en 90 días, como una tabla de 90 casillas. */
export function Pagina() {
  const plan = usePlan()
  const hoy = useMemo(() => (plan.inicio ? diaDeHoy(plan.inicio, new Date()) : null), [plan.inicio])
  const hoyEnPlan = hoy !== null && hoy >= 1 && hoy <= TOTAL ? hoy : null
  const [elegido, setElegido] = useState(() => hoyEnPlan ?? siguienteSinLeer(plan.leidos) ?? 1)
  const [etapa, setEtapa] = useState(() => etapaDe(elegido) - 1)
  const cuenta = porEtapa(plan.leidos)

  return (
    <>
      <EncabezadoSitio actual="/page/Estudios Exegéticos/lectura-anual.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <p className="portada-etiqueta">{PORTADA.etiqueta}</p>
          <h1 id="titulo-portada">{PORTADA.titulo}</h1>
          <p className="portada-lead">{PORTADA.texto}</p>
          <dl className="cifras">
            {PORTADA.cifras.map((c) => (
              <div key={c.numero}>
                <dt>{c.numero}</dt>
                <dd>{c.texto}</dd>
              </div>
            ))}
          </dl>
          <div className="portada-botones">
            <a href="#comenzar" className="boton">
              {PORTADA.botones[0]}
            </a>
            <a href="#como-funciona" className="boton boton-claro">
              {PORTADA.botones[1]}
            </a>
          </div>
        </div>
        <div className="portada-tabla">
          <p className="tabla-total">
            <strong>{plan.leidos.size}</strong>/{TOTAL} <span>{PROGRESO.etapas[6].toLowerCase()}</span>
          </p>
          <Tabla plan={plan} hoy={hoyEnPlan} elegido={elegido} elegir={setElegido} />
          <Ficha plan={plan} dia={elegido} hoy={hoy} elegir={setElegido} />
        </div>
      </section>

      <main>
        <section id="intro" className="seccion intro" aria-labelledby="titulo-intro">
          <div className="encabezado">
            <h2 id="titulo-intro">{INTRO.titulo}</h2>
            <p>{INTRO.subtitulo}</p>
          </div>
          <div className="intro-cuerpo">
            <div>
              <h3>{INTRO.pregunta}</h3>
              {INTRO.parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="rasgos">
              {INTRO.rasgos.map((r, i) => {
                const Icono = RASGOS[i]
                return (
                  <li key={r.titulo}>
                    <Icono aria-hidden />
                    <h4>{r.titulo}</h4>
                    <p>{r.texto}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section id="como-funciona" className="seccion como" aria-labelledby="titulo-como">
          <div className="encabezado">
            <h2 id="titulo-como">{COMO.titulo}</h2>
            <p>{COMO.subtitulo}</p>
          </div>
          <ol className="pasos">
            {COMO.pasos.map((p) => (
              <li key={p.titulo}>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="comenzar" className="seccion plan" aria-labelledby="titulo-plan">
          <div className="encabezado">
            <h2 id="titulo-plan">{PLAN.titulo}</h2>
            <p>{PLAN.subtitulo}</p>
          </div>
          <div className="pestanas" role="tablist" aria-label="Etapas">
            {PLAN.etapas.map((e, i) => (
              <button
                key={e.titulo}
                type="button"
                role="tab"
                id={`pestana-${i + 1}`}
                aria-selected={etapa === i}
                aria-controls={`etapa-${i + 1}`}
                style={{ '--etapa': `var(--etapa-${i + 1})` } as React.CSSProperties}
                onClick={() => setEtapa(i)}
              >
                <span>{e.pestana.split('·')[0].trim()}</span>
                <span className="pestana-nombre">{CORTO[i]}</span>
                <span className="pestana-cuenta">
                  {cuenta[i]}/{POR_ETAPA}
                </span>
              </button>
            ))}
          </div>
          {PLAN.etapas.map((e, i) => (
            <div
              key={e.titulo}
              id={`etapa-${i + 1}`}
              role="tabpanel"
              aria-labelledby={`pestana-${i + 1}`}
              hidden={etapa !== i}
              className="etapa"
              style={{ '--etapa': `var(--etapa-${i + 1})` } as React.CSSProperties}
            >
              <div className="etapa-encabezado">
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
                <span className="etapa-dias">{e.dias_texto}</span>
              </div>
              <ol className="dias">
                {e.dias.map((d) => {
                  const leido = plan.leidos.has(d.dia)
                  return (
                    <li
                      key={d.dia}
                      className="dia"
                      data-leido={leido || undefined}
                      data-hoy={d.dia === hoyEnPlan || undefined}
                    >
                      <label className="dia-marca">
                        <input
                          type="checkbox"
                          checked={leido}
                          onChange={() => plan.alternar(d.dia)}
                          aria-label={`Marcar día ${d.dia} como completado`}
                        />
                        <span aria-hidden>
                          <Check />
                        </span>
                      </label>
                      <span className="dia-numero">Día {d.dia}</span>
                      <span className="dia-titulo">{d.titulo}</span>
                      <Lecturas d={d} />
                      <span className="dia-datos">
                        {d.minutos} min · {d.paginas} págs.
                      </span>
                    </li>
                  )
                })}
              </ol>
            </div>
          ))}
        </section>

        <section id="progreso" className="seccion progreso" aria-labelledby="titulo-progreso">
          <div className="encabezado">
            <h2 id="titulo-progreso">{PROGRESO.titulo}</h2>
            <p>{PROGRESO.subtitulo}</p>
          </div>
          <div className="barras">
            <h3>{PROGRESO.viaje}</h3>
            {PROGRESO.etapas.map((nombre, i) => {
              const total = i < 6 ? POR_ETAPA : TOTAL
              const n = i < 6 ? cuenta[i] : plan.leidos.size
              return (
                <div
                  key={nombre}
                  className={i < 6 ? 'barra' : 'barra barra-total'}
                  style={{ '--etapa': i < 6 ? `var(--etapa-${i + 1})` : 'var(--tinta)' } as React.CSSProperties}
                >
                  <span>{nombre}</span>
                  <span className="barra-cuenta">
                    {n}/{total}
                  </span>
                  <div
                    className="barra-pista"
                    role="progressbar"
                    aria-label={nombre}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-valuenow={n}
                  >
                    <div style={{ width: `${(n / total) * 100}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
          <Acciones plan={plan} />
        </section>

        <section className="seccion consejo" aria-labelledby="titulo-consejo">
          <div className="encabezado">
            <h2 id="titulo-consejo">{CONSEJO.titulo}</h2>
            <p>{CONSEJO.subtitulo}</p>
          </div>
          <figure>
            <blockquote>{CONSEJO.texto}</blockquote>
            <figcaption>
              <img src={FOTO} alt={CONSEJO.autor} width={64} height={64} loading="lazy" />
              <span>
                <strong>{CONSEJO.autor}</strong>
                {CONSEJO.cargo}
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="seccion faq" aria-labelledby="titulo-faq">
          <div className="encabezado">
            <h2 id="titulo-faq">{FAQ.titulo}</h2>
            <p>{FAQ.subtitulo}</p>
          </div>
          {FAQ.preguntas.map((q, i) => (
            <details key={q.pregunta} open={i === 0}>
              <summary>{q.pregunta}</summary>
              {q.respuesta.some((r) => r.startsWith('•')) ? (
                <>
                  <p>{q.respuesta[0]}</p>
                  <ul>
                    {q.respuesta
                      .filter((r) => r.startsWith('•'))
                      .map((r) => (
                        <li key={r}>{r.replace(/^•\s*/, '')}</li>
                      ))}
                  </ul>
                  <p>{q.respuesta.at(-1)}</p>
                </>
              ) : (
                q.respuesta.map((r) => <p key={r}>{r}</p>)
              )}
            </details>
          ))}
        </section>

        <section className="cierre" aria-labelledby="titulo-cierre">
          <h2 id="titulo-cierre">{CIERRE.titulo}</h2>
          <p>{CIERRE.texto}</p>
          <a href="#comenzar" className="boton">
            {CIERRE.boton}
          </a>
          <a href="/page/Estudios Exegéticos/lectura-anual.html" className="volver">
            <ArrowLeft aria-hidden />
            {CIERRE.volver}
          </a>
        </section>
      </main>

      <Impresion plan={plan} />
      <Celebracion etapa={plan.celebrar} cerrar={plan.cerrarCelebracion} />
      <PieContenido />
    </>
  )
}
