import type { Conversor } from './estado'

// Metros por unidad y decimales, los mismos de la página vieja.
export const METROS: Record<Conversor, { factor: number; decimales: number }> = {
  codos: { factor: 0.475, decimales: 2 },
  estadios: { factor: 185, decimales: 0 },
  millas: { factor: 1480, decimales: 0 },
}

/** «= 4.75 metros». Un valor vacío o inválido cuenta como 0, como antes. */
export function aMetros(conversor: Conversor, texto: string): string {
  const { factor, decimales } = METROS[conversor]
  const valor = parseFloat(texto) || 0
  return `= ${(valor * factor).toFixed(decimales)} metros`
}
