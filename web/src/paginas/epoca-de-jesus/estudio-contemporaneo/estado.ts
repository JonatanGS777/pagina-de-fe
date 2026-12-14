import type { useVistos } from '@/compartido/useVistos'

export interface EstadoEstudio {
  v: ReturnType<typeof useVistos>
  expandido: (i: number) => boolean
  alternarExpandido: (i: number) => void
  /** Baja hasta la línea del tiempo (flecha del inicio). */
  irALinea: () => void
  /** Pestaña de profecías elegida (data-category). */
  categoria: string
  elegir: (categoria: string) => void
}
