import { useDeferredValue, useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { AVISO, GRUPOS, INFO_TITULO, LEMA, OBSERVACIONES, TITULO } from './contenido'
import { buscar, LETRAS, letraDe } from './consulta'
import { Negritas, Resaltado } from './Resaltado'
import { PieContenido } from '@/compartido/PieContenido'

/** Sectas anticristianas como obra de consulta: índice, buscador y entradas de diccionario. */
export function Pagina() {
  const [busqueda, setBusqueda] = useState('')
  const [abiertas, setAbiertas] = useState<Set<string>>(new Set())
  const diferida = useDeferredValue(busqueda)
  const hallazgos = buscar(diferida)
  const buscando = diferida.trim().length > 0
  const todasAbiertas = abiertas.size === GRUPOS.length

  const alternar = (id: string, abierta: boolean) =>
    setAbiertas((a) => {
      const nuevas = new Set(a)
      if (abierta) nuevas.add(id)
      else nuevas.delete(id)
      return nuevas
    })

  const letrasConEntradas = new Set(hallazgos.map((h) => letraDe(h.grupo)))

  return (
    <>
      <EncabezadoSitio actual="/page/Falsas Doctrinas/sectas-anticristianas.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <p className="portada-seccion">Falsas doctrinas</p>
        <h1 id="titulo-portada">{TITULO}</h1>
        <p className="portada-lema">{LEMA}</p>
        <p className="portada-aviso">{AVISO}</p>
      </section>

      <div className="consulta">
        <div className="buscador" role="search">
          <label htmlFor="buscar" className="buscador-etiqueta">
            Buscar en las {GRUPOS.length} entradas
          </label>
          <div className="buscador-caja">
            <Search aria-hidden />
            <input
              id="buscar"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Grupo, fundador, año o enseñanza"
              autoComplete="off"
            />
            {busqueda && (
              <button
                type="button"
                className="buscador-borrar"
                onClick={() => setBusqueda('')}
                aria-label="Borrar la búsqueda"
              >
                <X aria-hidden />
              </button>
            )}
          </div>
          <p className="buscador-cuenta" aria-live="polite">
            {buscando
              ? `${hallazgos.length} de ${GRUPOS.length} ${hallazgos.length === 1 ? 'entrada' : 'entradas'}`
              : `${GRUPOS.length} entradas, de la C a la U`}
          </p>
        </div>

        <div className="obra">
          <aside className="indice" aria-label="Índice">
            <h2>Índice</h2>
            <ol>
              {hallazgos.map(({ grupo }) => (
                <li key={grupo.id}>
                  <a href={`#${grupo.id}`}>{grupo.nombre}</a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="entradas">
            {hallazgos.length === 0 && (
              <p className="sin-resultados">
                Ningún grupo nombra «{diferida.trim()}». Prueba con otra palabra o{' '}
                <button type="button" onClick={() => setBusqueda('')}>
                  vuelve a ver las 15 entradas
                </button>
                .
              </p>
            )}
            {hallazgos.length > 0 && (
              <button
                type="button"
                className="abrir-todas"
                onClick={() => setAbiertas(todasAbiertas ? new Set() : new Set(GRUPOS.map((g) => g.id)))}
              >
                {todasAbiertas ? 'Cerrar' : 'Abrir'} toda la información adicional
              </button>
            )}

            {hallazgos.map(({ grupo, enInfo }, i) => {
              const letra = letraDe(grupo)
              const primeraDeSuLetra = i === 0 || letraDe(hallazgos[i - 1].grupo) !== letra
              const abierta = abiertas.has(grupo.id) || (buscando && enInfo)
              return (
                <article key={grupo.id} id={grupo.id} className="entrada" aria-labelledby={`nombre-${grupo.id}`}>
                  {primeraDeSuLetra && (
                    <p className="entrada-letra" id={`letra-${letra}`} aria-hidden>
                      {letra}
                    </p>
                  )}
                  <h2 id={`nombre-${grupo.id}`} className="entrada-nombre">
                    <Resaltado texto={grupo.nombre} busqueda={diferida} />
                  </h2>
                  <ol className="entrada-puntos">
                    {grupo.puntos.map((p) => (
                      <li key={p}>
                        <Resaltado texto={p} busqueda={diferida} />
                      </li>
                    ))}
                  </ol>
                  <details open={abierta} onToggle={(e) => alternar(grupo.id, e.currentTarget.open)}>
                    <summary>
                      <ChevronDown aria-hidden />
                      {INFO_TITULO}
                    </summary>
                    <p>
                      <Resaltado texto={grupo.info} busqueda={diferida} />
                    </p>
                  </details>
                </article>
              )
            })}
          </div>

          {/* Uñero: las letras al borde, como en un diccionario impreso. */}
          <div className="unero" role="navigation" aria-label="Letras">
            {LETRAS.map((l) =>
              letrasConEntradas.has(l) ? (
                <a key={l} href={`#letra-${l}`}>
                  {l}
                </a>
              ) : (
                <span key={l} aria-hidden>
                  {l}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      <section className="observaciones" aria-labelledby="titulo-observaciones">
        <h2 id="titulo-observaciones">{OBSERVACIONES.titulo}</h2>
        <ol className="solas">
          {OBSERVACIONES.solas.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <ul className="observaciones-puntos">
          {OBSERVACIONES.puntos.map((p) => (
            <li key={p}>
              <Negritas texto={p} />
            </li>
          ))}
        </ul>
      </section>

      <PieContenido />
    </>
  )
}
