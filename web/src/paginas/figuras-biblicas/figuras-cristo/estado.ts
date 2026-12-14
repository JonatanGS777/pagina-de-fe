import type { EstadoReveal } from '@/compartido/useReveal'

export interface EstadoFigurasCristo extends EstadoReveal {
  /** Folio abierto (id del panel). */
  pestana: string
  elegir: (pestana: string) => void
  /** Folios que se abrieron con un clic: todo lo suyo se muestra de una vez. */
  abiertos: ReadonlySet<string>
}
