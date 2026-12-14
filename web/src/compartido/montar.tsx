import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

/**
 * Monta una página en el elemento #root de su HTML.
 * Cada página tiene su propio archivo de entrada y su propio diseño;
 * esto es lo único que comparten todas.
 */
export function montar(pagina: ReactNode) {
  const raiz = document.getElementById('root')
  if (!raiz) throw new Error('Falta el elemento #root en el HTML de la página')
  createRoot(raiz).render(<StrictMode>{pagina}</StrictMode>)
}
