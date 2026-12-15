import { describe, expect, it } from 'vitest'
import { CAMPAMENTOS, CUBIERTAS, ESTACIONES, LECTURAS, LEVITAS } from './datos'

describe('el tabernáculo', () => {
  it('el sacerdote avanza de la puerta al arca, siempre hacia adelante', () => {
    expect(ESTACIONES).toHaveLength(10)
    expect(ESTACIONES[0].id).toBe('puerta')
    expect(ESTACIONES.at(-1)?.id).toBe('arca')
    const xs = ESTACIONES.map((e) => e.x)
    expect(xs).toEqual([...xs].sort((a, b) => a - b))
    for (const e of ESTACIONES) expect(e.enlaces3d.length).toBeGreaterThan(0)
  })

  it('el campamento tiene doce tribus en cuatro lados y levitas en cada lado', () => {
    expect(CAMPAMENTOS.flatMap((c) => c.tribus)).toHaveLength(12)
    expect(new Set(CAMPAMENTOS.map((c) => c.lado)).size).toBe(4)
    expect(new Set(LEVITAS.map((l) => l.lado)).size).toBe(4)
  })

  it('tiene cuatro cubiertas y seis lecturas', () => {
    expect(CUBIERTAS).toHaveLength(4)
    expect(LECTURAS).toHaveLength(6)
  })
})
