import type { useVistos } from '@/compartido/useVistos'

export type Conversor = 'codos' | 'estadios' | 'millas'

export interface EstadoRecursos {
  v: ReturnType<typeof useVistos>
  /** Sección abierta (id). */
  pestana: string
  elegir: (pestana: string) => void
  valores: Record<Conversor, string>
  cambiar: (conversor: Conversor, valor: string) => void
  /** Texto del resultado, o null antes de escribir (se ve el texto original). */
  resultado: (conversor: Conversor) => string | null
}
