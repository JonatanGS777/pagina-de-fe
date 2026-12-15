import type { KeyboardEvent } from 'react'
import { ELEMENTOS, enMetros, type Enfoque, type IdElemento } from './datos'

// Planta del templo vista desde arriba, a 5 px por codo. El oriente (la entrada) queda a la izquierda.
// Casa: pórtico 10 codos, lugar santo 40, lugar santísimo 20; 20 codos de ancho (1 Reyes 6).
const C = 5
const CASA = { x: 260, y: 200, alto: 20 * C }
const PORTICO = { x: CASA.x, ancho: 10 * C }
const HEKAL = { x: CASA.x + 10 * C, ancho: 40 * C }
const DEBIR = { x: HEKAL.x + 40 * C, ancho: 20 * C }
const VELO = DEBIR.x

interface Props {
  elegido?: IdElemento | null
  alElegir?: (id: IdElemento) => void
  /** Lectura canónica que se está mostrando (ilumina una parte o todo el plano). */
  enfoque?: Enfoque | null
  unidad: 'codos' | 'metros'
  /** Muestra al caminante en el punto del elemento elegido. */
  caminante?: boolean
  titulo: string
}

const medida = (codos: number, unidad: 'codos' | 'metros') => (unidad === 'codos' ? `${codos} codos` : enMetros(codos))

