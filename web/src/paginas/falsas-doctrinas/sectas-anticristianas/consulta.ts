import { GRUPOS, type Grupo } from './contenido'

/**
 * Minúsculas y sin tildes, letra por letra: el resultado tiene el mismo largo
 * que el original, así las posiciones sirven para resaltar en el texto original.
 */
export function normalizar(s: string): string {
  return Array.from(s, (c) => {
    const base = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    return base.length === 1 ? base.toLowerCase() : c.toLowerCase()
  }).join('')
}

/** Los 15 grupos en orden alfabético, como las entradas de un diccionario. */
export const ALFABETICO: Grupo[] = [...GRUPOS].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))

/** Letra con la que se ordena una entrada (sin tilde). */
export function letraDe(g: Grupo): string {
  return normalizar(g.nombre[0]).toUpperCase()
}

/** Las letras que tienen al menos una entrada, en orden. */
export const LETRAS: string[] = [...new Set(ALFABETICO.map(letraDe))]

/** Tramos [desde, hasta) donde aparece la búsqueda dentro del texto, sin importar tildes ni mayúsculas. */
export function tramos(texto: string, busqueda: string): [number, number][] {
  const aguja = normalizar(busqueda.trim())
  if (!aguja) return []
  const pajar = normalizar(texto)
  const salida: [number, number][] = []
  let i = pajar.indexOf(aguja)
  while (i !== -1) {
    salida.push([i, i + aguja.length])
    i = pajar.indexOf(aguja, i + aguja.length)
  }
  return salida
}

export interface Hallazgo {
  grupo: Grupo
  enNombre: boolean
  enPuntos: boolean
  enInfo: boolean
}

/** Las entradas que nombran la búsqueda (en el nombre, los puntos o la información adicional). */
export function buscar(busqueda: string): Hallazgo[] {
  if (!busqueda.trim()) return ALFABETICO.map((grupo) => ({ grupo, enNombre: false, enPuntos: false, enInfo: false }))
  return ALFABETICO.map((grupo) => ({
    grupo,
    enNombre: tramos(grupo.nombre, busqueda).length > 0,
    enPuntos: grupo.puntos.some((p) => tramos(p, busqueda).length > 0),
    enInfo: tramos(grupo.info, busqueda).length > 0,
  })).filter((h) => h.enNombre || h.enPuntos || h.enInfo)
}
