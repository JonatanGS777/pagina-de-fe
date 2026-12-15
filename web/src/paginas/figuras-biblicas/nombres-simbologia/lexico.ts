// Lógica del diccionario de nombres, sin React, para probarla sola.
import { CATEGORIAS, NOMBRES, type Categoria, type Nombre } from './nombres'

/** Sin tildes ni mayúsculas; cada letra sigue en su sitio para poder resaltar. */
export const normalizar = (texto: string) =>
  [...texto].map((c) => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().charAt(0) || c).join('')

/** Identificador estable de cada entrada; «José» aparece dos veces, por eso lleva su época. */
export function idDe(n: Nombre) {
  const base = normalizar(n.nombre)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const repetido = NOMBRES.filter((m) => m.nombre === n.nombre).length > 1
  return repetido ? `${base}-${n.categoria}` : base
}

export type Idioma = 'hebreo' | 'griego'

/** En qué escritura aparece el nombre original (puede tener las dos). */
export function idiomas(n: Nombre): Idioma[] {
  const lista: Idioma[] = []
  if (/[֐-׿]/.test(n.original)) lista.push('hebreo')
  if (/[Ͱ-Ͽἀ-῿]/.test(n.original)) lista.push('griego')
  return lista
}

/** «אָדָם (Adam)» → [{ escritura: 'אָדָם', translit: 'Adam' }]; los nombres dobles dan dos. */
export function formas(n: Nombre) {
  return n.original.split(' / ').map((parte) => {
    const m = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(parte.trim())
    return m ? { escritura: m[1], translit: m[2] } : { escritura: parte.trim(), translit: '' }
  })
}

const coleccion = new Intl.Collator('es', { sensitivity: 'base' })

/** Letra del índice: la primera, sin tilde. */
export const letraDe = (n: Nombre) => normalizar(n.nombre).charAt(0).toUpperCase()

export const ORDENADOS = [...NOMBRES].sort((a, b) => coleccion.compare(a.nombre, b.nombre))

export interface Filtro {
  busqueda: string
  categoria: Categoria | 'todas'
  idioma: Idioma | 'todos'
}

export function filtrar({ busqueda, categoria, idioma }: Filtro, lista = ORDENADOS) {
  const q = normalizar(busqueda.trim())
  return lista.filter(
    (n) =>
      (categoria === 'todas' || n.categoria === categoria) &&
      (idioma === 'todos' || idiomas(n).includes(idioma)) &&
      (!q ||
        normalizar(
          [n.nombre, n.original, n.significado, n.referencia, n.nota, CATEGORIAS[n.categoria]].join(' '),
        ).includes(q)),
  )
}

/** Parte un texto en trozos marcados donde aparece la búsqueda (sin importar tildes). */
export function trozos(texto: string, busqueda: string): { texto: string; marcado: boolean }[] {
  const q = normalizar(busqueda.trim())
  if (!q) return [{ texto, marcado: false }]
  const n = normalizar(texto)
  const salida: { texto: string; marcado: boolean }[] = []
  let desde = 0
  for (let i = n.indexOf(q); i >= 0; i = n.indexOf(q, i + q.length)) {
    if (i > desde) salida.push({ texto: texto.slice(desde, i), marcado: false })
    salida.push({ texto: texto.slice(i, i + q.length), marcado: true })
    desde = i + q.length
  }
  if (desde < texto.length) salida.push({ texto: texto.slice(desde), marcado: false })
  return salida
}

/** Las frases entre comillas del significado, tal como se escriben: «Yahvé salva», «amado»... */
const frasesOriginales = (n: Nombre) => [...n.significado.matchAll(/"([^"]+)"/g)].map((m) => m[1])
const frases = (n: Nombre) => frasesOriginales(n).map(normalizar)

/** Otros nombres que comparten alguna frase de su significado, con la frase compartida. */
export function relacionados(n: Nombre) {
  const propias = new Set(frases(n))
  const salida: { nombre: Nombre; frase: string }[] = []
  for (const m of NOMBRES) {
    if (m === n) continue
    const comun = frases(m).find((f) => propias.has(f) && f !== normalizar(n.nombre) && f !== normalizar(m.nombre))
    if (comun) salida.push({ nombre: m, frase: frasesOriginales(m).find((f) => normalizar(f) === comun) ?? comun })
  }
  return salida
}

/** Nombres que cambiaron en el relato bíblico, tal como lo cuenta cada ficha. */
export const CAMBIOS = [
  {
    antes: 'Abram',
    despues: 'Abraham',
    motivo: 'De «padre exaltado» a «padre de multitudes»',
    referencia: 'Génesis 17:5',
    entrada: 'Abraham',
  },
  {
    antes: 'Sarai',
    despues: 'Sara',
    motivo: 'De «princesa» a «princesa de multitudes»',
    referencia: 'Génesis 17:15',
    entrada: 'Sara',
  },
  {
    antes: 'Jacob',
    despues: 'Israel',
    motivo: 'El que tomaba el talón recibe un nombre nuevo',
    referencia: 'Génesis 32:28',
    entrada: 'Jacob',
  },
  {
    antes: 'Noemí',
    despues: 'Mara',
    motivo: 'Tras sus pérdidas pidió ser llamada «amarga»',
    referencia: 'Rut 1:20',
    entrada: 'Noemí',
  },
  {
    antes: 'Simón',
    despues: 'Pedro',
    motivo: 'De «el que oye» a «roca», nombre dado por Jesús',
    referencia: 'Juan 1:42',
    entrada: 'Pedro',
  },
  {
    antes: 'Saulo',
    despues: 'Pablo',
    motivo: 'Su nombre romano, con su nueva misión',
    referencia: 'Hechos 13:9',
    entrada: 'Pablo',
  },
]
