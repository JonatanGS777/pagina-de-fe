import { useState } from 'react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos()
  const [pestana, setPestana] = useState('longitud')

  const elegir = (id: string) => {
    setPestana(id)
    // Baja hasta la sección, dejando 150 px para el encabezado y las pestañas. Antes medía
    // desde el contenedor y no bajaba lo suficiente.
    requestAnimationFrame(() => {
      const seccion = document.getElementById(id)
      if (seccion) window.scrollTo({ top: seccion.getBoundingClientRect().top + window.scrollY - 150, behavior: 'smooth' })
    })
  }

  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/recursos-academicos.html" />
      <Contenido
        p={{
          v,
          pestana,
          elegir,
        }}
      />
    </>
  )
}
