import { useVistos } from './useVistos'

/** Estado de las páginas que solo tienen elementos «.reveal» que aparecen al bajar. */
export interface EstadoReveal {
  v: ReturnType<typeof useVistos>
}

/** Las mismas opciones del IntersectionObserver de las páginas de Figuras Bíblicas. */
export const OPCIONES_REVEAL = { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
