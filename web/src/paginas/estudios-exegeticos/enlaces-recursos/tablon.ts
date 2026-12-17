import { GRUPOS, type Canal } from './contenido'

export type Filtro = 'todos' | (typeof GRUPOS)[number]['id']

export function canalesDe(f: Filtro): { grupo: (typeof GRUPOS)[number]; canales: Canal[] }[] {
  return GRUPOS.filter((g) => f === 'todos' || g.id === f).map((g) => ({ grupo: g, canales: g.canales }))
}

export function cuantos(f: Filtro): number {
  return canalesDe(f).reduce((n, g) => n + g.canales.length, 0)
}

/** Inclinación de cada aviso en el tablón: fija para cada posición, para que no cambie al volver a pintar. */
export function inclinacion(i: number): number {
  const giros = [-1.6, 1.1, -0.6, 1.5, -1.2, 0.7, -0.9, 1.3, -0.4]
  return giros[i % giros.length]
}
