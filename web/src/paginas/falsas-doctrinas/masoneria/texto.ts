import { INTRODUCCION, SECCIONES } from './contenido'

/**
 * Las órdenes y grupos que nombra el texto, agrupados para el mapa.
 * Cada patrón se busca en el texto en minúsculas y sin tildes; solo se usan
 * nombres que aparecen en la página, así el mapa no añade nada al contenido.
 */
export interface Orden {
  id: string
  nombre: string
  patron: RegExp
}

export interface Grupo {
  id: string
  nombre: string
  ordenes: Orden[]
}

export const GRUPOS: Grupo[] = [
  {
    id: 'caballeria',
    nombre: 'Órdenes de caballería',
    ordenes: [
      { id: 'malta', nombre: 'Orden de Malta', patron: /orden de malta|orden militar de malta|caballeros de malta/g },
      { id: 'templarios', nombre: 'Caballeros Templarios', patron: /templarios/g },
      { id: 'jarretera', nombre: 'Orden de la Jarretera', patron: /orden de la jarretera/g },
      { id: 'san-juan', nombre: 'Orden de San Juan', patron: /orden de san juan/g },
      {
        id: 'san-jorge',
        nombre: 'Orden Constantiniana de San Jorge',
        patron: /orden militar sagrada constantiniana de san jorge/g,
      },
      { id: 'montesa', nombre: 'Orden de Montesa', patron: /orden de montesa/g },
      { id: 'santo-sepulcro', nombre: 'Orden del Santo Sepulcro', patron: /orden del santo sepulcro/g },
      { id: 'circulo-de-oro', nombre: 'Caballeros del Círculo de Oro', patron: /caballeros del circulo de oro/g },
    ],
  },
  {
    id: 'logias',
    nombre: 'Ritos y logias',
    ordenes: [
      { id: 'rito-escoces', nombre: 'Rito Escocés', patron: /rito escoces/g },
      { id: 'rito-york', nombre: 'Rito de York', patron: /rito de york/g },
      {
        id: 'logia-inglaterra',
        nombre: 'Gran Logia de Inglaterra',
        patron: /gran logia de inglaterra|logia madre de inglaterra|logia madre inglesa/g,
      },
      { id: 'logia-escocia', nombre: 'Gran Logia de Escocia', patron: /gran logia de escocia/g },
      { id: 'logia-irlanda', nombre: 'Gran Logia de Irlanda', patron: /gran logia de irlanda/g },
      { id: 'logia-americana', nombre: 'Gran Logia Americana', patron: /gran logia americana/g },
      { id: 'gran-oriente', nombre: 'Gran Oriente de Italia', patron: /gran oriente de italia/g },
      { id: 'mark-master', nombre: 'Mark Master', patron: /mark master/g },
    ],
  },
  {
    id: 'ocultas',
    nombre: 'Sociedades ocultas',
    ordenes: [
      { id: 'iluminados', nombre: 'Iluminados', patron: /iluminados|illuminati/g },
      { id: 'rosacruces', nombre: 'Rosacruces', patron: /rosacruz|rosacruces/g },
      { id: 'hermetica', nombre: 'Orden Hermética', patron: /orden hermetica/g },
      { id: 'asesinos', nombre: 'Al-Hashashin', patron: /al-hashashin|asesinos/g },
      { id: 'royal-society', nombre: 'Royal Society', patron: /royal society|royal institute/g },
      { id: 'cienciologos', nombre: 'Cienciólogos', patron: /cienciologos/g },
    ],
  },
  {
    id: 'roma',
    nombre: 'Roma',
    ordenes: [
      { id: 'roma', nombre: 'Roma y el Vaticano', patron: /iglesia catolica romana|vaticano|papa de roma|\broma\b/g },
      { id: 'jesuitas', nombre: 'Jesuitas', patron: /jesuitas/g },
    ],
  },
]

export const ORDENES = GRUPOS.flatMap((g) => g.ordenes.map((o) => ({ ...o, grupo: g.id })))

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

/** Tramos [desde, hasta) del texto donde aparece la orden. */
export function tramos(texto: string, orden: Orden): [number, number][] {
  const plano = normalizar(texto)
  return Array.from(plano.matchAll(orden.patron), (m) => [m.index, m.index + m[0].length] as [number, number])
}

// Iniciales y abreviaturas tras las que un punto no cierra la oración.
const NO_CIERRA = /(?:^|[\s(])(?:[A-Z]|St)\.$/

/** Parte un párrafo en oraciones; unidas otra vez dan el párrafo exacto. */
export function oraciones(parrafo: string): string[] {
  const piezas = parrafo.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡"«])/)
  const salida: string[] = []
  for (const p of piezas) {
    const anterior = salida[salida.length - 1]
    if (anterior !== undefined && NO_CIERRA.test(anterior)) salida[salida.length - 1] = `${anterior} ${p}`
    else salida.push(p)
  }
  return salida
}

/** Un párrafo de la página con su dirección: sección e índice. */
export interface Parrafo {
  /** id del elemento en la página, para bajar hasta él. */
  ancla: string
  seccion: string
  numero: number
  texto: string
}

export const PARRAFOS: Parrafo[] = [
  ...INTRODUCCION.map((texto, i) => ({ ancla: `p-introduccion-${i}`, seccion: 'introduccion', numero: 0, texto })),
  ...SECCIONES.flatMap((s) =>
    s.bloques.map((b, i) => ({ ancla: `p-${s.id}-${i}`, seccion: s.id, numero: s.numero, texto: b.texto })),
  ),
]

export interface Mencion {
  parrafo: Parrafo
  oracion: string
}

/** Las oraciones de la página que nombran la orden, en el orden en que se leen. */
export function mencionesDe(orden: Orden): Mencion[] {
  return PARRAFOS.flatMap((parrafo) =>
    oraciones(parrafo.texto)
      .filter((o) => tramos(o, orden).length > 0)
      .map((oracion) => ({ parrafo, oracion })),
  )
}

/** Cuántas oraciones nombran cada orden. */
export const CUENTAS: Record<string, number> = Object.fromEntries(ORDENES.map((o) => [o.id, mencionesDe(o).length]))
