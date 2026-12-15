import { PRINCIPIOS } from './principios'

// La casa crece de abajo arriba: hiladas de 40 de alto sobre la roca.
const BASE = 392
const ALTO = 40
const IZQ = 96
const ANCHO = 208

interface Props {
  /** Cuántas hiladas están puestas (0 a 6). */
  alzadas: number
  /** Hilada que se está leyendo, para resaltarla. */
  actual?: number
  alElegir?: (i: number) => void
  tormenta?: boolean
  titulo: string
}

/** Una hilada de piedras trabadas, con el nombre del principio grabado. */
function Hilada({
  i,
  puesta,
  actual,
  alElegir,
}: {
  i: number
  puesta: boolean
  actual: boolean
  alElegir?: (i: number) => void
}) {
  const y = BASE - (i + 1) * ALTO
  const desfase = i % 2 ? 26 : 0
  const juntas = [0, 1, 2, 3].map((k) => IZQ + desfase + k * 52).filter((x) => x > IZQ && x < IZQ + ANCHO)
  const interactiva = Boolean(alElegir)
  return (
    <g
      className={`hilada${puesta ? ' puesta' : ''}${actual ? ' actual' : ''}`}
      style={{ transitionDelay: puesta ? '0ms' : '0ms' }}
      {...(interactiva
        ? {
            role: 'button',
            tabIndex: puesta ? 0 : -1,
            'aria-label': PRINCIPIOS[i].titulo,
            onClick: () => alElegir!(i),
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                alElegir!(i)
              }
            },
          }
        : { 'aria-hidden': true })}
    >
      <rect x={IZQ} y={y} width={ANCHO} height={ALTO - 2} rx="3" className="piedra" />
      {juntas.map((x) => (
        <line key={x} x1={x} y1={y + 2} x2={x} y2={y + ALTO - 4} className="junta" />
      ))}
      <text x={IZQ + ANCHO / 2} y={y + ALTO / 2 + 5} textAnchor="middle" className="grabado">
        {PRINCIPIOS[i].piedra}
      </text>
    </g>
  )
}

/** La casa sobre la roca (Mateo 7:24-25), sobre el fundamento que es Cristo (1 Corintios 3:11). */
export function Casa({ alzadas, actual, alElegir, tormenta = false, titulo }: Props) {
  const terminada = alzadas >= PRINCIPIOS.length
  const techo = BASE - PRINCIPIOS.length * ALTO
  return (
    <svg
      viewBox="0 0 400 520"
      className={`casa${terminada ? ' terminada' : ''}${tormenta ? ' en-tormenta' : ''}`}
      role="group"
      aria-label={titulo}
    >
      <defs>
        <radialGradient id="gloria-casa" cx="50%" cy="40%" r="55%">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="roca" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d6458" />
          <stop offset="1" stopColor="#3b352e" />
        </linearGradient>
      </defs>

      <circle cx="200" cy={techo - 20} r="150" fill="url(#gloria-casa)" className="gloria" />

      {/* Tormenta: lluvia, viento y relámpago */}
      <g className="tormenta" aria-hidden="true">
        {Array.from({ length: 26 }, (_, k) => (
          <line
            key={k}
            x1={k * 17 - 40}
            y1={-20 - (k % 5) * 30}
            x2={k * 17 - 70}
            y2={60 - (k % 5) * 30}
            className="gota"
            style={{ animationDelay: `${(k % 7) * 0.13}s` }}
          />
        ))}
        <path d="M-20,190 q80,-24 160,0 t160,0 t160,0" className="viento" />
        <path d="M-20,250 q80,-24 160,0 t160,0 t160,0" className="viento viento-b" />
        <path d="M318,40 l-22,58 h18 l-26,66" className="rayo" />
      </g>

      {/* La roca: el fundamento */}
      <path
        d="M20,520 L34,436 Q60,402 112,398 L288,396 Q344,400 366,430 L384,520 Z"
        fill="url(#roca)"
        className="roca"
      />
      <path d="M60,470 q40,-12 80,-4 M240,462 q50,-10 96,4 M120,500 q60,-8 150,0" className="veta" />
      <text x="200" y="460" textAnchor="middle" className="inscripcion">
        Jesucristo
      </text>
      <text x="200" y="482" textAnchor="middle" className="inscripcion-cita">
        1 Corintios 3:11
      </text>

      {PRINCIPIOS.map((_, i) => (
        <Hilada key={i} i={i} puesta={i < alzadas} actual={i === actual} alElegir={alElegir} />
      ))}

      {/* El techo, cuando la casa está completa */}
      <path d={`M${IZQ - 18},${techo} L200,${techo - 70} L${IZQ + ANCHO + 18},${techo} Z`} className="techo" />
      <path d={`M200,${techo - 70} v-26 M188,${techo - 86} h24`} className="cruz" />
    </svg>
  )
}
