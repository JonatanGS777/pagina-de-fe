import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  BookOpenText,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  HandHeart,
  Lightbulb,
  PenLine,
  Printer,
  RotateCcw,
  Trash2,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { CIERRE, INTRO, PLAN, PORTADA, RECURSOS, SEMANAS } from './contenido'
import {
  calendario,
  CLAVE_DIARIO,
  CLAVE_HECHOS,
  CLAVE_INICIO,
  diaDeHoy,
  DIAS,
  diarioEnTexto,
  fechaLocal,
  guardarDiario,
  guardarHechos,
  leerDiario,
  leerHechos,
  leerInicio,
  pendientes,
  porSemana,
  siguienteSinHacer,
  TOTAL,
  vacia,
  type Diario,
  type Entrada,
} from './progreso'

const BENEFICIOS: LucideIcon[] = [BookOpenText, Lightbulb, HandHeart]
const LECTURA_ANUAL = '/page/Estudios Exegéticos/lectura-anual.html'
const NOTA = 'Lo que Dios me habló hoy'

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

function descargar(nombre: string, contenido: string, tipo: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([contenido], { type: tipo }))
  a.download = nombre
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

function useCuaderno() {
  const [hechos, setHechos] = useState<Set<string>>(() => {
    const a = almacen()
    return a ? leerHechos(a) : new Set()
  })
  const [diario, setDiario] = useState<Diario>(() => {
    const a = almacen()
    return a ? leerDiario(a) : {}
  })
  const [inicio, setInicioEstado] = useState<string | null>(() => {
    const a = almacen()
    return a ? leerInicio(a) : null
  })

  // Si el lector escribe o marca en otra pestaña, esta se pone al día.
  useEffect(() => {
    const alCambiar = (e: StorageEvent) => {
      const a = almacen()
      if (!a) return
      if (e.key === CLAVE_HECHOS || e.key === null) setHechos(leerHechos(a))
      if (e.key === CLAVE_DIARIO || e.key === null) setDiario(leerDiario(a))
      if (e.key === CLAVE_INICIO || e.key === null) setInicioEstado(leerInicio(a))
    }
    window.addEventListener('storage', alCambiar)
    return () => window.removeEventListener('storage', alCambiar)
  }, [])

  const alternar = (ref: string) => {
    const nuevo = new Set(hechos)
    if (nuevo.has(ref)) nuevo.delete(ref)
    else nuevo.add(ref)
    setHechos(nuevo)
    const a = almacen()
    if (a) guardarHechos(a, nuevo)
  }

  const escribir = (ref: string, cambio: (e: Entrada) => Entrada) => {
    setDiario((actual) => {
      const previa = actual[ref] ?? { respuestas: ['', '', ''], nota: '' }
      const nuevo = { ...actual, [ref]: cambio(previa) }
      const a = almacen()
      if (a) guardarDiario(a, nuevo)
      return nuevo
    })
  }

  const setInicio = (f: string) => {
    setInicioEstado(f)
    almacen()?.setItem(CLAVE_INICIO, f)
  }

  const reiniciar = () => {
    setHechos(new Set())
    almacen()?.removeItem(CLAVE_HECHOS)
  }

  const borrarDiario = () => {
    setDiario({})
    almacen()?.removeItem(CLAVE_DIARIO)
  }

  return { hechos, alternar, diario, escribir, inicio, setInicio, reiniciar, borrarDiario }
}

type Cuaderno = ReturnType<typeof useCuaderno>

