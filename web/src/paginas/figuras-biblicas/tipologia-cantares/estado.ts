import type { RefObject } from 'react'
import type { useVistos } from '@/compartido/useVistos'

export type Tema = 'light' | 'dark'
export type Red = 'facebook' | 'twitter' | 'whatsapp' | 'email'

export interface EstadoCantares {
  v: ReturnType<typeof useVistos>
  indiceAbierto: boolean
  alternarIndice: () => void
  cerrarIndice: () => void
  refIndice: RefObject<HTMLDivElement | null>
  refBotonIndice: RefObject<HTMLButtonElement | null>
  tema: Tema
  alternarTema: () => void
  /** Porcentaje leído de la página (barra de arriba). */
  progreso: number
  /** id de la sección donde va la lectura (se marca en el índice). */
  seccion: string
  arribaVisible: boolean
  compartir: (red: Red) => void
}
