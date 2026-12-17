import { useDeferredValue, useState } from 'react'
import { BookA, ExternalLink, Languages, ScrollText, Search, X } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { GRUPOS, NOMBRE_IDIOMA, ORIGINALES, PESTANAS, PORTADA, VER_DETALLES, VERSICULO, type Idioma } from './contenido'
import { buscar, cuantas, IDIOMAS, type Consulta, type Ficha } from './fichero'

// Íconos de las tres lenguas originales (en la página vieja eran SVG sueltos).
const ICONO_ORIGINAL = [ScrollText, Languages, BookA]

function Tarjeta({ f }: { f: Ficha }) {
  return (
    <li className="ficha">
      <h3>{f.titulo}</h3>
      <p className="ficha-autor">{f.autor}</p>
      <p className="ficha-texto">{f.texto}</p>
      <div className="ficha-pie">
        <ul className="ficha-idiomas" aria-label="Idiomas">
          {f.idiomas.map((i) => (
            <li key={i} className={`idioma idioma-${i}`}>
              {NOMBRE_IDIOMA[i]}
            </li>
          ))}
        </ul>
        <a href={f.url} target="_blank" rel="noopener noreferrer">
          {VER_DETALLES}
          <ExternalLink aria-hidden />
          <span className="solo-lector"> de {f.titulo} (se abre en otra pestaña)</span>
        </a>
      </div>
      <span className="ficha-perforacion" aria-hidden />
    </li>
  )
}

/** Diccionarios y comentarios como el fichero de una biblioteca: buscar, filtrar y abrir cada ficha. */
export function Pagina() {
  const [texto, setTexto] = useState('')
  const [tipo, setTipo] = useState('todos')
  const [idioma, setIdioma] = useState<Idioma | 'todos'>('todos')
  const consulta: Consulta = { texto: useDeferredValue(texto), tipo, idioma }
  const fichas = buscar(consulta)
  const hayFiltro = texto.trim() !== '' || tipo !== 'todos' || idioma !== 'todos'

  const limpiar = () => {
    setTexto('')
    setTipo('todos')
    setIdioma('todos')
  }

  return (
    <>
      <EncabezadoSitio actual="/page/Estudios Exegéticos/diccionarios-comentarios.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <p className="portada-seccion">Estudios exegéticos</p>
          <h1 id="titulo-portada">{PORTADA.titulo}</h1>
          <p className="portada-intro">{PORTADA.intro}</p>
        </div>
      </section>

      <main>
        <section className="fichero" aria-label="Fichero">
          <div className="cajon">
            <div className="cajon-buscar" role="search">
              <label htmlFor="buscar">Buscar por título, autor o tema</label>
              <div className="cajon-caja">
                <Search aria-hidden />
                <input
                  id="buscar"
                  type="search"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  placeholder="Vine, arqueología…"
                  autoComplete="off"
                />
                {texto && (
                  <button type="button" onClick={() => setTexto('')} aria-label="Borrar la búsqueda">
                    <X aria-hidden />
                  </button>
                )}
              </div>
            </div>

            <div className="cajon-filtros">
              <div role="group" aria-label="Tipo">
                <button type="button" aria-pressed={tipo === 'todos'} onClick={() => setTipo('todos')}>
                  Todos <span className="cuenta">{cuantas(consulta, { tipo: 'todos' })}</span>
                </button>
                {GRUPOS.map((g, i) => (
                  <button key={g.id} type="button" aria-pressed={tipo === g.id} onClick={() => setTipo(g.id)}>
                    {PESTANAS[i]} <span className="cuenta">{cuantas(consulta, { tipo: g.id })}</span>
                  </button>
                ))}
              </div>
              <div role="group" aria-label="Idioma original">
                {IDIOMAS.map((i) => (
                  <button
                    key={i}
                    type="button"
                    className={`idioma-filtro idioma-${i}`}
                    aria-pressed={idioma === i}
                    onClick={() => setIdioma(idioma === i ? 'todos' : i)}
                  >
                    {NOMBRE_IDIOMA[i]} <span className="cuenta">{cuantas(consulta, { idioma: i })}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="cajon-cuenta" aria-live="polite">
              {fichas.length === 1 ? '1 ficha' : `${fichas.length} fichas`}
              {hayFiltro && (
                <button type="button" onClick={limpiar}>
                  Ver las 30
                </button>
              )}
            </p>
          </div>

          {fichas.length === 0 && (
            <p className="vacio">
              Ninguna ficha coincide. Prueba con otra palabra o{' '}
              <button type="button" onClick={limpiar}>
                vuelve a ver las 30
              </button>
              .
            </p>
          )}

          {GRUPOS.map((g) => {
            const delGrupo = fichas.filter((f) => f.tipo === g.id)
            if (!delGrupo.length) return null
            return (
              <section key={g.id} className="grupo" aria-labelledby={`titulo-${g.id}`}>
                <div className="grupo-encabezado">
                  <h2 id={`titulo-${g.id}`}>{g.titulo}</h2>
                  <p>{g.intro}</p>
                </div>
                <ul className="fichas">
                  {delGrupo.map((f) => (
                    <Tarjeta key={f.id} f={f} />
                  ))}
                </ul>
              </section>
            )
          })}
        </section>

        <section className="originales" aria-labelledby="titulo-originales">
          <div className="grupo-encabezado">
            <h2 id="titulo-originales">{ORIGINALES.titulo}</h2>
            <p>{ORIGINALES.intro}</p>
          </div>
          <ul>
            {ORIGINALES.idiomas.map((o, i) => {
              const Icono = ICONO_ORIGINAL[i]
              return (
                <li key={o.titulo}>
                  <Icono aria-hidden />
                  <h3>{o.titulo}</h3>
                  <p>{o.texto}</p>
                  <a href={o.url} target="_blank" rel="noopener noreferrer">
                    {o.enlace}
                    <ExternalLink aria-hidden />
                    <span className="solo-lector"> de {o.titulo} (se abre en otra pestaña)</span>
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
      </main>

      <PieContenido />
    </>
  )
}