/** La tapa del cuaderno: lo que toca hoy según la fecha de inicio. */
function Hoy({ c, hoy, abrir }: { c: Cuaderno; hoy: number | null; abrir: (dia: number) => void }) {
  const [cambiando, setCambiando] = useState(false)
  const [fecha, setFecha] = useState(c.inicio ?? fechaLocal(new Date()))
  const hechos = c.hechos.size

  const fijar = (f: string) => {
    c.setInicio(f)
    setCambiando(false)
  }

  let cuerpo: React.ReactNode
  if (!c.inicio || cambiando) {
    cuerpo = (
      <>
        <p>Indica el día en que empezaste el plan y te diremos qué día te toca.</p>
        <form
          className="hoy-fecha"
          onSubmit={(e) => {
            e.preventDefault()
            if (fecha) fijar(fecha)
          }}
        >
          <label htmlFor="inicio">Empecé el</label>
          <input id="inicio" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
          <button type="submit" className="boton boton-tapa">
            Guardar
          </button>
          <button type="button" className="boton boton-claro" onClick={() => fijar(fechaLocal(new Date()))}>
            Empiezo hoy
          </button>
        </form>
      </>
    )
  } else if (hoy !== null && hoy < 1) {
    cuerpo = <p>Tu plan empieza el {fechaLarga(c.inicio)}. Ese día te tocará el día 1.</p>
  } else if (hoy !== null && hoy > TOTAL) {
    const sigue = siguienteSinHacer(c.hechos)
    cuerpo = (
      <p>
        Ya pasaron los {TOTAL} días desde el {fechaLarga(c.inicio)}.{' '}
        {sigue ? `Puedes seguir con el día ${sigue.dia}, el primero que no has marcado.` : 'Marcaste los 48 días.'}
      </p>
    )
  } else if (hoy !== null) {
    const d = DIAS[hoy - 1]
    const faltan = pendientes(c.hechos, hoy)
    cuerpo = (
      <>
        <p className="hoy-dia">
          Hoy te toca el día {d.dia}: <strong>{d.ref}</strong>
        </p>
        {faltan.length > 0 && (
          <p>
            {faltan.length === 1
              ? `Te falta marcar el día ${faltan[0].dia}.`
              : `Te faltan ${faltan.length} días anteriores; el primero es el día ${faltan[0].dia}.`}
          </p>
        )}
        <button type="button" className="boton boton-tapa" onClick={() => abrir(d.dia)}>
          <PenLine aria-hidden /> Abrir el día {d.dia}
        </button>
      </>
    )
  }

  return (
    <div className="hoy">
      <p className="hoy-cuenta">
        <span className="cifra">{hechos}</span> de {TOTAL} días
      </p>
      {cuerpo}
      {c.inicio && !cambiando && (
        <button type="button" className="enlace" onClick={() => setCambiando(true)}>
          Cambiar fecha de inicio
        </button>
      )}
    </div>
  )
}

