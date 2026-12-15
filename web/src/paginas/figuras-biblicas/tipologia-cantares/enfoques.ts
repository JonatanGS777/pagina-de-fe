// Los tres enfoques de interpretación, con los datos de la tabla comparativa de la página.

export type IdEnfoque = 'alegorico' | 'literal' | 'tipologico'

export interface Enfoque {
  id: IdEnfoque
  nombre: string
  descripcion: string
  enfasis: string
  representantes: string
  fortalezas: string[]
  debilidades: string[]
  /** Lugar en el espectro: 0 solo lo espiritual, 1 solo lo literal. */
  lugar: number
}

export const ENFOQUES: Enfoque[] = [
  {
    id: 'alegorico',
    nombre: 'Alegórico',
    descripcion: 'Lee Cantares solo como alegoría de Dios y su pueblo; los detalles literales no cuentan.',
    enfasis: 'Sentido espiritual en lugar del literal.',
    representantes:
      'Orígenes (siglo III); Bernardo de Claraval (siglo XII); muchos reformadores y puritanos (siglos XVI–XVII) en cierta medida.',
    fortalezas: ['Resalta la unidad del canon', 'Ve a Cristo en el texto desde el inicio'],
    debilidades: [
      'Puede volverse subjetivo y arbitrario',
      'Ignora el don divino de la sexualidad marital',
      'Falta de control en la interpretación',
    ],
    lugar: 0.08,
  },
  {
    id: 'literal',
    nombre: 'Literal/natural',
    descripcion: 'Lee Cantares solo como poema de amor humano entre esposos, sin intención simbólica superior.',
    enfasis: 'Sentido literal exclusivamente (amor eros).',
    representantes:
      'Sebastián Castellion (s. XVI); auge en comentaristas críticos modernos (Heinrich Ewald, Christian D. Ginsburg; evangélicos recientes como algunos en NIVAC).',
    fortalezas: [
      'Reconoce lo obvio del texto',
      'Celebra la sexualidad matrimonial como buena',
      'Evita especulaciones excesivas',
    ],
    debilidades: [
      'Puede resultar reduccionista',
      'Pierde el contexto canónico',
      'No explica la inspiración del libro "secular"',
      'Riesgo de lecturas moralistas ajenas al propósito redentivo',
    ],
    lugar: 0.92,
  },
  {
    id: 'tipologico',
    nombre: 'Tipológico',
    descripcion:
      'Lee Cantares en dos niveles: (1) un canto real al amor conyugal; (2) ese amor conyugal prefigura y refleja el amor de Cristo por su Iglesia.',
    enfasis: 'Sentido literal histórico y sentido espiritual cumplido en Cristo.',
    representantes:
      'Juan Calvino (moderadamente); Franz Delitzsch (s. XIX); muchos evangélicos reformados recientes. Apoyado por Ef. 5:32.',
    fortalezas: [
      'Integra la experiencia humana con la verdad divina',
      'Sigue la regla de fe: "la Escritura interpreta la Escritura"',
      'Evita lo inverificable de la alegoría pura',
      'Requiere correspondencias bíblicas (Ef. 5, etc.)',
    ],
    debilidades: [
      'Puede deslizarse hacia alegoría forzada si no hay control',
      'Algunos críticos la acusan de "alegoría disfrazada"',
      'Requiere moderación como advierte Delitzsch',
    ],
    lugar: 0.5,
  },
]

export interface Interprete {
  id: string
  nombre: string
  desde: number
  hasta: number
  /** Época de la página donde se trata. */
  epoca: string
}

/** Los intérpretes con fechas en sus títulos, en el orden de la página. */
export const INTERPRETES: Interprete[] = [
  { id: 'lutero', nombre: 'Martín Lutero', desde: 1483, hasta: 1546, epoca: 'reforma' },
  { id: 'calvino', nombre: 'Juan Calvino', desde: 1509, hasta: 1564, epoca: 'reforma' },
  { id: 'owen', nombre: 'John Owen', desde: 1616, hasta: 1683, epoca: 'puritanos' },
  { id: 'henry', nombre: 'Matthew Henry', desde: 1662, hasta: 1714, epoca: 'puritanos' },
]

/** Las cuatro épocas de la sección de interpretaciones, con su id en la página. */
export const EPOCAS = [
  { id: 'iglesia-antigua', nombre: 'Iglesia antigua y medieval', desde: 200, hasta: 1500 },
  { id: 'reforma', nombre: 'Reforma', desde: 1500, hasta: 1600 },
  { id: 'puritanos', nombre: 'Puritanos', desde: 1600, hasta: 1800 },
  { id: 'moderna', nombre: 'Erudición moderna', desde: 1800, hasta: 2000 },
]

/** Cada época ocupa el mismo ancho en la línea, aunque dure distinto. */
export const ANCHO_EPOCA = 100 / EPOCAS.length

/** Lugar del intérprete en la línea (0 a 100), siempre dentro de la época donde la página lo trata. */
export function lugarDe(i: Interprete) {
  const n = EPOCAS.findIndex((e) => e.id === i.epoca)
  const e = EPOCAS[n]
  const anio = Math.min(Math.max(i.desde, e.desde), e.hasta)
  return n * ANCHO_EPOCA + ((anio - e.desde) / (e.hasta - e.desde)) * ANCHO_EPOCA
}
