import { useState } from 'react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos()
  const [expandidos, setExpandidos] = useState<ReadonlySet<number>>(() => new Set())
  const [categoria, setCategoria] = useState('nacimiento')

  const alternarExpandido = (i: number) =>
    setExpandidos((previos) => {
      const nuevos = new Set(previos)
      if (nuevos.has(i)) nuevos.delete(i)
      else nuevos.add(i)
      return nuevos
    })

  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/estudio-contemporaneo.html" />
      <Contenido
        p={{
          v,
          expandido: (i) => expandidos.has(i),
          alternarExpandido,
          irALinea: () => document.querySelector('.timeline-container')?.scrollIntoView({ behavior: 'smooth' }),
          categoria,
          elegir: setCategoria,
        }}
      />
    </>
  )
}
