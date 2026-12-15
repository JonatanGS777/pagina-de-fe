import { describe, expect, it } from 'vitest'
import { LINAJE, PROFECIAS, filtrar } from './datos'

describe('linaje y profecías', () => {
  it('tiene las 8 estrellas del linaje y las 100 profecías numeradas del 1 al 100', () => {
    expect(LINAJE).toHaveLength(8)
    expect(PROFECIAS.map((p) => p.n)).toEqual(Array.from({ length: 100 }, (_, i) => i + 1))
  })

  it('busca sin importar tildes ni mayúsculas', () => {
    const conTilde = filtrar(PROFECIAS, 'todas', 'Isaías')
    expect(filtrar(PROFECIAS, 'todas', 'isaias')).toEqual(conTilde)
    expect(conTilde.length).toBeGreaterThan(0)
  })

  it('combina la categoría con la búsqueda', () => {
    const r = filtrar(PROFECIAS, 'nacimiento', 'belen')
    expect(r.every((p) => p.categoria === 'nacimiento')).toBe(true)
    expect(r.map((p) => p.titulo)).toContain('Nacido en Belén')
  })
})
