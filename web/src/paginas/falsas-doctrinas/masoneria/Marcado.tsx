import { Fragment } from 'react'
import { tramos, type Orden } from './texto'

/** Parte el texto en trozos normales y resaltados según los tramos dados. */
function partir(texto: string, marcas: [number, number][]) {
  const salida: { texto: string; marca: boolean }[] = []
  let desde = 0
  for (const [a, b] of marcas) {
    if (a > desde) salida.push({ texto: texto.slice(desde, a), marca: false })
    salida.push({ texto: texto.slice(a, b), marca: true })
    desde = b
  }
  if (desde < texto.length) salida.push({ texto: texto.slice(desde), marca: false })
  return salida
}

/** Pinta _cursiva_ dentro de un trozo. */
function Cursivas({ texto }: { texto: string }) {
  return <>{texto.split(/_(.+?)_/).map((t, i) => (i % 2 ? <em key={i}>{t}</em> : <Fragment key={i}>{t}</Fragment>))}</>
}

/** Un texto de la página, con la orden elegida resaltada donde aparece. */
export function Texto({ texto, orden }: { texto: string; orden?: Orden | null }) {
  const marcas = orden ? tramos(texto, orden) : []
  if (marcas.length === 0) return <Cursivas texto={texto} />
  return (
    <>
      {partir(texto, marcas).map((t, i) =>
        t.marca ? (
          <mark key={i}>
            <Cursivas texto={t.texto} />
          </mark>
        ) : (
          <Cursivas key={i} texto={t.texto} />
        ),
      )}
    </>
  )
}
