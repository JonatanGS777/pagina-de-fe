import type { ReactNode, RefObject } from 'react'
import type { useVistos } from '@/compartido/useVistos'
import type { Escena } from './escenas'

export interface EstadoGaleria {
  v: ReturnType<typeof useVistos>
  desplazado: boolean
  menuAbierto: boolean
  alternarMenu: () => void
  cerrarMenu: () => void
  busqueda: string
  buscar: (texto: string) => void
  /** 'all', 'AT' o 'NT'. */
  testamento: string
  elegirTestamento: (t: string) => void
  /** 'all' o una categoría. */
  categoria: string
  elegirCategoria: (c: string) => void
  opcionesCategoria: ReactNode
  visibles: number
  hayFiltros: boolean
  limpiar: () => void
  tarjetas: ReactNode
  refVisor: RefObject<HTMLDialogElement | null>
  escena: Escena | null
  imagen: (e: Escena) => string
  cerrarVisor: () => void
  alCerrarVisor: () => void
  mover: (paso: number) => void
  /** «3 / 125». */
  avance: string
  copiar: () => void
  copiado: string
  favoritas: Set<number>
  alternarFavorita: (id: number) => void
  soloFavoritas: boolean
  alternarSoloFavoritas: () => void
  /** La presentación pasa sola de escena. */
  presentando: boolean
  alternarPresentacion: () => void
  /** Abre la primera escena y recorre toda la Biblia. */
  recorrer: () => void
  pantallaCompleta: () => void
  /** Escenas visibles, para la tira de miniaturas del visor. */
  miniaturas: Escena[]
  irA: (id: number) => void
}
