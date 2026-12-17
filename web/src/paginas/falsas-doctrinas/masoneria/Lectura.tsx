import { FUENTE, INTRODUCCION, SECCIONES } from './contenido'
import { tramos, type Orden } from './texto'
import { Texto } from './Marcado'

// La línea de la fuente usa un guion largo; se muestra como autor y obra por separado.
const [AUTOR, OBRA] = FUENTE.replace(/^Fuente:\s*/, '')
  .replace(/\.$/, '')
  .split(/\s*—\s*/)

/** El texto completo de la página, con la orden elegida resaltada. */
export function Lectura({ elegida }: { elegida: Orden | null }) {
  const menciona = (texto: string) => (elegida && tramos(texto, elegida).length > 0 ? 'menciona' : undefined)

  return (
    <article className="lectura">
      <div className="lectura-intro">
        {INTRODUCCION.map((t, i) => (
          <p key={i} id={`p-introduccion-${i}`} className={menciona(t)}>
            <Texto texto={t} orden={elegida} />
          </p>
        ))}
      </div>

      {SECCIONES.map((s) => (
        <section key={s.id} className="seccion" aria-labelledby={s.id}>
          <div className="seccion-cabeza">
            <span className="seccion-numero" aria-hidden>
              {s.numero}
            </span>
            <h2 id={s.id}>{s.titulo}</h2>
          </div>
          {s.bloques.map((b, i) =>
            b.tipo === 'cita' ? (
              <blockquote key={i} id={`p-${s.id}-${i}`} className={menciona(b.texto)}>
                <p>
                  <Texto texto={b.texto} orden={elegida} />
                </p>
              </blockquote>
            ) : (
              <p key={i} id={`p-${s.id}-${i}`} className={menciona(b.texto)}>
                <Texto texto={b.texto} orden={elegida} />
              </p>
            ),
          )}
        </section>
      ))}

      <p className="fuente">
        <span>Fuente</span> {AUTOR}, <cite>{OBRA}</cite>
      </p>
    </article>
  )
}
