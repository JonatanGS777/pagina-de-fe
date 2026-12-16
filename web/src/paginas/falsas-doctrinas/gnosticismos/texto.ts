import { ASPECTOS, SECCIONES, type Bloque, type Seccion } from './contenido'

export type Trozo =
  | { tipo: 'texto'; texto: string; estilo?: 'cursiva' | 'negrita' }
  | { tipo: 'cita'; cita: string; vista: string; libro: string }
  | { tipo: 'termino'; clave: string; vista: string }

/** Libros en el orden de la Biblia, con las abreviaturas que usa el texto. */
const LIBROS: [string, string[]][] = [
  ['Génesis', ['Gen']],
  ['Proverbios', []],
  ['Marcos', ['Mc']],
  ['Lucas', ['Lc']],
  ['Juan', ['Jn']],
  ['Hechos', ['Hch']],
  ['Romanos', ['Rom']],
  ['1 Corintios', ['1 Cor']],
  ['Gálatas', ['Gál']],
  ['Efesios', ['Ef']],
  ['Colosenses', ['Col']],
  ['1 Timoteo', ['1 Tim']],
  ['Tito', ['Tit']],
  ['2 Pedro', ['2 Pe']],
  ['1 Juan', ['1 Jn']],
  ['2 Juan', ['2 Jn']],
  ['Judas', ['Jud']],
  ['Apocalipsis', ['Ap']],
]

const NOMBRE = new Map<string, string>()
for (const [nombre, abreviaturas] of LIBROS) {
  NOMBRE.set(nombre, nombre)
  for (const a of abreviaturas) NOMBRE.set(a, nombre)
}
const ORDEN = LIBROS.map(([nombre]) => nombre)

/** «1 Jn 4:2-3» → «1 Juan»; «Proverbios 8» → «Proverbios». */
export function libroDe(cita: string): string {
  const base = cita.replace(/\s+\d+(:[\d\s,–-]+)?$/, '').trim()
  const nombre = NOMBRE.get(base)
  if (!nombre) throw new Error(`Libro desconocido en la cita «${cita}»`)
  return nombre
}

const MARCAS = /\{([^}|]+)(?:\|([^}]+))?\}|\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\*\*(.+?)\*\*|_(.+?)_/g

/** Parte un texto con marcas en trozos para pintarlo. */
export function trozos(texto: string): Trozo[] {
  const salida: Trozo[] = []
  let desde = 0
  for (const m of texto.matchAll(MARCAS)) {
    if (m.index > desde) salida.push({ tipo: 'texto', texto: texto.slice(desde, m.index) })
    if (m[1]) salida.push({ tipo: 'cita', cita: m[1], vista: m[2] ?? m[1], libro: libroDe(m[1]) })
    else if (m[3]) salida.push({ tipo: 'termino', clave: m[3], vista: m[4] ?? m[3] })
    else if (m[5]) salida.push({ tipo: 'texto', texto: m[5], estilo: 'negrita' })
    else salida.push({ tipo: 'texto', texto: m[6], estilo: 'cursiva' })
    desde = m.index + m[0].length
  }
  if (desde < texto.length) salida.push({ tipo: 'texto', texto: texto.slice(desde) })
  return salida
}

/** El texto tal como se lee, sin marcas. */
export function textoPlano(texto: string): string {
  return trozos(texto)
    .map((t) => (t.tipo === 'texto' ? t.texto : t.vista))
    .join('')
}

/**
 * Minúsculas y sin tildes, letra por letra: el resultado tiene el mismo largo
 * que el original, así las posiciones sirven para resaltar en el texto original.
 */
export function normalizar(s: string): string {
  return Array.from(s, (c) => {
    const base = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    return base.length === 1 ? base.toLowerCase() : c.toLowerCase()
  }).join('')
}

/** Posiciones [inicio, fin) de cada coincidencia de la consulta en el texto. */
export function coincidencias(texto: string, consulta: string): [number, number][] {
  const aguja = normalizar(consulta.trim())
  if (aguja.length < 2) return []
  const pajar = normalizar(texto)
  const salida: [number, number][] = []
  let i = pajar.indexOf(aguja)
  while (i !== -1) {
    salida.push([i, i + aguja.length])
    i = pajar.indexOf(aguja, i + aguja.length)
  }
  return salida
}

/** Todos los textos con marcas de una sección, incluida la tabla y los códices. */
export function textosDe(seccion: Seccion): string[] {
  const deBloque = (b: Bloque): string[] => {
    switch (b.tipo) {
      case 'p':
      case 'h3':
      case 'h4':
        return [b.texto]
      case 'lista':
        return b.items
      case 'comparador':
        return ASPECTOS.flatMap((a) => [a.aspecto, a.gnostica, a.ortodoxa])
      case 'fases':
        return b.fases.flatMap((f) => [f.periodo, f.intro, ...f.items])
      case 'codices':
        return b.codices.flatMap((c) => [c.titulo, ...c.parrafos])
    }
  }
  return [seccion.titulo, ...seccion.bloques.flatMap(deBloque)]
}

/**
 * Lo que pinta un texto como resaltado: coincidencias de la búsqueda en el
 * texto que se ve (sin contar las citas) más las citas del libro elegido.
 */
function hallazgosEn(texto: string, consulta: string, libro: string | null): number {
  let n = 0
  for (const t of trozos(texto)) {
    if (t.tipo === 'cita') {
      if (libro) n += t.libro === libro ? 1 : 0
      else n += coincidencias(t.vista, consulta).length
    } else if (!libro) {
      n += coincidencias(t.tipo === 'texto' ? t.texto : t.vista, consulta).length
    }
  }
  return n
}

/** Cuántos hallazgos hay en cada sección. */
export function hallazgosPorSeccion(consulta: string, libro: string | null): Record<string, number> {
  const salida: Record<string, number> = {}
  for (const s of SECCIONES) {
    salida[s.id] = textosDe(s).reduce((n, t) => n + hallazgosEn(t, consulta, libro), 0)
  }
  return salida
}

/** Libros citados en la página, en el orden de la Biblia, con cuántas veces aparecen. */
export function librosCitados(): { libro: string; veces: number }[] {
  const veces = new Map<string, number>()
  for (const s of SECCIONES) {
    for (const t of textosDe(s)) {
      for (const tr of trozos(t)) {
        if (tr.tipo === 'cita') veces.set(tr.libro, (veces.get(tr.libro) ?? 0) + 1)
      }
    }
  }
  return [...veces]
    .map(([libro, n]) => ({ libro, veces: n }))
    .sort((a, b) => ORDEN.indexOf(a.libro) - ORDEN.indexOf(b.libro))
}
