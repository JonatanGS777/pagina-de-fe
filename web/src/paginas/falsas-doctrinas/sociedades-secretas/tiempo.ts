import { SOCIEDADES, type Sociedad } from './contenido'

/** Años que abarca la regla: del Priorato (1099) al Bilderberg (1954), con margen. */
export const INICIO = 1050
export const FIN = 2000

/** Las sociedades de la más antigua a la más reciente. */
export const EN_ORDEN: Sociedad[] = [...SOCIEDADES].sort((a, b) => a.desde - b.desde)

/** Posición de un año en la regla, de 0 a 1. */
export function posicion(anio: number): number {
  return (anio - INICIO) / (FIN - INICIO)
}

/** Siglos marcados en la regla: 1100, 1200 … 1900. */
export const SIGLOS = Array.from({ length: 9 }, (_, i) => 1100 + i * 100)

/** «1700» → «siglo XVIII» (el siglo que empieza ese año). */
export function nombreDelSiglo(anio: number): string {
  const n = Math.floor(anio / 100) + 1
  const romanos: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ]
  let resto = n
  let texto = ''
  for (const [valor, letra] of romanos) {
    while (resto >= valor) {
      texto += letra
      resto -= valor
    }
  }
  return `siglo ${texto}`
}

/**
 * Fila de cada rótulo en la regla horizontal: si dos sociedades quedan
 * a menos de `separacion` (de 0 a 1) se ponen en filas distintas.
 */
export function filas(separacion: number): Record<string, number> {
  const ultimaEnFila: number[] = []
  const salida: Record<string, number> = {}
  for (const s of EN_ORDEN) {
    const p = posicion(s.desde)
    let fila = ultimaEnFila.findIndex((x) => p - x >= separacion)
    if (fila === -1) fila = ultimaEnFila.length
    ultimaEnFila[fila] = p
    salida[s.id] = fila
  }
  return salida
}

/** La fecha del Priorato la pone en duda el propio texto («falsificaciones creadas en el siglo XX»). */
export function fechaDudosa(s: Sociedad): boolean {
  return s.parrafos.some((p) => p.includes('falsificaciones'))
}

/** Anterior y siguiente en el tiempo, para pasar de ficha en ficha. */
export function vecinas(id: string): { anterior: Sociedad | null; siguiente: Sociedad | null } {
  const i = EN_ORDEN.findIndex((s) => s.id === id)
  return { anterior: EN_ORDEN[i - 1] ?? null, siguiente: EN_ORDEN[i + 1] ?? null }
}
