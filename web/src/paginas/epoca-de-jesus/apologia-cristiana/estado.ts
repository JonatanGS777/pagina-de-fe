import type { useVistos } from '@/compartido/useVistos'

export interface EstadoApologia {
  v: ReturnType<typeof useVistos>
  /** Pregunta abierta en el acordeón (solo una a la vez). */
  abierta: number | null
  alternar: (i: number) => void
  /** max-height del cuerpo de la pregunta: su alto real si está abierta. */
  alto: (i: number) => string
  refInterior: (i: number) => (el: HTMLDivElement | null) => void
}
