import { Fragment } from 'react'
import { tramos } from './consulta'

/** Pinta el texto con cada aparición de la búsqueda resaltada. */
export function Resaltado({ texto, busqueda }: { texto: string; busqueda: string }) {
  const marcas = tramos(texto, busqueda)
  if (marcas.length === 0) return <>{texto}</>
  const piezas = []
  let desde = 0
  for (const [a, b] of marcas) {
    if (a > desde) piezas.push(<Fragment key={`t${desde}`}>{texto.slice(desde, a)}</Fragment>)
    piezas.push(<mark key={`m${a}`}>{texto.slice(a, b)}</mark>)
    desde = b
  }
  if (desde < texto.length) piezas.push(<Fragment key={`t${desde}`}>{texto.slice(desde)}</Fragment>)
  return <>{piezas}</>
}

/** Pinta **negrita** (las observaciones de la página vieja usaban <strong>). */
export function Negritas({ texto }: { texto: string }) {
  return (
    <>
      {texto
        .split(/\*\*(.+?)\*\*/)
        .map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : <Fragment key={i}>{t}</Fragment>))}
    </>
  )
}
