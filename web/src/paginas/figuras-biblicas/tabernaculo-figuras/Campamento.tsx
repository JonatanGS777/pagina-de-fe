import { useState } from 'react'
import { Footprints } from 'lucide-react'
import { CAMPAMENTOS, LEVITAS, type Lado } from './datos'

// Orientación de mapa: norte arriba y oriente a la derecha (la puerta del tabernáculo mira al oriente).
const LUGAR: Record<Lado, { x: number; y: number; vertical: boolean }> = {
  oriente: { x: 430, y: 250, vertical: true },
  occidente: { x: 70, y: 250, vertical: true },
  norte: { x: 250, y: 66, vertical: false },
  sur: { x: 250, y: 434, vertical: false },
}
const LEVITA: Record<Lado, { x: number; y: number }> = {
  oriente: { x: 350, y: 250 },
  occidente: { x: 150, y: 250 },
  norte: { x: 250, y: 150 },
  sur: { x: 250, y: 350 },
}

type Eleccion = { tipo: 'campamento'; lado: Lado } | { tipo: 'levitas'; lado: Lado } | { tipo: 'tabernaculo' }

/** «Una morada en medio del pueblo»: el campamento de Números 2 alrededor de la tienda. */
export function Campamento() {
  const [eleccion, setEleccion] = useState<Eleccion>({ tipo: 'tabernaculo' })

  const texto = (() => {
    if (eleccion.tipo === 'tabernaculo')
      return {
        titulo: 'El tabernáculo, en el centro',
        cuerpo:
          'Las doce tribus acampaban en cuatro grupos de tres, cada uno bajo un estandarte, y la tienda de reunión quedaba en medio de todos.',
        referencia: 'Números 2:2, 17',
      }
    if (eleccion.tipo === 'campamento') {
      const c = CAMPAMENTOS.find((x) => x.lado === eleccion.lado)!
      return {
        titulo: `Campamento de ${c.estandarte}, al ${c.lado}`,
        cuerpo: `Bajo el estandarte de ${c.estandarte} acampaban ${c.tribus.slice(0, -1).join(', ')} y ${c.tribus.at(-1)}.`,
        referencia: c.referencia,
      }
    }
    const l = LEVITAS.find((x) => x.lado === eleccion.lado)!
    return {
      titulo: `${l.nombre}, al ${l.lado}`,
      cuerpo:
        'Los levitas acampaban alrededor del tabernáculo, entre la tienda y las demás tribus, y cuidaban de su servicio.',
      referencia: l.referencia,
    }
  })()

  const activo = (e: Eleccion) => JSON.stringify(e) === JSON.stringify(eleccion)

  return (
    <section className="campamento" aria-labelledby="titulo-campamento">
      <div className="campamento-texto">
        <span className="section-index">Números 2</span>
        <h2 className="section-title" id="titulo-campamento">
          El campamento alrededor de la tienda
        </h2>
        <div className="section-rule" />
        <p>
          Antes de entrar, mira dónde estaba la tienda: en el centro de un pueblo de doce tribus. Toca un campamento, un
          grupo de levitas o el tabernáculo.
        </p>
        <div className="campamento-ficha" aria-live="polite">
          <h3>{texto.titulo}</h3>
          <p>{texto.cuerpo}</p>
          <p className="campamento-ref">{texto.referencia}</p>
        </div>
        <a href="#camino" className="btn btn-primary">
          <Footprints aria-hidden className="ic" /> Entrar por la puerta del atrio
        </a>
      </div>

      <svg viewBox="0 0 500 500" className="campamento-mapa" role="group" aria-label="Campamento de Israel">
        <rect x="8" y="8" width="484" height="484" className="arena" />
        {CAMPAMENTOS.map((c) => {
          const p = LUGAR[c.lado]
          const e: Eleccion = { tipo: 'campamento', lado: c.lado }
          return (
            <g
              key={c.lado}
              className={`grupo-tribus${activo(e) ? ' activo' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={activo(e)}
              aria-label={`Campamento de ${c.estandarte}`}
              onClick={() => setEleccion(e)}
              onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), setEleccion(e))}
            >
              {c.tribus.map((t, i) => {
                const d = (i - 1) * 110
                const x = p.vertical ? p.x : p.x + d
                const y = p.vertical ? p.y + d : p.y
                return (
                  <g key={t}>
                    <path d={`M${x - 26},${y + 16} L${x},${y - 16} L${x + 26},${y + 16} Z`} className="carpa" />
                    <text x={x} y={y + 32} textAnchor="middle" className="tribu">
                      {t}
                    </text>
                  </g>
                )
              })}
              <rect x={p.x - 7} y={p.y - 52} width="14" height="9" className="estandarte" />
            </g>
          )
        })}

        {LEVITAS.map((l) => {
          const p = LEVITA[l.lado]
          const e: Eleccion = { tipo: 'levitas', lado: l.lado }
          return (
            <g
              key={l.lado}
              className={`levitas${activo(e) ? ' activo' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={activo(e)}
              aria-label={l.nombre}
              onClick={() => setEleccion(e)}
              onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), setEleccion(e))}
            >
              <circle cx={p.x} cy={p.y} r="16" />
            </g>
          )
        })}

        <g
          className={`centro${activo({ tipo: 'tabernaculo' }) ? ' activo' : ''}`}
          role="button"
          tabIndex={0}
          aria-pressed={activo({ tipo: 'tabernaculo' })}
          aria-label="El tabernáculo"
          onClick={() => setEleccion({ tipo: 'tabernaculo' })}
          onKeyDown={(ev) =>
            (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), setEleccion({ tipo: 'tabernaculo' }))
          }
        >
          <rect x="190" y="220" width="120" height="60" className="atrio-mini" />
          <rect x="206" y="238" width="54" height="24" className="tienda-mini" />
          <rect x="306" y="243" width="4" height="14" className="puerta-mini" />
        </g>

        <g transform="translate(250 250)" className="rosa-vientos" aria-hidden="true">
          <g transform="translate(206 -206)">
            <circle r="22" />
            <path d="M0,-18 L4,0 L0,18 L-4,0 Z" className="aguja-ns" />
            <path d="M-18,0 L0,-4 L18,0 L0,4 Z" className="aguja-eo" />
            <text y="-26" textAnchor="middle">
              N
            </text>
            <text y="35" textAnchor="middle">
              S
            </text>
            <text x="28" y="4">
              E
            </text>
            <text x="-28" y="4" textAnchor="end">
              O
            </text>
          </g>
        </g>
      </svg>
    </section>
  )
}
