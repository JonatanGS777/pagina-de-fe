import { CATEGORIAS, type Nombre } from './nombres'

/** Todo el texto visible de una tarjeta, como el innerText que buscaba la página vieja. */
export const textoDeTarjeta = (n: Nombre) =>
  [n.nombre, n.original, n.significado, n.referencia, n.nota, CATEGORIAS[n.categoria]].join('\n').toLowerCase()

/** La consulta ya viene en minúsculas; vacía = todas coinciden. */
export const coincide = (n: Nombre, consulta: string) => !consulta || textoDeTarjeta(n).includes(consulta)

/** Parte el nombre en [antes, resaltado, después] según la consulta (sin distinguir mayúsculas). */
export function resaltar(nombre: string, consulta: string): [string, string, string] | null {
  if (!consulta) return null
  const i = nombre.toLowerCase().indexOf(consulta)
  if (i < 0) return null
  return [nombre.slice(0, i), nombre.slice(i, i + consulta.length), nombre.slice(i + consulta.length)]
}
