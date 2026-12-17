import { APLICACIONES, TABLA } from './contenido'

export const DISPOSITIVOS = ['Windows', 'Mac', 'Linux', 'Android'] as const
export type Dispositivo = (typeof DISPOSITIVOS)[number]

/** Plataformas de cada aplicación, leídas de la fila «Plataformas» de la tabla de comparación. */
export const PLATAFORMAS: Record<string, Dispositivo[]> = Object.fromEntries(
  APLICACIONES.map((a, i) => {
    const fila = TABLA.filas.find((f) => f[0] === 'Plataformas')!
    const celda = fila[i + 1]
    return [a.nombre, DISPOSITIVOS.filter((d) => celda.split(/,\s*/).includes(d))]
  }),
)

export function sirve(app: string, d: Dispositivo | null): boolean {
  return d === null || PLATAFORMAS[app].includes(d)
}

export function cuantasSirven(d: Dispositivo): number {
  return APLICACIONES.filter((a) => sirve(a.nombre, d)).length
}
