import { useState } from 'react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { Contenido } from './Contenido'

export function Pagina() {
  const [revelada, setRevelada] = useState(false)
  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/contexto-historico.html" />
      <Contenido p={{ revelada, revelar: () => setRevelada(true) }} />
    </>
  )
}
