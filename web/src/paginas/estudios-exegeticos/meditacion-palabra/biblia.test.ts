import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { AL_AZAR, cita, leerLista, leerVersiculos, libroDe, LIBROS, limpiar, TEMAS } from './biblia'
import { HERRAMIENTA, MENSAJES, PASOS, PORTADA, QUE_ES } from './contenido'
import NOTAS from './notas.fixture.json'

const RAIZ = path.resolve(__dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/meditacion-palabra.html'), 'utf8')
const VIEJA = HTML.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object')
    return Object.entries(x).flatMap(([k, v]) =>
      ['valor', 'ejemplo', 'anterior', 'pausa', 'siguiente'].includes(k) ? [] : textos(v),
    )
  return []
}

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const todos = textos([PORTADA, QUE_ES, PASOS, HERRAMIENTA, MENSAJES])
    expect(todos.length).toBeGreaterThan(60)
    for (const t of todos) expect(VIEJA, t.slice(0, 40)).toContain(t)
    // Los ejemplos de las cajas y los títulos de los botones son atributos en la página vieja.
    const h = HERRAMIENTA
    for (const a of [h.libro.ejemplo, h.capitulo.ejemplo, h.versiculo.ejemplo])
      expect(HTML).toContain(`placeholder="${a}"`)
    for (const a of [h.anterior, h.pausa, h.siguiente]) expect(HTML).toContain(`title="${a}"`)
  })
})

describe('libros', () => {
  it('reconoce nombres, abreviaturas y nombres sin tilde', () => {
    expect(LIBROS).toHaveLength(66)
    expect(libroDe('Jn')?.slug).toBe('sanjuan')
    expect(libroDe('juan')?.nombre).toBe('Juan')
    expect(libroDe('1 Cor.')?.slug).toBe('1corintios')
    expect(libroDe('Genesis')?.nombre).toBe('Génesis')
    expect(libroDe('1 Crónicas')?.slug).toBe('1crónicas')
    expect(libroDe('Cantar de los Cantares')?.slug).toBe('cantares')
    expect(libroDe('Nahum')?.slug).toBe('nahúm')
    expect(libroDe('Hezequías')).toBeNull()
    for (const l of LIBROS) expect(libroDe(l.nombre)?.slug).toBe(l.slug)
  })

  it('todas las referencias de temas y al azar son de libros conocidos', () => {
    const slugs = new Set(LIBROS.map((l) => l.slug))
    for (const r of [...AL_AZAR, ...Object.values(TEMAS).flat()]) expect(slugs.has(leerLista(r).slug), r).toBe(true)
    expect(Object.keys(TEMAS)).toEqual(HERRAMIENTA.tema.opciones.map((o) => o.valor))
  })

  it('lee versículos y arma la cita', () => {
    expect(leerVersiculos('')).toEqual({ desde: null, hasta: null })
    expect(leerVersiculos('16')).toEqual({ desde: 16, hasta: 16 })
    expect(leerVersiculos('16-18')).toEqual({ desde: 16, hasta: 18 })
    expect(leerVersiculos('18-16')).toBeNull()
    expect(leerVersiculos('a')).toBeNull()
    expect(cita({ slug: 'sanjuan', capitulo: 3, desde: 16, hasta: 16 })).toBe('Juan 3:16')
    expect(cita({ slug: 'salmos', capitulo: 23, desde: null, hasta: null })).toBe('Salmos 23')
    expect(cita({ slug: 'romanos', capitulo: 8, desde: 28, hasta: 30 })).toBe('Romanos 8:28-30')
  })
})

describe('limpiar las notas pegadas', () => {
  it('casos conocidos', () => {
    expect(
      limpiar(
        'Porque de tal manera 3.16 Ro. 5.8. 1 Jn. 4.9.amó Dios al mundo, que ha 3.16 Ro. 8.32.dado á su Hijo 3.16 cp. 1.18.unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.',
        3,
        16,
      ),
    ).toBe(
      'Porque de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.',
    )
    expect(limpiar('¿Dónde estabas cuando yo fundaba 38.4 Sal. 104.5.la tierra?', 38, 4)).toBe(
      '¿Dónde estabas cuando yo fundaba la tierra?',
    )
    expect(limpiar('y si tuviese toda 13.2la fe, 13.2 Mt. 17.20.de tal manera', 13, 2)).toBe(
      'y si tuviese toda la fe, de tal manera',
    )
    expect(limpiar('Y la tierra estaba 1.2 Jer. 4.23. desordenada y vacía', 1, 2)).toBe(
      'Y la tierra estaba desordenada y vacía',
    )
    expect(limpiar('de la tierra, 1.30 Job 39.3.y á todas las aves', 1, 30)).toBe('de la tierra, y á todas las aves')
    expect(limpiar('dispuesta 21.2 ver. 9. cp. 19.7 y 22.17.como una esposa 21.2 Is. 61.10.', 21, 2)).toBe(
      'dispuesta como una esposa',
    )
  })

  it(`en ${NOTAS.length} versículos reales no queda ninguna nota`, () => {
    for (const { c, v, t } of NOTAS) {
      const limpio = limpiar(t, c, v)
      expect(limpio, `${c}:${v} ${limpio}`).not.toMatch(new RegExp(`\\b${c}\\.${v}\\b`))
      expect(limpio, `${c}:${v} ${limpio}`).not.toMatch(/\b\d+\.\d+/)
      expect(limpio, `${c}:${v} ${limpio}`).not.toMatch(/\b(?:cp|vers?)\.|\b(?:Job|Sal|Is|Jn|Ro)\b\.?\s\d/)
      // No se come texto: lo limpio es más corto, pero nunca menos de una quinta parte del original.
      expect(limpio.length).toBeGreaterThan(t.length / 5)
    }
  })
})
