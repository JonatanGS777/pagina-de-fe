import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'

interface Opciones {
  threshold?: number
  rootMargin?: string
}

/**
 * Marca elementos como «vistos» cuando entran en pantalla (una sola vez).
 * Reemplaza los IntersectionObserver que las páginas viejas armaban a mano.
 *
 *   const v = useVistos()
 *   <div ref={v.observar('tarjeta-3')} style={v.aparecer('tarjeta-3', 20, 0.6)} />
 */
export function useVistos({ threshold = 0.1, rootMargin = '0px 0px -50px 0px' }: Opciones = {}) {
  const [vistos, setVistos] = useState<ReadonlySet<string>>(() => new Set())
  const observador = useRef<IntersectionObserver | null>(null)
  const claves = useRef(new WeakMap<Element, string>())
  const llamadas = useRef(new Map<string, (el: Element | null) => void>())

  const obtenerObservador = useCallback(() => {
    if (!observador.current) {
      observador.current = new IntersectionObserver(
        (entradas) => {
          const nuevas = entradas
            .filter((e) => e.isIntersecting)
            .map((e) => {
              observador.current?.unobserve(e.target)
              return claves.current.get(e.target)
            })
            .filter((c): c is string => Boolean(c))
          if (nuevas.length) {
            setVistos((previos) => new Set([...previos, ...nuevas]))
          }
        },
        { threshold, rootMargin },
      )
    }
    return observador.current
  }, [threshold, rootMargin])

  useEffect(() => () => observador.current?.disconnect(), [])

  const observar = useCallback(
    (clave: string) => {
      let llamada = llamadas.current.get(clave)
      if (!llamada) {
        llamada = (el: Element | null) => {
          if (!el) return
          claves.current.set(el, clave)
          obtenerObservador().observe(el)
        }
        llamadas.current.set(clave, llamada)
      }
      return llamada
    },
    [obtenerObservador],
  )

  const visto = useCallback((clave: string) => vistos.has(clave), [vistos])

  /** Estilo de «subir y aparecer», igual al que ponían las páginas viejas. */
  const aparecer = useCallback(
    (clave: string, desplazamiento: number, segundos: number, retrasoMs = 0): CSSProperties => {
      const ya = vistos.has(clave)
      return {
        opacity: ya ? 1 : 0,
        transform: ya ? 'translateY(0)' : `translateY(${desplazamiento}px)`,
        transition: `opacity ${segundos}s ease, transform ${segundos}s ease`,
        transitionDelay: retrasoMs ? `${retrasoMs}ms` : undefined,
      }
    },
    [vistos],
  )

  return { observar, visto, aparecer }
}
