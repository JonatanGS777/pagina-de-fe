import { useState } from 'react'
import { OPCIONES_REVEAL } from '@/compartido/useReveal'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos(OPCIONES_REVEAL)
  const [pestana, setPestana] = useState('personajes')
  const [abiertos, setAbiertos] = useState<ReadonlySet<string>>(() => new Set())

  const elegir = (id: string) => {
    setPestana(id)
    setAbiertos((previos) => new Set(previos).add(id))
  }

  return <Contenido p={{ v, pestana, elegir, abiertos }} />
}
