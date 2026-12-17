import { useId, useRef, useState, type KeyboardEvent } from 'react'
import {
  Apple,
  Check,
  Columns3,
  Copy,
  Download,
  ExternalLink,
  Languages,
  Library,
  Monitor,
  Search,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import {
  APLICACIONES,
  CARACTERISTICAS,
  MODULOS,
  PASOS,
  PESTANAS_IDIOMA,
  PORTADA,
  PREGUNTAS,
  RECURSOS,
  SECCIONES,
  TABLA,
  VERSICULO,
} from './contenido'
import { cuantasSirven, DISPOSITIVOS, sirve, type Dispositivo } from './armeria'

const ICONO_DISPOSITIVO = { Windows: Monitor, Mac: Apple, Linux: Terminal, Android: Smartphone }
const ICONO_CARACTERISTICA = [Languages, Search, Library, Columns3]
const IDS = ['herramientas', 'instalacion', 'comparacion', 'caracteristicas', 'modulos', 'recursos', 'preguntas']

/** La espada del Espíritu, la misma de la página vieja, en grande. */
function Espada() {
  return (
    <svg className="espada" viewBox="0 0 130 260" aria-hidden>
      <defs>
        <linearGradient id="filo" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#37444f" />
          <stop offset="45%" stopColor="#a3b2be" />
          <stop offset="55%" stopColor="#a3b2be" />
          <stop offset="100%" stopColor="#37444f" />
        </linearGradient>
        <radialGradient id="brillo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c99a5f" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#c99a5f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="65" cy="55" r="60" fill="url(#brillo)" />
      <path d="M65,6 L80,150 L65,164 L50,150 Z" fill="url(#filo)" stroke="#241f1a" strokeWidth="1.5" />
      <line x1="65" y1="20" x2="65" y2="146" stroke="#241f1a" strokeWidth="1" opacity="0.4" />
      <path d="M30,158 Q65,148 100,158 L100,168 Q65,160 30,168 Z" fill="#a9793e" stroke="#241f1a" strokeWidth="1.5" />
      <rect x="58" y="168" width="14" height="60" rx="3" fill="#5c3d28" stroke="#241f1a" strokeWidth="1.5" />
      {[180, 194, 208, 222].map((y) => (
        <line key={y} x1="58" y1={y} x2="72" y2={y} stroke="#241f1a" strokeWidth="1" opacity="0.4" />
      ))}
      <ellipse cx="65" cy="240" rx="16" ry="12" fill="#a9793e" stroke="#241f1a" strokeWidth="1.5" />
      <circle cx="65" cy="240" r="5" fill="#7a2430" />
    </svg>
  )
}

function Encabezado({ i }: { i: number }) {
  return (
    <div className="parte-encabezado">
      <h2 id={`titulo-${IDS[i]}`}>{SECCIONES[i].titulo}</h2>
      <p>{SECCIONES[i].texto}</p>
    </div>
  )
}

function Codigo({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false)
  const copiar = () => {
    void navigator.clipboard?.writeText(texto).then(() => {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    })
  }
  return (
    <div className="codigo">
      <code>{texto}</code>
      <button type="button" onClick={copiar} aria-label={copiado ? 'Copiado' : 'Copiar el comando'}>
        {copiado ? <Check aria-hidden /> : <Copy aria-hidden />}
      </button>
    </div>
  )
}

function Modulos() {
  const [activa, setActiva] = useState(0)
  const botones = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()
  const teclas = (e: KeyboardEvent) => {
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    const n = (activa + paso + MODULOS.length) % MODULOS.length
    setActiva(n)
    botones.current[n]?.focus()
  }
  const m = MODULOS[activa]
  return (
    <div className="modulos">
      <div role="tablist" aria-label="Idioma" className="modulos-pestanas" onKeyDown={teclas}>
        {PESTANAS_IDIOMA.map((p, i) => (
          <button
            key={p}
            ref={(b) => {
              botones.current[i] = b
            }}
            role="tab"
            id={`${base}-p${i}`}
            aria-selected={i === activa}
            aria-controls={`${base}-c${i}`}
            tabIndex={i === activa ? 0 : -1}
            onClick={() => setActiva(i)}
          >
            {p}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-c${activa}`} aria-labelledby={`${base}-p${activa}`} className="modulos-panel">
        <h3>{m.titulo}</h3>
        <p>{m.intro}</p>
        <dl>
          {m.items.map((it) => (
            <div key={it.t}>
              <dt>{it.t}</dt>
              <dd>{it.d}</dd>
            </div>
          ))}
        </dl>
        <p className="modulos-cierre">{m.cierre}</p>
      </div>
    </div>
  )
}

/** Software bíblico como una armería: elige tu dispositivo y se resaltan las aplicaciones que te sirven. */
export function Pagina() {
  const [equipo, setEquipo] = useState<Dispositivo | null>(null)

  return (
    <>
      <EncabezadoSitio actual="/page/Estudios Exegéticos/software-biblico.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <p className="portada-cita">{PORTADA.cita}</p>
          <h1 id="titulo-portada">{PORTADA.titulo}</h1>
          <p className="portada-intro">{PORTADA.texto}</p>
        </div>
        <Espada />
      </section>

      <div role="navigation" aria-label="Partes de la página" className="indice">
        <ol>
          {SECCIONES.map((s, i) => (
            <li key={s.titulo}>
              <a href={`#${IDS[i]}`}>{s.titulo}</a>
            </li>
          ))}
        </ol>
      </div>

      <main>
        <section id={IDS[0]} className="parte" aria-labelledby={`titulo-${IDS[0]}`}>
          <Encabezado i={0} />

          <div className="equipo" role="group" aria-labelledby="pregunta-equipo">
            <p id="pregunta-equipo">¿Qué dispositivo tienes?</p>
            <div className="equipo-botones">
              {DISPOSITIVOS.map((d) => {
                const Icono = ICONO_DISPOSITIVO[d]
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={equipo === d}
                    onClick={() => setEquipo(equipo === d ? null : d)}
                  >
                    <Icono aria-hidden />
                    {d}
                  </button>
                )
              })}
              {equipo && (
                <button type="button" className="equipo-quitar" onClick={() => setEquipo(null)}>
                  <X aria-hidden />
                  Ver todas
                </button>
              )}
            </div>
            <p className="equipo-respuesta" aria-live="polite">
              {equipo &&
                (cuantasSirven(equipo) === 1
                  ? `1 aplicación sirve en ${equipo}.`
                  : `${cuantasSirven(equipo)} aplicaciones sirven en ${equipo}.`)}
            </p>
          </div>

          <ul className="armero">
            {APLICACIONES.map((a) => {
              const ok = sirve(a.nombre, equipo)
              return (
                <li key={a.nombre} className={ok ? 'arma' : 'arma arma-apagada'}>
                  <span className="arma-gancho" aria-hidden />
                  <h3>{a.nombre}</h3>
                  <p className="arma-sub">{a.sub}</p>
                  {equipo && (
                    <p className={ok ? 'arma-aviso arma-aviso-si' : 'arma-aviso'}>
                      {ok ? `Sirve en ${equipo}` : `No está para ${equipo}`}
                    </p>
                  )}
                  <ul className="arma-rasgos">
                    {a.rasgos.map((r) => (
                      <li key={r}>
                        <Check aria-hidden />
                        {r}
                      </li>
                    ))}
                  </ul>
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="boton">
                    <Download aria-hidden />
                    {a.boton}
                    <span className="solo-lector"> {a.nombre} (se abre en otra pestaña)</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <figure className="versiculo">
            <blockquote>{VERSICULO.texto}</blockquote>
            <figcaption>{VERSICULO.cita}</figcaption>
          </figure>
        </section>

        <section id={IDS[1]} className="parte" aria-labelledby={`titulo-${IDS[1]}`}>
          <Encabezado i={1} />
          <ol className="pasos">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span className="paso-numero" aria-hidden>
                  {i + 1}
                </span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
                {p.codigo && <Codigo texto={p.codigo} />}
              </li>
            ))}
          </ol>
        </section>

        <section id={IDS[2]} className="parte" aria-labelledby={`titulo-${IDS[2]}`}>
          <Encabezado i={2} />
          <div className="tabla-marco" tabIndex={0} role="region" aria-labelledby={`titulo-${IDS[2]}`}>
            <table className="tabla">
              <thead>
                <tr>
                  {TABLA.encabezado.map((h, i) => (
                    <th
                      key={h}
                      scope="col"
                      className={i > 0 && equipo ? (sirve(h, equipo) ? 'col-si' : 'col-no') : undefined}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TABLA.filas.map((f) => (
                  <tr key={f[0]}>
                    {f.map((celda, i) =>
                      i === 0 ? (
                        <th key={i} scope="row">
                          {celda}
                        </th>
                      ) : (
                        <td
                          key={i}
                          className={equipo ? (sirve(TABLA.encabezado[i], equipo) ? 'col-si' : 'col-no') : undefined}
                        >
                          {celda}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="tabla-movil" aria-label={SECCIONES[2].titulo}>
            {TABLA.encabezado.slice(1).map((app, j) => (
              <li key={app} className={equipo ? (sirve(app, equipo) ? 'col-si' : 'col-no') : undefined}>
                <h3>{app}</h3>
                <dl>
                  {TABLA.filas.map((f) => (
                    <div key={f[0]}>
                      <dt>{f[0]}</dt>
                      <dd>{f[j + 1]}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          {equipo && <p className="tabla-nota">Resaltadas, las que sirven en {equipo}.</p>}
        </section>

        <section id={IDS[3]} className="parte" aria-labelledby={`titulo-${IDS[3]}`}>
          <Encabezado i={3} />
          <ul className="rasgos">
            {CARACTERISTICAS.map((c, i) => {
              const Icono = ICONO_CARACTERISTICA[i]
              return (
                <li key={c.titulo}>
                  <Icono aria-hidden />
                  <h3>{c.titulo}</h3>
                  <p>{c.texto}</p>
                </li>
              )
            })}
          </ul>
        </section>

        <section id={IDS[4]} className="parte" aria-labelledby={`titulo-${IDS[4]}`}>
          <Encabezado i={4} />
          <Modulos />
        </section>

        <section id={IDS[5]} className="parte" aria-labelledby={`titulo-${IDS[5]}`}>
          <Encabezado i={5} />
          <ul className="recursos">
            {RECURSOS.map((r) => (
              <li key={r.titulo}>
                <p className="recurso-tipo">{r.tipo}</p>
                <h3>{r.titulo}</h3>
                <p>{r.texto}</p>
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  {r.boton}
                  <ExternalLink aria-hidden />
                  <span className="solo-lector"> (se abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id={IDS[6]} className="parte" aria-labelledby={`titulo-${IDS[6]}`}>
          <Encabezado i={6} />
          <div className="preguntas">
            {PREGUNTAS.map((p) => (
              <details key={p.p}>
                <summary>{p.p}</summary>
                <p>{p.r}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <PieContenido />
    </>
  )
}
