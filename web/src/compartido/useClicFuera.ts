import { useEffect, useRef, type RefObject } from 'react'

/**
 * Llama a cerrar() con un clic fuera de los elementos dados o con Escape,
 * mientras abierto sea verdadero.
 */
export function useClicFuera(
  refs: RefObject<HTMLElement | null>[],
  abierto: boolean,
  cerrar: () => void,
) {
  const ultimo = useRef({ refs, cerrar })
  useEffect(() => {
    ultimo.current = { refs, cerrar }
  })

  useEffect(() => {
    if (!abierto) return
    const alClic = (evento: MouseEvent) => {
      const objetivo = evento.target as Node
      if (ultimo.current.refs.every((ref) => !ref.current?.contains(objetivo))) {
        ultimo.current.cerrar()
      }
    }
    const alTecla = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') ultimo.current.cerrar()
    }
    document.addEventListener('click', alClic)
    document.addEventListener('keydown', alTecla)
    return () => {
      document.removeEventListener('click', alClic)
      document.removeEventListener('keydown', alTecla)
    }
  }, [abierto])
}
