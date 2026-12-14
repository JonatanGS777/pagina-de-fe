import { useCallback, useRef, useState } from 'react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { useAnclasSuaves } from '@/compartido/useAnclasSuaves'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'

export function Pagina() {
  const v = useVistos()
  useAnclasSuaves()
  const [abierta, setAbierta] = useState<number | null>(null)
  const interiores = useRef(new Map<number, HTMLDivElement>())

  const refInterior = useCallback(
    (i: number) => (el: HTMLDivElement | null) => {
      if (el) interiores.current.set(i, el)
    },
    [],
  )

  return (
    <>
      <EncabezadoSitio actual="/page/Época de Jesús/apologia-cristiana.html" />
      <Contenido
        p={{
          v,
          abierta,
          alternar: (i) => setAbierta((a) => (a === i ? null : i)),
          alto: (i) => (abierta === i ? `${interiores.current.get(i)?.scrollHeight ?? 0}px` : '0'),
          refInterior,
        }}
      />
    </>
  )
}
