import { useState } from 'react'
import { OPCIONES_REVEAL } from '@/compartido/useReveal'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos(OPCIONES_REVEAL)
  const [unidad, setUnidad] = useState<'codos' | 'metros'>('codos')
  return <Contenido p={{ v, unidad, cambiarUnidad: setUnidad }} />
}
