import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import {
  BookOpen,
  CalendarDays,
  Church,
  ExternalLink,
  HandCoins,
  KeyRound,
  MapPin,
  Sprout,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { ALERTA, BIBLIA, DISCERNIR, HISTORICOS, LEER_MAS, OTROS, PORTADA, VERSICULO } from './contenido'
import { cuantos, FILTROS, filtrar, fotoDe, RETRATOS, retratoPorId, type Filtro } from './datos'

// Los íconos que tenía cada señal en la página vieja, ahora de Lucide.
const ICONOS: Record<string, LucideIcon> = {
  'fa-book-open': BookOpen,
  'fa-cross': Church,
  'fa-hand-holding-usd': HandCoins,
  'fa-users': Users,
  'fa-unlock-alt': KeyRound,
  'fa-seedling': Sprout,
}

const INDICE = [
  ['biblia', 'La Biblia'],
  ['senales', 'Señales'],
  ['retratos', 'Retratos'],
  ['otros', 'Otros maestros'],
] as const

function retratoDelHash(): string | null {
  return new URLSearchParams(window.location.hash.slice(1)).get('retrato')
}

/** Pseudoprofetas como «piedra de toque»: las señales de la Escritura son la prueba. */
export function Pagina() {
  const [retratoId, setRetratoId] = useState(() => retratoPorId(retratoDelHash()).id)
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const pestanas = useRef<(HTMLButtonElement | null)[]>([])
  const retrato = retratoPorId(retratoId)

  useEffect(() => {
    const alCambiar = () => {
      const id = retratoDelHash()
      if (id) setRetratoId(retratoPorId(id).id)
    }
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const elegir = (id: string) => {
    setRetratoId(id)
    history.replaceState(null, '', `#retrato=${id}`)
  }

  const conTeclas = (e: KeyboardEvent, i: number) => {
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    e.preventDefault()
    const j = (i + paso + RETRATOS.length) % RETRATOS.length
    elegir(RETRATOS[j].id)
    pestanas.current[j]?.focus()
  }

  return (
    <>
      <EncabezadoSitio actual="/page/Falsas Doctrinas/pseudoprofetas.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <p className="portada-seccion">Falsas doctrinas</p>
          <h1 id="titulo-portada">{PORTADA.titulo}</h1>
          <p className="portada-intro">{PORTADA.intro}</p>
        </div>
      </section>

      <div className="indice" role="navigation" aria-label="En esta página">
        {INDICE.map(([id, nombre]) => (
          <a key={id} href={`#${id}`}>
            {nombre}
          </a>
        ))}
      </div>

      <main>
        <section id="biblia" className="biblia" aria-labelledby="titulo-biblia">
          <div className="encabezado">
            <h2 id="titulo-biblia">{BIBLIA.titulo}</h2>
            <p>{BIBLIA.intro}</p>
          </div>
          <ol className="pasajes">
            {BIBLIA.pasos.map((p) => (
              <li key={p.etapa}>
                <p className="pasaje-etapa">{p.etapa}</p>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="senales" className="piedra" aria-labelledby="titulo-alerta">
          <div className="piedra-arriba">
            <div className="piedra-alerta">
              <h2 id="titulo-alerta">{ALERTA.titulo}</h2>
              <p>{ALERTA.texto}</p>
              <a className="piedra-boton" href="#discernimiento">
                {ALERTA.boton}
              </a>
            </div>
            <figure className="piedra-versiculo">
              <blockquote>{VERSICULO.texto}</blockquote>
              <figcaption>{VERSICULO.cita}</figcaption>
            </figure>
          </div>

          <div id="discernimiento" className="piedra-prueba">
            <div className="encabezado">
              <h2>{DISCERNIR.titulo}</h2>
              <p>{DISCERNIR.intro}</p>
            </div>
            <ul className="vetas">
              {DISCERNIR.senales.map((s) => {
                const Icono = ICONOS[s.icono] ?? BookOpen
                return (
                  <li key={s.titulo} className="veta">
                    <span className="veta-raya" aria-hidden />
                    <h3>
                      <Icono aria-hidden />
                      {s.titulo}
                    </h3>
                    <p>{s.texto}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section id="retratos" className="retratos" aria-labelledby="titulo-retratos">
          <div className="encabezado">
            <h2 id="titulo-retratos">{HISTORICOS.titulo}</h2>
            <p>{HISTORICOS.intro}</p>
          </div>

          <div className="miniaturas" role="tablist" aria-label="Retratos">
            {RETRATOS.map((r, i) => (
              <button
                key={r.id}
                ref={(el) => {
                  pestanas.current[i] = el
                }}
                type="button"
                role="tab"
                id={`pestana-${r.id}`}
                aria-selected={r.id === retrato.id}
                aria-controls="ficha"
                tabIndex={r.id === retrato.id ? 0 : -1}
                onClick={() => elegir(r.id)}
                onKeyDown={(e) => conTeclas(e, i)}
              >
                <img src={fotoDe(r)} alt="" loading="lazy" decoding="async" />
                <span>{r.nombre}</span>
              </button>
            ))}
          </div>

          <article
            key={retrato.id}
            id="ficha"
            className="ficha"
            role="tabpanel"
            aria-labelledby={`pestana-${retrato.id}`}
          >
            <img className="ficha-foto" src={fotoDe(retrato)} alt={retrato.alt} decoding="async" />
            <div className="ficha-texto">
              <p className="ficha-epoca">{retrato.epoca}</p>
              <h3>{retrato.nombre}</h3>
              <p className="ficha-datos">
                <span>
                  <CalendarDays aria-hidden /> {retrato.fecha}
                </span>
                <span>
                  <MapPin aria-hidden /> {retrato.lugar}
                </span>
              </p>
              <p>{retrato.texto}</p>
              <a className="enlace" href={retrato.url} target="_blank" rel="noopener noreferrer">
                {LEER_MAS}
                <ExternalLink aria-hidden />
                <span className="solo-lector"> sobre {retrato.nombre} (se abre en otra pestaña)</span>
              </a>
            </div>
          </article>
        </section>

        <section id="otros" className="otros" aria-labelledby="titulo-otros">
          <div className="encabezado">
            <h2 id="titulo-otros">{OTROS.titulo}</h2>
            <p>{OTROS.intro}</p>
          </div>

          <div className="filtros" role="group" aria-label="Mostrar">
            {FILTROS.map((f) => (
              <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}>
                {f.nombre} <span className="filtros-cuenta">{cuantos(f.id)}</span>
              </button>
            ))}
          </div>

          <ul className="maestros" aria-live="polite">
            {filtrar(filtro).map((m) => (
              <li key={m.id} className="maestro">
                <h3>{m.nombre}</h3>
                <p className="maestro-datos">
                  <span>{m.periodo}</span>
                  <span>{m.movimiento}</span>
                </p>
                <ul>
                  {m.puntos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className={m.grave ? 'consecuencia consecuencia-grave' : 'consecuencia'}>{m.consecuencia}</p>
                <a className="enlace" href={m.url} target="_blank" rel="noopener noreferrer">
                  {LEER_MAS}
                  <ExternalLink aria-hidden />
                  <span className="solo-lector"> sobre {m.nombre} (se abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <PieContenido />
    </>
  )
}
