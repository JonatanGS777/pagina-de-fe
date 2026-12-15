import { describe, expect, it } from 'vitest'
import { CATEGORIAS, LIBROS, PUENTES, RIO, libro, puentesDe } from './datos'

describe('AT a NT', () => {
  it('tiene los 66 libros en orden, 39 del AT y 27 del NT', () => {
    expect(LIBROS).toHaveLength(66)
    expect(LIBROS.map((l) => l.orden)).toEqual(Array.from({ length: 66 }, (_, i) => i + 1))
    expect(LIBROS.filter((l) => l.testamento === 'at')).toHaveLength(39)
    expect(new Set(LIBROS.map((l) => l.id)).size).toBe(66)
  })

  it('cada libro pertenece a una categoría de su testamento', () => {
    for (const l of LIBROS) {
      const c = CATEGORIAS.find((x) => x.nombre === l.categoria)
      expect(c?.testamento).toBe(l.testamento)
    }
  })

  it('cada puente va de un libro del AT a uno del NT', () => {
    for (const p of PUENTES) {
      expect(libro(p.at.libro)?.testamento, p.figura).toBe('at')
      expect(libro(p.nt.libro)?.testamento, p.figura).toBe('nt')
      expect(p.at.cita.startsWith(libro(p.at.libro)!.nombre), p.at.cita).toBe(true)
      expect(p.nt.cita.startsWith(libro(p.nt.libro)!.nombre), p.nt.cita).toBe(true)
    }
    expect(puentesDe('genesis').length).toBeGreaterThan(2)
  })

  it('el río tiene sus ocho momentos', () => {
    expect(RIO).toHaveLength(8)
  })
})
