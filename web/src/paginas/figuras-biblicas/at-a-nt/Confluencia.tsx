import { useEffect, useState } from 'react'
import { Estanteria } from './Estanteria'
import { Puente } from './Puente'
import { LIBROS, libro } from './datos'

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const bajarA = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' })

/** El estante y el puente comparten estado: desde un libro se va a su puente, y desde un puente a sus libros. */
export function Confluencia() {
  const [elegido, setElegido] = useState(() => {
    const m = /^#libro-(.+)$/.exec(decodeURIComponent(location.hash))
    return m && libro(m[1]) ? m[1] : LIBROS[0].id
  })
  const [categoria, setCategoria] = useState<string | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [puente, setPuente] = useState(0)

  // Si alguien llega con #libro-isaias, baja hasta el estante con ese libro afuera.
  useEffect(() => {
    if (/^#libro-/.test(location.hash)) bajarA('biblioteca')
  }, [])

  const elegir = (id: string) => {
    setElegido(id)
    history.replaceState(null, '', `#libro-${id}`)
  }

  return (
    <>
      <Estanteria
        elegido={elegido}
        alElegir={elegir}
        categoria={categoria}
        alFiltrar={setCategoria}
        busqueda={busqueda}
        alBuscar={setBusqueda}
        alVerPuente={(i) => {
          setPuente(i)
          bajarA('puente')
        }}
      />
      <Puente
        activo={puente}
        alElegir={setPuente}
        alVerLibro={(id) => {
          setCategoria(null)
          setBusqueda('')
          elegir(id)
          bajarA('biblioteca')
        }}
      />
    </>
  )
}
