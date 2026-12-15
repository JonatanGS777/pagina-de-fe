import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { Contenido } from './Contenido'

const irALinea = () => {
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('linaje')?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto' })
}

export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/estudio-contemporaneo.html" />
      <Contenido p={{ irALinea }} />
    </>
  )
}
