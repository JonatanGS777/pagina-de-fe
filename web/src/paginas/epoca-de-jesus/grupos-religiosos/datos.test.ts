import { describe, expect, it } from 'vitest'
import { GRUPOS } from './datos'

describe('mesa del archivista', () => {
  it('tiene los seis grupos con los cuatro datos del cuadro', () => {
    expect(GRUPOS).toHaveLength(6)
    for (const g of GRUPOS) {
      for (const dato of [g.teologia, g.roma, g.social, g.practica]) expect(dato.every(Boolean)).toBe(true)
    }
  })

  it('el eje va de los herodianos (colaborar) a los zelotes (resistir)', () => {
    const orden = [...GRUPOS].sort((a, b) => a.eje - b.eje).map((g) => g.id)
    expect(orden[0]).toBe('herodianos')
    expect(orden.at(-1)).toBe('zelotes')
  })
})
