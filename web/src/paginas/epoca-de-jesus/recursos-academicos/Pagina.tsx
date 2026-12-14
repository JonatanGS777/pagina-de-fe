import { useState } from 'react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'
import { aMetros } from './conversores'
import type { Conversor } from './estado'

export function Pagina() {
  const v = useVistos()
  const [pestana, setPestana] = useState('longitud')
  const [valores, setValores] = useState<Record<Conversor, string>>({ codos: '', estadios: '', millas: '' })
  const [tocados, setTocados] = useState<ReadonlySet<Conversor>>(() => new Set())

  const elegir = (id: string) => {
    setPestana(id)
    // Como antes: baja hasta la sección, dejando 150 px para el encabezado y las pestañas.
    requestAnimationFrame(() => {
      const seccion = document.getElementById(id)
      if (seccion) window.scrollTo({ top: seccion.offsetTop - 150, behavior: 'smooth' })
    })
  }

  const cambiar = (conversor: Conversor, valor: string) => {
    setValores((previos) => ({ ...previos, [conversor]: valor }))
    setTocados((previos) => new Set(previos).add(conversor))
  }

  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/recursos-academicos.html" />
      <Contenido
        p={{
          v,
          pestana,
          elegir,
          valores,
          cambiar,
          resultado: (c) => (tocados.has(c) ? aMetros(c, valores[c]) : null),
        }}
      />
    </>
  )
}
