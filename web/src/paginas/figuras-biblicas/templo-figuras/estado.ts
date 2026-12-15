import type { EstadoReveal } from '@/compartido/useReveal'

export interface EstadoTemplo extends EstadoReveal {
  /** Las medidas del inicio y de los planos, en codos o en metros. */
  unidad: 'codos' | 'metros'
  cambiarUnidad: (unidad: 'codos' | 'metros') => void
}
