import { HISTORICOS, OTROS } from './contenido'

export type Retrato = (typeof HISTORICOS.retratos)[number]
export type Maestro = (typeof OTROS.maestros)[number] & { id: string; siglo: Siglo }
export type Siglo = 'XIX' | 'XX'

export const RETRATOS: Retrato[] = HISTORICOS.retratos

/** Foto de cada retrato, ya en WebP. */
export function fotoDe(r: Retrato): string {
  return `/page/Falsas Doctrinas/images/${r.id}.webp`
}

export function retratoPorId(id: string | null | undefined): Retrato {
  return RETRATOS.find((r) => r.id === id) ?? RETRATOS[0]
}

/** Siglo en que nació, sacado del periodo que da el texto («1931-1978» → XX). */
export function sigloDeNacimiento(periodo: string): Siglo {
  const anio = Number(periodo.match(/^(\d{4})/)?.[1])
  if (!anio) throw new Error(`Periodo sin año: ${periodo}`)
  return anio < 1901 ? 'XIX' : 'XX'
}

function slug(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const MAESTROS: Maestro[] = OTROS.maestros.map((m) => ({
  ...m,
  id: slug(m.nombre),
  siglo: sigloDeNacimiento(m.periodo),
}))

export type Filtro = 'todos' | Siglo

export const FILTROS: { id: Filtro; nombre: string }[] = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'XIX', nombre: 'Nacidos en el siglo XIX' },
  { id: 'XX', nombre: 'Nacidos en el siglo XX' },
]

export function filtrar(filtro: Filtro): Maestro[] {
  return filtro === 'todos' ? MAESTROS : MAESTROS.filter((m) => m.siglo === filtro)
}

export function cuantos(filtro: Filtro): number {
  return filtrar(filtro).length
}