export function Plano({ elegido = null, alElegir, enfoque = null, unidad, caminante = false, titulo }: Props) {
  const interactivo = Boolean(alElegir)

  // Cada zona del plano es un botón cuando el plano es interactivo.
  const zona = (id: IdElemento) => {
    if (!interactivo) return { className: `zona${elegido === id ? ' elegida' : ''}` }
    const elemento = ELEMENTOS.find((e) => e.id === id)!
    return {
      className: `zona interactiva${elegido === id ? ' elegida' : ''}`,
      role: 'button',
      tabIndex: 0,
      'aria-label': elemento.titulo,
      'aria-pressed': elegido === id,
      onClick: () => alElegir!(id),
      onKeyDown: (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          alElegir!(id)
        }
      },
    }
  }

  const punto = ELEMENTOS.find((e) => e.id === elegido)?.punto

  return (
    <svg
      viewBox="0 0 680 480"
      className={`plano${enfoque ? ` enfoque-${enfoque}` : ''}`}
      role="group"
      aria-label={titulo}
    >
      <defs>
        <pattern id="cuadricula" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25,0 L0,0 0,25" fill="none" className="cuadricula" />
        </pattern>
        <radialGradient id="gloria" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff7d6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e0c469" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="680" height="480" fill="url(#cuadricula)" />

      {/* Atrio */}
      <g {...zona('court-inner')}>
        <rect x="30" y="90" width="620" height="330" className="muro atrio" />
        <text x="44" y="112" className="rotulo">
          Atrio
        </text>
      </g>

      {/* Altar de los holocaustos: 20 × 20 codos (2 Crónicas 4:1) */}
      <g {...zona('altar')}>
        <rect x={120} y={200} width={20 * C} height={20 * C} className="pieza bronce" />
        <rect x={140} y={220} width={60} height={60} className="pieza-interior" />
        <text x={170} y={322} textAnchor="middle" className="rotulo chico">
          Altar
        </text>
      </g>

      {/* Mar de bronce: 10 codos de diámetro, al sureste */}
      <g {...zona('sea')}>
        <circle cx={205} cy={385} r={5 * C} className="pieza bronce" />
        <circle cx={205} cy={385} r={5 * C - 7} className="pieza-interior agua" />
        <text x={242} y={389} className="rotulo chico">
          Mar de bronce
        </text>
      </g>

      {/* La casa */}
      <g className={`casa${enfoque === 'todo' ? ' resplandor' : ''}`}>
        <g {...zona('pillars')}>
          <rect x={PORTICO.x} y={CASA.y} width={PORTICO.ancho} height={CASA.alto} className="muro portico" />
          <circle cx={PORTICO.x - 2} cy={CASA.y + 16} r="7" className="columna" />
          <circle cx={PORTICO.x - 2} cy={CASA.y + CASA.alto - 16} r="7" className="columna" />
          <text x={PORTICO.x - 14} y={CASA.y + 4} textAnchor="end" className="rotulo chico">
            Boaz
          </text>
          <text x={PORTICO.x - 14} y={CASA.y + CASA.alto + 6} textAnchor="end" className="rotulo chico">
            Jaquín
          </text>
        </g>

        <g {...zona('hekal')}>
          <rect x={HEKAL.x} y={CASA.y} width={HEKAL.ancho} height={CASA.alto} className="muro hekal" />
          <text x={HEKAL.x + HEKAL.ancho / 2} y={CASA.y + CASA.alto / 2 + 5} textAnchor="middle" className="rotulo">
            Lugar santo
          </text>
        </g>

        <g {...zona('menorot')}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <circle cx={HEKAL.x + 24 + i * 36} cy={CASA.y + 13} r="4.5" className="pieza oro" />
              <circle cx={HEKAL.x + 24 + i * 36} cy={CASA.y + CASA.alto - 13} r="4.5" className="pieza oro" />
            </g>
          ))}
        </g>

        <g {...zona('table')}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={HEKAL.x + 34 + i * 36} y={CASA.y + 22} width="14" height="7" className="pieza oro" />
              <rect x={HEKAL.x + 34 + i * 36} y={CASA.y + CASA.alto - 29} width="14" height="7" className="pieza oro" />
            </g>
          ))}
        </g>

        <g {...zona('incense')}>
          <rect x={VELO - 16} y={CASA.y + CASA.alto / 2 - 6} width="12" height="12" className="pieza oro" />
        </g>

        <line
          x1={VELO}
          y1={CASA.y}
          x2={VELO}
          y2={CASA.y + CASA.alto}
          className={`velo${enfoque === 'velo' ? ' rasgado' : ''}`}
        />

        <g {...zona('debir')}>
          <rect x={DEBIR.x} y={CASA.y} width={DEBIR.ancho} height={CASA.alto} className="muro debir" />
          <rect x={DEBIR.x + 38} y={CASA.y + 42} width="24" height="16" className="pieza oro" />
          <text x={DEBIR.x + DEBIR.ancho / 2} y={CASA.y + CASA.alto + 18} textAnchor="middle" className="rotulo chico">
            Lugar santísimo
          </text>
        </g>
      </g>

      {/* Cotas */}
      <g className="cotas" aria-hidden="true">
        <line x1={HEKAL.x} y1={CASA.y - 26} x2={DEBIR.x + DEBIR.ancho} y2={CASA.y - 26} />
        <line x1={HEKAL.x} y1={CASA.y - 32} x2={HEKAL.x} y2={CASA.y - 20} />
        <line x1={DEBIR.x + DEBIR.ancho} y1={CASA.y - 32} x2={DEBIR.x + DEBIR.ancho} y2={CASA.y - 20} />
        <text x={(HEKAL.x + DEBIR.x + DEBIR.ancho) / 2} y={CASA.y - 34} textAnchor="middle">
          {medida(60, unidad)}
        </text>
        <line x1={DEBIR.x + DEBIR.ancho + 22} y1={CASA.y} x2={DEBIR.x + DEBIR.ancho + 22} y2={CASA.y + CASA.alto} />
        <text
          x={DEBIR.x + DEBIR.ancho + 34}
          y={CASA.y + CASA.alto / 2}
          textAnchor="middle"
          transform={`rotate(90 ${DEBIR.x + DEBIR.ancho + 34} ${CASA.y + CASA.alto / 2})`}
        >
          {medida(20, unidad)}
        </text>
        {/* Escala */}
        <line x1="470" y1="450" x2={470 + 10 * C} y2="450" />
        <line x1="470" y1="444" x2="470" y2="456" />
        <line x1={470 + 10 * C} y1="444" x2={470 + 10 * C} y2="456" />
        <text x={530} y="454">
          {medida(10, unidad)}
        </text>
      </g>

      {/* Rosa: el oriente a la izquierda */}
      <g transform="translate(100 450)" className="rosa" aria-hidden="true">
        <path d="M-14,0 L0,-4 L14,0 L0,4 Z" />
        <text x="-20" y="4" textAnchor="end">
          Oriente
        </text>
      </g>

      {enfoque === 'debir' && (
        <circle
          cx={DEBIR.x + DEBIR.ancho / 2}
          cy={CASA.y + CASA.alto / 2}
          r="80"
          fill="url(#gloria)"
          className="gloria"
        />
      )}
      {enfoque === 'luz' && <rect width="680" height="480" fill="url(#gloria)" className="gloria total" />}

      {caminante && punto && (
        <g className="caminante" style={{ transform: `translate(${punto[0]}px, ${punto[1]}px)` }} aria-hidden="true">
          <circle r="14" className="caminante-halo" />
          <circle r="6" className="caminante-punto" />
        </g>
      )}
    </svg>
  )
}
