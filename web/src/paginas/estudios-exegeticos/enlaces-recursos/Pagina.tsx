import { useState } from 'react'
import { BookOpen, Clock, FileText, GraduationCap, Languages, Library, Send } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { GRUPOS, MENSAJE, PORTADA, TELEGRAM, type Canal } from './contenido'
import { canalesDe, cuantos, inclinacion, type Filtro } from './tablon'

// Íconos de los cuatro tipos de material (en la página vieja eran SVG sueltos).
const ICONO_RASGO = [FileText, BookOpen, GraduationCap, Languages]

function Aviso({ c, grupo, n }: { c: Canal; grupo: string; n: number }) {
  return (
    <li className={`aviso aviso-${grupo}`} style={{ rotate: `${inclinacion(n)}deg` }}>
      <span className="chincheta" aria-hidden />
      <h4>{c.nombre}</h4>
      <p>{c.texto}</p>
      <ul className="aviso-datos">
        {c.datos.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      {c.url ? (
        <a href={c.url} target="_blank" rel="noopener noreferrer" className="aviso-unirse">
          <Send aria-hidden />
          {c.boton}
          <span className="solo-lector"> (Telegram, se abre en otra pestaña)</span>
        </a>
      ) : (
        <p className="aviso-pronto">
          <Clock aria-hidden />
          {c.boton}
        </p>
      )}
    </li>
  )
}

/** Enlaces y recursos como el tablón de anuncios de la entrada de una iglesia. */
export function Pagina() {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  let n = 0

  return (
    <>
      <EncabezadoSitio actual="/page/Estudios Exegéticos/enlaces-recursos.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <h1 id="titulo-portada">{PORTADA.titulo}</h1>
        <p className="portada-intro">{PORTADA.texto}</p>
        <figure className="letrero">
          <blockquote>{PORTADA.cita.texto}</blockquote>
          <figcaption>{PORTADA.cita.ref}</figcaption>
        </figure>
      </section>

      <main className="marco">
        <div className="corcho">
          <article className="hoja-principal" aria-labelledby="titulo-mensaje">
            <span className="chincheta chincheta-izq" aria-hidden />
            <span className="chincheta chincheta-der" aria-hidden />
            <h2 id="titulo-mensaje">{MENSAJE.titulo}</h2>
            <p className="hoja-texto">{MENSAJE.texto}</p>
            <figure className="ficha-versiculo">
              <blockquote>{MENSAJE.versiculo.texto}</blockquote>
              <figcaption>{MENSAJE.versiculo.ref}</figcaption>
            </figure>
          </article>

          <section className="telegram" aria-labelledby="titulo-telegram">
            <div className="hoja-telegram">
              <span className="chincheta" aria-hidden />
              <h2 id="titulo-telegram">{TELEGRAM.titulo}</h2>
              <p className="telegram-intro">{TELEGRAM.texto}</p>
              <h3>{TELEGRAM.subtitulo}</h3>
              {TELEGRAM.parrafos.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <ul className="telegram-rasgos">
                {TELEGRAM.rasgos.map((r, i) => {
                  const Icono = ICONO_RASGO[i]
                  return (
                    <li key={r}>
                      <Icono aria-hidden />
                      {r}
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="filtros" role="group" aria-label="Mostrar">
              <button type="button" aria-pressed={filtro === 'todos'} onClick={() => setFiltro('todos')}>
                <Library aria-hidden />
                Todos <span className="cuenta">{cuantos('todos')}</span>
              </button>
              {GRUPOS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`filtro-${g.id}`}
                  aria-pressed={filtro === g.id}
                  onClick={() => setFiltro(g.id)}
                >
                  <span className="punto" aria-hidden />
                  {g.titulo} <span className="cuenta">{cuantos(g.id)}</span>
                </button>
              ))}
            </div>

            {canalesDe(filtro).map(({ grupo, canales }) => (
              <section key={grupo.id} className="grupo" aria-labelledby={`grupo-${grupo.id}`}>
                <h3 id={`grupo-${grupo.id}`} className={`grupo-titulo grupo-${grupo.id}`}>
                  {grupo.titulo}
                </h3>
                <ul className="avisos">
                  {canales.map((c) => (
                    <Aviso key={c.nombre} c={c} grupo={grupo.id} n={n++} />
                  ))}
                </ul>
              </section>
            ))}
          </section>
        </div>
      </main>

      <PieContenido />
    </>
  )
}