/** El índice del cuaderno: las 8 semanas con sus días. */
function Indice({
  c,
  dia,
  hoy,
  abrir,
}: {
  c: Cuaderno
  dia: number
  hoy: number | null
  abrir: (dia: number) => void
}) {
  const cuenta = porSemana(c.hechos)
  return (
    <nav className="indice" aria-label="Días del plan">
      {SEMANAS.map((s, i) => (
        <div key={s.titulo} className="indice-semana">
          <p className="indice-nombre">
            <span>{PLAN.pestanas[i]}</span>
            <span className="indice-cuenta">
              {cuenta[i]}/{s.dias.length}
            </span>
          </p>
          <div className="indice-dias">
            {s.dias.map((d) => {
              const hecho = c.hechos.has(d.ref)
              const escrito = !vacia(c.diario[d.ref])
              return (
                <button
                  key={d.dia}
                  type="button"
                  className="indice-dia"
                  data-hecho={hecho || undefined}
                  data-hoy={d.dia === hoy || undefined}
                  data-escrito={escrito || undefined}
                  aria-current={d.dia === dia ? 'page' : undefined}
                  aria-label={`Día ${d.dia}: ${d.ref}${hecho ? ' (hecho)' : ''}${escrito ? ' (con notas)' : ''}`}
                  title={`Día ${d.dia}: ${d.ref}`}
                  onClick={() => abrir(d.dia)}
                >
                  {d.dia}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </nav>
  )
}

/** Un renglón para escribir: crece con el texto y se guarda al momento. */
function Renglones({
  id,
  etiqueta,
  valor,
  cambiar,
}: {
  id: string
  etiqueta: React.ReactNode
  valor: string
  cambiar: (v: string) => void
}) {
  return (
    <div className="renglon">
      <label htmlFor={id}>{etiqueta}</label>
      <textarea id={id} rows={2} value={valor} onChange={(e) => cambiar(e.target.value)} spellCheck />
    </div>
  )
}

/** La página del cuaderno para un día. */
function Hoja({ c, dia, hoy, abrir }: { c: Cuaderno; dia: number; hoy: number | null; abrir: (dia: number) => void }) {
  const d = DIAS[dia - 1]
  const s = SEMANAS[d.semana]
  const e = c.diario[d.ref]
  const hecho = c.hechos.has(d.ref)
  return (
    <article className="hoja" aria-labelledby="hoja-ref">
      <div className="hoja-cabeza">
        <p className="hoja-dia">
          Día {d.dia} <span>de {TOTAL}</span>
          {d.dia === hoy && <span className="hoja-hoy">hoy</span>}
        </p>
        <p className="hoja-semana">{s.titulo}</p>
      </div>
      <h3 id="hoja-ref" className="hoja-ref">
        {d.ref}
      </h3>
      <blockquote className="hoja-texto">{d.texto}</blockquote>

      <h4>Para meditar</h4>
      {d.preguntas.map((p, i) => (
        <Renglones
          key={p}
          id={`r-${d.dia}-${i}`}
          etiqueta={p}
          valor={e?.respuestas[i] ?? ''}
          cambiar={(v) =>
            c.escribir(d.ref, (x) => {
              const r = [...x.respuestas] as Entrada['respuestas']
              r[i] = v
              return { ...x, respuestas: r }
            })
          }
        />
      ))}

      <h4>Guía de oración</h4>
      <p className="hoja-oracion">{d.oracion}</p>

      <Renglones
        id={`n-${d.dia}`}
        etiqueta={NOTA}
        valor={e?.nota ?? ''}
        cambiar={(v) => c.escribir(d.ref, (x) => ({ ...x, nota: v }))}
      />
      <p className="hoja-aviso">Lo que escribes se guarda solo en este navegador.</p>

      <div className="hoja-pie">
        <button
          type="button"
          className={hecho ? 'marcar marcar-hecho' : 'marcar'}
          aria-pressed={hecho}
          onClick={() => c.alternar(d.ref)}
        >
          <Check aria-hidden /> {hecho ? 'Día hecho' : 'Marcar el día como hecho'}
        </button>
        <div className="hoja-pasar">
          <button type="button" className="pasar" disabled={dia === 1} onClick={() => abrir(dia - 1)}>
            <ChevronLeft aria-hidden /> Día {Math.max(dia - 1, 1)}
          </button>
          <button type="button" className="pasar" disabled={dia === TOTAL} onClick={() => abrir(dia + 1)}>
            Día {Math.min(dia + 1, TOTAL)} <ChevronRight aria-hidden />
          </button>
        </div>
      </div>
    </article>
  )
}

type Imprimir = 'plan' | 'diario'

function Herramientas({ c, imprimir }: { c: Cuaderno; imprimir: (m: Imprimir) => void }) {
  const [confirmar, setConfirmar] = useState<'dias' | 'diario' | null>(null)
  const [aviso, setAviso] = useState('')
  const escritos = Object.values(c.diario).filter((e) => !vacia(e)).length

  const calendarioIcs = () => {
    const inicio = c.inicio ?? fechaLocal(new Date())
    const url = window.location.origin + window.location.pathname
    descargar('plan-devocional-48-dias.ics', calendario(inicio, new Date(), url), 'text/calendar;charset=utf-8')
    setAviso(
      `Se descargó el calendario con los ${TOTAL} días desde el ${fechaLarga(inicio)}. Ábrelo para añadirlo a tu calendario.`,
    )
  }

  return (
    <div className="herramientas">
      <div className="herramientas-botones">
        <button type="button" className="boton boton-borde" onClick={calendarioIcs}>
          <CalendarPlus aria-hidden /> Añadir al calendario
        </button>
        <button type="button" className="boton boton-borde" onClick={() => imprimir('plan')}>
          <Printer aria-hidden /> Imprimir el plan
        </button>
        {escritos > 0 && (
          <>
            <button type="button" className="boton boton-borde" onClick={() => imprimir('diario')}>
              <Printer aria-hidden /> Imprimir mi diario
            </button>
            <button
              type="button"
              className="boton boton-borde"
              onClick={() => descargar('mi-diario-devocional.txt', diarioEnTexto(c.diario), 'text/plain;charset=utf-8')}
            >
              <Download aria-hidden /> Descargar mi diario
            </button>
          </>
        )}
        {c.hechos.size > 0 && (
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar('dias')}>
            <RotateCcw aria-hidden /> Reiniciar días
          </button>
        )}
        {escritos > 0 && (
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar('diario')}>
            <Trash2 aria-hidden /> Borrar mi diario
          </button>
        )}
      </div>
      {confirmar && (
        <div className="confirmar" role="alert">
          <p>
            {confirmar === 'dias'
              ? `¿Desmarcar ${c.hechos.size === 1 ? 'el día hecho' : `los ${c.hechos.size} días hechos`}? Lo que escribiste se queda.`
              : `¿Borrar lo que escribiste en ${escritos === 1 ? '1 día' : `${escritos} días`}? No se puede deshacer; si quieres conservarlo, descárgalo antes.`}
          </p>
          <button
            type="button"
            className="boton boton-peligro"
            onClick={() => {
              if (confirmar === 'dias') c.reiniciar()
              else c.borrarDiario()
              setConfirmar(null)
            }}
          >
            {confirmar === 'dias' ? 'Sí, reiniciar' : 'Sí, borrar'}
          </button>
          <button type="button" className="boton boton-borde" onClick={() => setConfirmar(null)}>
            Cancelar
          </button>
        </div>
      )}
      {!c.inicio && (
        <p className="herramientas-nota">El calendario empieza hoy si no has indicado otra fecha de inicio.</p>
      )}
      {aviso && (
        <p className="herramientas-nota" role="status">
          {aviso}
        </p>
      )}
    </div>
  )
}

/** Solo al imprimir: el plan entero, o el diario con lo escrito. */
function Impresion({ modo, diario }: { modo: Imprimir; diario: Diario }) {
  if (modo === 'diario') {
    return (
      <div className="impresion">
        <h1>{PORTADA.titulo}</h1>
        {DIAS.filter((d) => !vacia(diario[d.ref])).map((d) => {
          const e = diario[d.ref]
          return (
            <section key={d.dia} className="i-dia">
              <h2>
                Día {d.dia}: {d.ref}
              </h2>
              {d.preguntas.map((p, i) =>
                e.respuestas[i].trim() ? (
                  <div key={p}>
                    <p className="i-pregunta">{p}</p>
                    <p className="i-respuesta">{e.respuestas[i]}</p>
                  </div>
                ) : null,
              )}
              {e.nota.trim() && (
                <>
                  <p className="i-pregunta">{NOTA}</p>
                  <p className="i-respuesta">{e.nota}</p>
                </>
              )}
            </section>
          )
        })}
      </div>
    )
  }
  return (
    <div className="impresion">
      <h1>{PORTADA.titulo}</h1>
      {SEMANAS.map((s) => (
        <section key={s.titulo}>
          <h2 className="i-semana">{s.titulo}</h2>
          {s.dias.map((d) => (
            <div key={d.dia} className="i-dia">
              <h3>
                ☐ Día {d.dia}: {d.ref}
              </h3>
              <p className="i-texto">{d.texto}</p>
              <ol>
                {d.preguntas.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
              <p className="i-oracion">{d.oracion}</p>
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

export function Pagina() {
  const c = useCuaderno()
  const hoy = useMemo(() => (c.inicio ? diaDeHoy(c.inicio, new Date()) : null), [c.inicio])
  const hoyEnPlan = hoy !== null && hoy >= 1 && hoy <= TOTAL ? hoy : null
  const [dia, setDia] = useState(() => hoyEnPlan ?? siguienteSinHacer(c.hechos)?.dia ?? 1)
  const [modo, setModo] = useState<Imprimir>('plan')

  // Al indicar la fecha de inicio, el cuaderno se abre en el día que toca.
  useEffect(() => {
    if (hoyEnPlan) setDia(hoyEnPlan)
  }, [hoyEnPlan])

  const abrir = (n: number) => {
    setDia(n)
    document.getElementById('cuaderno')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const imprimir = (m: Imprimir) => {
    setModo(m)
    setTimeout(() => window.print(), 50)
  }

  return (
    <>
      <EncabezadoSitio actual={LECTURA_ANUAL} />
      <main>
        <section className="tapa">
          <div className="tapa-texto">
            <p className="etiqueta">{PORTADA.etiqueta}</p>
            <h1>{PORTADA.titulo}</h1>
            <p className="tapa-lead">{PORTADA.texto}</p>
            <div className="tapa-botones">
              <a className="boton boton-tapa" href="#cuaderno">
                {PORTADA.botones[0]}
              </a>
              <a className="boton boton-claro" href="#recursos">
                {PORTADA.botones[1]}
              </a>
            </div>
          </div>
          <Hoy c={c} hoy={hoy} abrir={abrir} />
        </section>

        <section className="seccion intro" aria-labelledby="intro-titulo">
          <div className="intro-cabeza">
            <h2 id="intro-titulo">{INTRO.titulo}</h2>
            <p>{INTRO.subtitulo}</p>
          </div>
          <div className="intro-cuerpo">
            <div>
              <h3>{INTRO.pregunta}</h3>
              <p>{INTRO.parrafos[0]}</p>
              <ul>
                {INTRO.rasgos.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p>{INTRO.parrafos[1]}</p>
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
          </div>
        </section>

        <section id="cuaderno" className="seccion cuaderno" aria-labelledby="cuaderno-titulo">
          <div className="cuaderno-cabeza">
            <h2 id="cuaderno-titulo">{PLAN.titulo}</h2>
            <p>{PLAN.subtitulo}</p>
          </div>
          <div className="cuaderno-abierto">
            <Indice c={c} dia={dia} hoy={hoyEnPlan} abrir={abrir} />
            <Hoja key={dia} c={c} dia={dia} hoy={hoyEnPlan} abrir={abrir} />
          </div>
          <Herramientas c={c} imprimir={imprimir} />
        </section>

        <section id="recursos" className="seccion recursos" aria-labelledby="recursos-titulo">
          <h2 id="recursos-titulo">{RECURSOS.titulo}</h2>
          <p>{RECURSOS.subtitulo}</p>
          <dl>
            {RECURSOS.items.map((r, i) => (
              <div key={r.titulo}>
                <dt>{i === 1 ? <a href="#cuaderno">{r.titulo}</a> : r.titulo}</dt>
                <dd>{r.texto}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="seccion cierre">
          <h2>{CIERRE.titulo}</h2>
          <p>{CIERRE.texto}</p>
          <div className="cierre-botones">
            <button type="button" className="boton boton-tapa" onClick={() => abrir(1)}>
              {CIERRE.boton}
            </button>
            <a className="boton boton-claro" href={LECTURA_ANUAL}>
              <ArrowLeft aria-hidden /> {CIERRE.volver}
            </a>
          </div>
        </section>
      </main>
      <Impresion modo={modo} diario={c.diario} />
      <PieContenido />
    </>
  )
}
