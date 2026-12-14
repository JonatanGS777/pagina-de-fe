import type { useVistos } from '@/compartido/useVistos'

export interface EstadoGrupos {
  v: ReturnType<typeof useVistos>
  /** Colección abierta (id de la sección). */
  pestana: string
  elegir: (pestana: string) => void
  /** La cita académica ya mostró la reflexión escondida. */
  revelada: boolean
  revelar: () => void
}
