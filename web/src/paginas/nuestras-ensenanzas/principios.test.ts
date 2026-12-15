import { describe, expect, it } from 'vitest'
import { PRINCIPIOS } from './principios'

describe('principios de nuestras enseñanzas', () => {
  it('son seis, cada uno con su texto y dos versículos con cita', () => {
    expect(PRINCIPIOS).toHaveLength(6)
    for (const p of PRINCIPIOS) {
      expect(p.texto.length).toBeGreaterThan(80)
      expect(p.versiculos).toHaveLength(2)
      for (const v of p.versiculos) {
        expect(v.cita).toMatch(/^\d?\s?[A-ZÁÉÍÓÚ][a-záéíóúñ]+ \d+:\d+(-\d+)?$/)
        expect(v.texto).not.toMatch(/^["«]|["»]$/)
      }
    }
  })

  it('el nombre de cada piedra cabe en la hilada', () => {
    for (const p of PRINCIPIOS) expect(p.piedra.length).toBeLessThanOrEqual(14)
  })

  it('no usa la raya larga', () => {
    expect(JSON.stringify(PRINCIPIOS)).not.toContain(String.fromCharCode(0x2014))
  })
})
