import type { useVistos } from '@/compartido/useVistos'

export interface EstadoRecursos {
  v: ReturnType<typeof useVistos>
  /** Sección abierta (id). */
  pestana: string
  elegir: (pestana: string) => void
}
