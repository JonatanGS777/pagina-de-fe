import { GRUPOS, type Idioma } from './contenido'

export interface Ficha {
  id: string
  tipo: string
  titulo: string
  autor: string
  texto: string
  idiomas: Idioma[]
  url: string
}

/** Las 30 fichas del fichero: primero los diccionarios, después los comentarios. */
export const FICHAS: Ficha[] = GRUPOS.flatMap((g) =>
  g.recursos.map((r, i) => ({ ...r, id: `${g.id}-${i + 1}`, tipo: g.id })),
)

export const IDIOMAS: Idioma[] = ['hebreo', 'arameo', 'griego']

/** Minúsculas y sin tildes. */
export function normalizar(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export interface Consulta {
  texto: string
  tipo: string // 'todos' o el id del grupo
  idioma: Idioma | 'todos'
}

/** Todas las palabras buscadas deben aparecer en el título, el autor o la descripción. */
export function coincide(f: Ficha, c: Consulta): boolean {
  if (c.tipo !== 'todos' && f.tipo !== c.tipo) return false
  if (c.idioma !== 'todos' && !f.idiomas.includes(c.idioma)) return false
  const palabras = normalizar(c.texto).split(/\s+/).filter(Boolean)
  if (!palabras.length) return true
  const pajar = normalizar(`${f.titulo} ${f.autor} ${f.texto}`)
  return palabras.every((p) => pajar.includes(p))
}

export function buscar(c: Consulta): Ficha[] {
  return FICHAS.filter((f) => coincide(f, c))
}

/** Cuántas fichas quedarían con otro tipo o idioma, sin tocar el resto de la consulta. */
export function cuantas(c: Consulta, cambio: Partial<Consulta>): number {
  return buscar({ ...c, ...cambio }).length
}
