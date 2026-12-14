import { useEffect } from 'react'

/** Los enlaces «#seccion» bajan suave hasta su destino, como hacían los scripts viejos. */
export function useAnclasSuaves() {
  useEffect(() => {
    const alClic = (evento: MouseEvent) => {
      const enlace = (evento.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      const id = enlace?.getAttribute('href')?.slice(1)
      if (!id) return
      const destino = document.getElementById(id)
      if (!destino) return
      evento.preventDefault()
      destino.scrollIntoView({ behavior: 'smooth' })
    }
    document.addEventListener('click', alClic)
    return () => document.removeEventListener('click', alClic)
  }, [])
}
