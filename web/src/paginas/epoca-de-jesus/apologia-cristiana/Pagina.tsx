import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { useAnclasSuaves } from '@/compartido/useAnclasSuaves'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos()
  useAnclasSuaves()
  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/apologia-cristiana.html" />
      <Contenido p={{ v }} />
    </>
  )
}
