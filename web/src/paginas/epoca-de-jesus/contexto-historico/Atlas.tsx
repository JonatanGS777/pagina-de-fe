import { useId, useState, type CSSProperties } from 'react'
import { CIUDADES, GOBIERNOS, MOMENTOS, REGIONES, gobernantesDe, type IdRegion } from './datos'

/** Rosa de los vientos con la N arriba. */
function Rosa() {
  return (
    <g transform="translate(60 520)" aria-hidden="true">
      <circle r="17" fill="none" stroke="#9c7a3f" strokeWidth="0.8" />
      <path d="M0,-22 L4,0 L0,22 L-4,0 Z" fill="#9c7a3f" opacity="0.85" />
      <path d="M-22,0 L0,-3 L22,0 L0,3 Z" fill="#9c7a3f" opacity="0.45" />
      <text y="-27" textAnchor="middle" className="rosa-n">
        N
      </text>
    </g>
  )
}

export function Atlas() {
  const [indice, setIndice] = useState(MOMENTOS.length - 1)
  const [region, setRegion] = useState<IdRegion | null>(null)
  const idRegla = useId()
  const momento = MOMENTOS[indice]
  const gobernantes = gobernantesDe(momento)
  const elegida = REGIONES.find((r) => r.id === region)

  return (
    <section className="atlas" aria-labelledby="titulo-atlas">
      <header className="atlas-cabecera">
        <h2 id="titulo-atlas">Palestina, año por año</h2>
        <p>Mueve la regla del tiempo para ver quién gobernaba cada región. Toca una región para leer sobre ella.</p>
      </header>

      <div className="atlas-mesa">
        <div className="columna-mapa">
        <figure className="carta">
          <svg viewBox="0 0 400 560" role="group" aria-label="Mapa de Palestina en tiempos de Jesús">
            <defs>
              <pattern id="olas" width="14" height="8" patternUnits="userSpaceOnUse">
                <path d="M0,4 q3.5,-3 7,0 t7,0" fill="none" stroke="#7e9693" strokeWidth="0.7" opacity="0.6" />
              </pattern>
              <pattern id="trama" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#fffdf6" strokeWidth="1.4" opacity="0.45" />
              </pattern>
            </defs>

            {/* Mar Mediterráneo */}
            <path d="M0,0 L132,0 L120,62 L114,150 L102,196 L96,250 L110,308 L92,360 L84,436 L112,524 L100,560 L0,560 Z" className="mar" />
            <path d="M0,0 L132,0 L120,62 L114,150 L102,196 L96,250 L110,308 L92,360 L84,436 L112,524 L100,560 L0,560 Z" fill="url(#olas)" />
            <text x="40" y="300" className="nombre-mar" transform="rotate(-90 40 300)">
              Mar Grande
            </text>

            {REGIONES.map((r) => {
              const gobierno = GOBIERNOS[momento.gobierno[r.id]]
              const activa = region === r.id
              return (
                <g key={r.id} className={`region${activa ? ' activa' : ''}`}>
                  <path
                    d={r.forma}
                    style={{ fill: gobierno.color }}
                    className="region-forma"
                    role="button"
                    tabIndex={0}
                    aria-pressed={activa}
                    aria-label={`${r.nombre}: ${gobierno.nombre}`}
                    onClick={() => setRegion(activa ? null : r.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setRegion(activa ? null : r.id)
                      }
                    }}
                  />
                  {momento.gobierno[r.id] === 'ciudades' && <path d={r.forma} fill="url(#trama)" pointerEvents="none" />}
                  <text x={r.etiqueta[0]} y={r.etiqueta[1]} className="region-nombre" textAnchor="middle">
                    {r.nombre === 'Iturea y Traconítida' ? (
                      <>
                        <tspan x={r.etiqueta[0]}>Iturea y</tspan>
                        <tspan x={r.etiqueta[0]} dy="13">
                          Traconítida
                        </tspan>
                      </>
                    ) : (
                      r.nombre
                    )}
                  </text>
                </g>
              )
            })}

            {/* Jordán, Mar de Galilea y Mar Muerto */}
            <path d="M262,22 C256,60 266,96 252,128 M254,178 C246,220 270,250 258,290 C250,330 270,360 262,392" className="rio" />
            <ellipse cx="250" cy="152" rx="11" ry="24" className="lago" />
            <ellipse cx="266" cy="446" rx="14" ry="52" className="lago" />
            <text x="276" y="162" className="nombre-agua">
              Mar de Galilea
            </text>
            <text x="286" y="490" className="nombre-agua">
              Mar Muerto
            </text>
            <text x="262" y="330" className="nombre-agua nombre-rio" transform="rotate(84 262 330)">
              Jordán
            </text>

            {CIUDADES.map((c) => (
              <g key={c.nombre} className="ciudad" aria-hidden="true">
                <circle cx={c.x} cy={c.y} r="3.2" />
                <text x={c.lado === 'izq' ? c.x - 6 : c.x + 6} y={c.y + 3.5} textAnchor={c.lado === 'izq' ? 'end' : 'start'}>
                  {c.nombre}
                </text>
              </g>
            ))}

            <Rosa />
          </svg>
          <figcaption className="leyenda">
            {gobernantes.map((g) => (
              <span key={g.id} className="leyenda-item">
                <i style={{ background: g.color }} className={g.id === 'ciudades' ? 'rayada' : undefined} />
                {g.nombre}
              </span>
            ))}
          </figcaption>
        </figure>
        <div className="regla">
          <label htmlFor={idRegla} className="regla-titulo">
            Regla del tiempo
          </label>
          <input
            id={idRegla}
            type="range"
            min={0}
            max={MOMENTOS.length - 1}
            step={1}
            value={indice}
            onChange={(e) => setIndice(Number(e.target.value))}
            aria-valuetext={`${momento.etiqueta}: ${momento.titulo}`}
            style={{ '--avance': `${(indice / (MOMENTOS.length - 1)) * 100}%` } as CSSProperties}
          />
          <ol className="regla-marcas">
            {MOMENTOS.map((m, i) => (
              <li key={m.etiqueta}>
                <button
                  type="button"
                  className={i === indice ? 'actual' : undefined}
                  aria-current={i === indice ? 'step' : undefined}
                  onClick={() => setIndice(i)}
                >
                  {m.etiqueta}
                </button>
              </li>
            ))}
          </ol>
        </div>
        </div>

        <div className="cuaderno" aria-live="polite">
          <p className="cuaderno-anio">{momento.etiqueta}</p>
          <h3>{momento.titulo}</h3>
          <p>{momento.texto}</p>
          <p className="cuaderno-fuente">
            Fuente: {momento.fuente.autor}
            {momento.fuente.obra && (
              <>
                , <em>{momento.fuente.obra}</em>
              </>
            )}
            {momento.fuente.cita && <> {momento.fuente.cita}</>}
          </p>

          <h4>Quién gobierna</h4>
          <ul className="gobernantes">
            {gobernantes.map((g) => (
              <li key={g.id}>
                <i style={{ background: g.color }} className={g.id === 'ciudades' ? 'rayada' : undefined} aria-hidden="true" />
                <span>
                  <strong>{g.nombre}</strong>, {g.titulo}
                  <small>{g.regiones.join(', ')}</small>
                </span>
              </li>
            ))}
          </ul>

          {elegida ? (
            <div className="ficha-region">
              <h4>{elegida.nombre}</h4>
              <p>{elegida.descripcion}</p>
              <button type="button" onClick={() => setRegion(null)}>
                Cerrar
              </button>
            </div>
          ) : (
            <p className="pista">Toca una región del mapa para leer sobre ella.</p>
          )}
        </div>
      </div>

    </section>
  )
}
