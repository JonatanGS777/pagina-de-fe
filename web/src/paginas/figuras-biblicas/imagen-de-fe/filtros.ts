import type { Escena } from './escenas'

export interface Filtros {
  testamento: string
  categoria: string
  busqueda: string
}

/** Sin tildes, en minúsculas y sin espacios a los lados. */
export const normalizar = (valor: string) =>
  valor.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export function coincide(e: Escena, f: Filtros): boolean {
  const pajar = normalizar(`${e.title} ${e.reference} ${e.description} ${e.category}`)
  return (
    (f.testamento === 'all' || e.testament === f.testamento) &&
    (f.categoria === 'all' || e.category === f.categoria) &&
    (!f.busqueda || pajar.includes(normalizar(f.busqueda)))
  )
}

/** Categorías en orden de aparición, con cuántas escenas tiene cada una. */
export function categorias(escenas: Escena[]): { nombre: string; total: number }[] {
  const conteo = new Map<string, number>()
  escenas.forEach((e) => conteo.set(e.category, (conteo.get(e.category) ?? 0) + 1))
  return [...conteo].map(([nombre, total]) => ({ nombre, total }))
}

export const dosCifras = (n: number) => String(n).padStart(2, '0')

export const rutaImagen = (e: Escena) => `/page/Figuras Bíblicas/images/imagen-de-fe/gallery/scene-${dosCifras(e.id)}.webp`
