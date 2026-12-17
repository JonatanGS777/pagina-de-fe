import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { AVISO, GRUPOS, INFO_TITULO, LEMA, OBSERVACIONES, TITULO } from './contenido'
import { ALFABETICO, buscar, LETRAS, letraDe, normalizar, tramos } from './consulta'

// La página vieja, que sigue en la raíz del repositorio.
const VIEJA = fs
  .readFileSync(path.resolve(__dirname, '../../../../../page/Falsas Doctrinas/sectas-anticristianas.html'), 'utf8')
  .replace(/<\/?strong>/g, '**')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const textos = [
      TITULO,
      LEMA,
      AVISO,
      INFO_TITULO,
      ...GRUPOS.flatMap((g) => [g.nombre, ...g.puntos, g.info]),
      OBSERVACIONES.titulo,
      ...OBSERVACIONES.solas,
      ...OBSERVACIONES.puntos,
    ]
    for (const t of textos) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('tiene los 15 grupos, cada uno con sus 2 puntos, y las cinco solas', () => {
    expect(GRUPOS).toHaveLength(15)
    for (const g of GRUPOS) expect(g.puntos, g.nombre).toHaveLength(2)
    expect(OBSERVACIONES.solas).toHaveLength(5)
  })

  it('los ids son únicos y sirven de ancla', () => {
    const ids = GRUPOS.map((g) => g.id)
    expect(new Set(ids).size).toBe(15)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })
})

describe('consulta', () => {
  it('ordena como un diccionario, sin que las tildes cambien el orden', () => {
    const nombres = ALFABETICO.map((g) => normalizar(g.nombre))
    expect(nombres).toEqual([...nombres].sort())
    expect(ALFABETICO[0].nombre).toBe('Ciencia Cristiana')
  })

  it('cada letra del índice tiene entradas', () => {
    for (const l of LETRAS) expect(ALFABETICO.some((g) => letraDe(g) === l)).toBe(true)
  })

  it('busca sin importar tildes ni mayúsculas', () => {
    expect(buscar('jehova').map((h) => h.grupo.id)).toEqual(['testigos-de-jehova'])
    expect(
      buscar('COREA')
        .map((h) => h.grupo.id)
        .sort(),
    ).toEqual(['iglesia-de-dios-smm', 'iglesia-de-la-unificacion'])
  })

  it('dice dónde encontró la búsqueda', () => {
    const [h] = buscar('Kardec')
    expect(h).toMatchObject({ enNombre: true, enPuntos: false, enInfo: true })
  })

  it('sin búsqueda muestra las 15 entradas', () => {
    expect(buscar('  ')).toHaveLength(15)
  })

  it('marca cada aparición para resaltarla', () => {
    expect(tramos('Trinidad y trinidad', 'trinidad')).toEqual([
      [0, 8],
      [11, 19],
    ])
    expect(tramos('Nación', 'nacion')).toEqual([[0, 6]])
  })
})
