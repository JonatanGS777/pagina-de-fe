import { useState } from 'react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos()
  const [pestana, setPestana] = useState('religious')
  const [revelada, setRevelada] = useState(false)

  const elegir = (id: string) => {
    setPestana(id)
    // Como antes: al cambiar de colección, la página baja hasta ella.
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/grupos-religiosos.html" />
      <Contenido p={{ v, pestana, elegir, revelada, revelar: () => setRevelada(true) }} />
    </>
  )
}
