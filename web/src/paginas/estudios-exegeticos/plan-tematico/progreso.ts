/**
 * Avance del plan temático, guardado solo en el navegador. Las lecturas se marcan por referencia (no por número de
 * día) y las respuestas a las preguntas se guardan por tema; el plan se lee en cualquier orden, así que no hay
 * «lectura de hoy».
 */
import { TEMAS } from './contenido'

export const CLAVE_LEIDAS = 'planTematicoLeidas'
export const CLAVE_RESPUESTAS = 'planTematicoRespuestas'

export type Tema = (typeof TEMAS)[number]
export type Respuestas = Record<string, string[]>
export interface Lectura {
  dia: number
  ref: string
  nota: string
}

export interface Almacen {
  getItem(clave: string): string | null
  setItem(clave: string, valor: string): void
  removeItem(clave: string): void
}

export const LECTURAS = TEMAS.flatMap((t) => t.grupos.flatMap((g) => g.lecturas.map((l) => ({ ...l, tema: t.id }))))
export const TOTAL = LECTURAS.length
const REFS = new Set<string>(LECTURAS.map((l) => l.ref))

function json(a: Almacen, clave: string): unknown {
  try {
    return JSON.parse(a.getItem(clave) ?? 'null')
  } catch {
    return null
  }
}

export function leerLeidas(a: Almacen): Set<string> {
  const x = json(a, CLAVE_LEIDAS)
  return new Set(Array.isArray(x) ? x.filter((r): r is string => typeof r === 'string' && REFS.has(r)) : [])
}

export function guardarLeidas(a: Almacen, leidas: Set<string>) {
  if (leidas.size) a.setItem(CLAVE_LEIDAS, JSON.stringify(LECTURAS.map((l) => l.ref).filter((r) => leidas.has(r))))
  else a.removeItem(CLAVE_LEIDAS)
}

export function leerRespuestas(a: Almacen): Respuestas {
  const x = json(a, CLAVE_RESPUESTAS)
  if (!x || typeof x !== 'object' || Array.isArray(x)) return {}
  const fuera: Respuestas = {}
  for (const t of TEMAS) {
    const r = (x as Record<string, unknown>)[t.id]
    if (Array.isArray(r) && t.preguntas.length)
      fuera[t.id] = t.preguntas.map((_, i) => (typeof r[i] === 'string' ? (r[i] as string) : ''))
  }
  return fuera
}

/** Guarda solo los temas con algo escrito. */
export function guardarRespuestas(a: Almacen, r: Respuestas) {
  const llenas = Object.fromEntries(Object.entries(r).filter(([, v]) => v.some((x) => x.trim())))
  if (Object.keys(llenas).length) a.setItem(CLAVE_RESPUESTAS, JSON.stringify(llenas))
  else a.removeItem(CLAVE_RESPUESTAS)
}

export function avanceDe(tema: Tema, leidas: Set<string>) {
  const refs = tema.grupos.flatMap((g) => g.lecturas.map((l) => l.ref))
  return { hechas: refs.filter((r) => leidas.has(r)).length, total: refs.length }
}

/** La primera lectura sin marcar del tema, o null si el tema está completo. */
export function siguienteDe(tema: Tema, leidas: Set<string>): Lectura | null {
  const lecturas: readonly Lectura[] = tema.grupos.flatMap((g): readonly Lectura[] => g.lecturas)
  return lecturas.find((l) => !leidas.has(l.ref)) ?? null
}
