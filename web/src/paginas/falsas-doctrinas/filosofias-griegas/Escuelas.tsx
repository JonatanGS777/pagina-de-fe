import { ArrowLeft, ArrowRight, Brain, Scale, Star, Wine, type LucideIcon } from 'lucide-react'
import { ESCUELAS } from './datos'
import { Texto, teclasPestanas } from './Marcado'

export const ICONO: Record<string, LucideIcon> = {
  platonismo: Brain,
  neoplatonismo: Star,
  epicureismo: Wine,
  estoicismo: Scale,
}

/** Las cuatro escuelas como pestañas: una a la vez, con su imagen, su texto y el pasaje bíblico. */
export function Escuelas({ elegida, elegir }: { elegida: number; elegir: (i: number) => void }) {
  const e = ESCUELAS[elegida]
  const Icono = ICONO[e.id]

  return (
    <div className="escuelas">
      <div className="escuelas-pestanas" role="tablist" aria-label="Escuelas filosóficas">
        {ESCUELAS.map((x, i) => {
          const I = ICONO[x.id]
          return (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`pestana-${x.id}`}
              aria-selected={i === elegida}
              aria-controls="escuela-panel"
              tabIndex={i === elegida ? 0 : -1}
              onClick={() => elegir(i)}
              onKeyDown={(ev) => teclasPestanas(ev, i, ESCUELAS.length, elegir)}
            >
              <I aria-hidden />
              <span className="pestana-nombre">{x.nombre}</span>
              <span className="pestana-fundador">{x.fundador}</span>
            </button>
          )
        })}
      </div>

      <article className="escuela" role="tabpanel" id="escuela-panel" aria-labelledby={`pestana-${e.id}`} key={e.id}>
        <div className="escuela-imagen">
          <div className="sello" aria-hidden="true">
            <Icono />
          </div>
          <img src={e.imagen} alt={e.nombre} width={960} height={640} />
        </div>
        <div className="escuela-texto">
          <h3>{e.nombre}</h3>
          <p className="escuela-lema">{e.lema}</p>
          {e.parrafos.map((p, i) => (
            <p key={i}>
              <Texto texto={p} />
            </p>
          ))}
          <blockquote className="verso">
            <p>
              <Texto texto={e.verso.texto} />
            </p>
            <cite>{e.verso.cita}</cite>
          </blockquote>
          <p className="escuela-comentario">
            <Texto texto={e.comentario} />
          </p>
          <div className="escuela-pasos">
            {elegida > 0 && (
              <button type="button" onClick={() => elegir(elegida - 1)}>
                <ArrowLeft aria-hidden /> {ESCUELAS[elegida - 1].nombre}
              </button>
            )}
            {elegida < ESCUELAS.length - 1 && (
              <button type="button" className="siguiente" onClick={() => elegir(elegida + 1)}>
                {ESCUELAS[elegida + 1].nombre} <ArrowRight aria-hidden />
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
