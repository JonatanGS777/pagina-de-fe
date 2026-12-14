import { OPCIONES_REVEAL } from '@/compartido/useReveal'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos(OPCIONES_REVEAL)
  return <Contenido p={{ v }} />
}
