// Lógica del ágora, sin React en pantalla, para poder probarla sola.
import { isValidElement, type ReactNode } from 'react'
import type { Pregunta } from './preguntas'

/** Texto plano de un trozo de JSX (para buscar dentro de las respuestas). */
export function textoDe(nodo: ReactNode): string {
  if (nodo == null || typeof nodo === 'boolean') return ''
  if (typeof nodo === 'string' || typeof nodo === 'number') return String(nodo)
  if (Array.isArray(nodo)) return nodo.map(textoDe).join('')
  if (isValidElement<{ children?: ReactNode }>(nodo)) return textoDe(nodo.props.children)
  return ''
}

/** Sin tildes ni mayúsculas: «resurreccion» encuentra «Resurrección». */
export const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

export interface Coincidencia {
  indice: number
  /** Dónde está lo buscado: en la pregunta, en el planteamiento o en un argumento (número desde 1). */
  donde: 'pregunta' | 'planteamiento' | 'cierre' | number
}

/** Preguntas donde aparece la búsqueda, con el primer lugar donde aparece. */
export function buscar(preguntas: Pregunta[], busqueda: string): Coincidencia[] {
  const q = normalizar(busqueda.trim())
  if (!q) return preguntas.map((_, indice) => ({ indice, donde: 'pregunta' }))
  const resultado: Coincidencia[] = []
  preguntas.forEach((p, indice) => {
    const tiene = (t: string) => normalizar(t).includes(q)
    if (tiene(p.titulo)) return resultado.push({ indice, donde: 'pregunta' })
    if (tiene(textoDe(p.planteamiento))) return resultado.push({ indice, donde: 'planteamiento' })
    const arg = p.argumentos.findIndex(
      (a) => tiene(a.titulo) || tiene(textoDe(a.cuerpo)) || tiene(`${a.escritura?.texto ?? ''} ${a.escritura?.cita ?? ''}`),
    )
    if (arg >= 0) return resultado.push({ indice, donde: arg + 1 })
    if (tiene(textoDe(p.cierre))) resultado.push({ indice, donde: 'cierre' })
  })
  return resultado
}

/** «#pregunta-3» → 2 (índice desde 0), o null si el ancla no es de una pregunta. */
export function preguntaDelAncla(ancla: string, total: number): number | null {
  const m = /^#pregunta-(\d+)$/.exec(ancla)
  if (!m) return null
  const n = Number(m[1])
  return n >= 1 && n <= total ? n - 1 : null
}

const CLAVE = 'agora-preguntas-leidas'

export function leerLeidas(): Set<number> {
  try {
    const guardado: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '[]')
    return new Set(Array.isArray(guardado) ? guardado.filter((n): n is number => typeof n === 'number') : [])
  } catch {
    return new Set()
  }
}

export function guardarLeidas(leidas: Set<number>) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...leidas]))
  } catch {
    // Sin almacenamiento (ventana privada): las marcas valen solo por esta visita.
  }
}
