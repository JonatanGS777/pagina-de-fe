import type { ReactNode } from 'react'

export interface EstadoNombres {
  /** Categoría visible: «todos» o una de CATEGORIAS. */
  categoria: string
  elegir: (categoria: string) => void
  texto: string
  escribir: (texto: string) => void
  /** Aplica la búsqueda (Enter o la lupa), como antes. */
  buscar: () => void
  tarjetas: (grupo: string) => ReactNode
}
