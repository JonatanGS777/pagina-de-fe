import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * El rayo de luz de la portada.
 *
 * - Publica --avance (0 arriba, 1 al final) en <html> para que el rayo,
 *   fijo en pantalla, se desplace al bajar.
 * - Marca como «encendido» lo que pasa por la franja central de la pantalla,
 *   donde cae el rayo: al salir de ella vuelve a la penumbra.
 */
export function useLuz() {
  const [encendidos, setEncendidos] = useState<ReadonlySet<string>>(() => new Set())
  const observador = useRef<IntersectionObserver | null>(null)
  const claves = useRef(new WeakMap<Element, string>())
  const llamadas = useRef(new Map<string, (el: Element | null) => void>())

  useEffect(() => {
    const raiz = document.documentElement
    let pendiente = 0
    const medir = () => {
      pendiente = 0
      const total = raiz.scrollHeight - window.innerHeight
      raiz.style.setProperty('--avance', total > 0 ? (window.scrollY / total).toFixed(4) : '0')
    }
    const alBajar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alBajar, { passive: true })
    window.addEventListener('resize', alBajar)
    return () => {
      cancelAnimationFrame(pendiente)
      window.removeEventListener('scroll', alBajar)
      window.removeEventListener('resize', alBajar)
      observador.current?.disconnect()
    }
  }, [])

  const obtener = useCallback(() => {
    if (!observador.current) {
      observador.current = new IntersectionObserver(
        (entradas) => {
          setEncendidos((previos) => {
            const nuevos = new Set(previos)
            for (const e of entradas) {
              const clave = claves.current.get(e.target)
              if (!clave) continue
              if (e.isIntersecting) nuevos.add(clave)
              else nuevos.delete(clave)
            }
            return nuevos
          })
        },
        // La franja donde cae el rayo: el tercio central de la pantalla.
        { rootMargin: '-33% 0px -33% 0px' },
      )
    }
    return observador.current
  }, [])

  /** ref para un elemento que se enciende al pasar bajo el rayo. */
  const iluminar = useCallback(
    (clave: string) => {
      let llamada = llamadas.current.get(clave)
      if (!llamada) {
        llamada = (el: Element | null) => {
          if (!el) return
          claves.current.set(el, clave)
          obtener().observe(el)
        }
        llamadas.current.set(clave, llamada)
      }
      return llamada
    },
    [obtener],
  )

  const encendido = (clave: string) => encendidos.has(clave)

  return { iluminar, encendido }
}
