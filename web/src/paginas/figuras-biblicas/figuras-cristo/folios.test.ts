import { describe, expect, it } from 'vitest'
import { FIGURAS } from './figuras'
import { capital, rondas, tapar } from './folios'

// Azar fijo para que las rondas salgan siempre igual.
function semilla(n: number) {
  return () => {
    n = (n * 16807) % 2147483647
    return n / 2147483647
  }
}

describe('figuras de Cristo', () => {
  it('son 27 en cuatro clases, con ids únicos', () => {
    expect(FIGURAS).toHaveLength(27)
    expect(new Set(FIGURAS.map((f) => f.id)).size).toBe(27)
  })

  it('la capital es la primera letra del nombre sin artículo', () => {
    expect(capital('La rosa de Sarón')).toBe('R')
    expect(capital('Adán')).toBe('A')
  })

  it('el juego tapa el nombre de la figura', () => {
    const cordero = FIGURAS.find((f) => f.nombre === 'El cordero')!
    expect(tapar(cordero.descripcion, cordero)).not.toMatch(/cordero/i)
  })

  it('cada ronda tiene cuatro opciones distintas y una es la correcta', () => {
    for (const r of rondas(8, semilla(7))) {
      expect(r.opciones).toHaveLength(4)
      expect(new Set(r.opciones.map((o) => o.id)).size).toBe(4)
      expect(r.opciones).toContain(r.figura)
    }
  })
})
