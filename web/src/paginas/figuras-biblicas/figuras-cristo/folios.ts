// Lógica de la galería y del juego «¿Qué figura es?», sin React, para probarla sola.
import { FIGURAS, type Figura } from './figuras'

export const normalizar = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** «La rosa de Sarón» → «rosa de Sarón»: el nombre sin artículo. */
export const nucleo = (nombre: string) => nombre.replace(/^(el|la|los|las)\s+/i, '')

/** Letra capital del folio. */
export const capital = (nombre: string) => nucleo(nombre).charAt(0).toUpperCase()

/** Tapa el nombre de la figura en un texto, para que el juego no lo regale. */
export function tapar(texto: string, figura: Figura) {
  const palabras = nucleo(figura.nombre)
    .split(/\s+/)
    .filter((p) => p.length > 3 && !['valles', 'vida'].includes(normalizar(p)))
  let salida = texto
  for (const p of palabras) {
    const raiz = normalizar(p).slice(0, Math.max(4, p.length - 2))
    salida = salida.replace(/[\p{L}]+/gu, (w) => (normalizar(w).startsWith(raiz) ? '____' : w))
  }
  return salida
}

/** Mezcla con una semilla, para que las pruebas den siempre lo mismo. */
export function barajar<T>(lista: T[], azar: () => number = Math.random) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

export interface Ronda {
  figura: Figura
  opciones: Figura[]
}

/** Rondas del juego: una figura escondida y cuatro opciones (dos de su misma categoría si las hay). */
export function rondas(cantidad: number, azar: () => number = Math.random): Ronda[] {
  return barajar(FIGURAS, azar)
    .slice(0, cantidad)
    .map((figura) => {
      const hermanas = barajar(
        FIGURAS.filter((f) => f !== figura && f.categoria === figura.categoria),
        azar,
      ).slice(0, 2)
      const otras = barajar(
        FIGURAS.filter((f) => f !== figura && !hermanas.includes(f)),
        azar,
      ).slice(0, 3 - hermanas.length)
      return { figura, opciones: barajar([figura, ...hermanas, ...otras], azar) }
    })
}

const CLAVE = 'figuras-cristo-descubiertas'

export function leerDescubiertas(): Set<string> {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '[]')
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
  } catch {
    return new Set()
  }
}

export function guardarDescubiertas(ids: Set<string>) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...ids]))
  } catch {
    // Sin almacenamiento: vale solo por esta visita.
  }
}
