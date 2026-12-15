import { describe, expect, it } from 'vitest'
import { ANCHO_EPOCA, ENFOQUES, EPOCAS, INTERPRETES, lugarDe } from './enfoques'

describe('enfoques e intérpretes de Cantares', () => {
  it('la tipología queda en el centro, entre la alegoría y la lectura literal', () => {
    const lugar = Object.fromEntries(ENFOQUES.map((e) => [e.id, e.lugar]))
    expect(lugar.alegorico).toBeLessThan(lugar.tipologico)
    expect(lugar.tipologico).toBeLessThan(lugar.literal)
    for (const e of ENFOQUES) expect(e.fortalezas.length && e.debilidades.length).toBeTruthy()
  })

  it('cada intérprete se dibuja dentro de la franja de su época', () => {
    for (const i of INTERPRETES) {
      const n = EPOCAS.findIndex((x) => x.id === i.epoca)
      expect(lugarDe(i)).toBeGreaterThanOrEqual(n * ANCHO_EPOCA)
      expect(lugarDe(i)).toBeLessThanOrEqual((n + 1) * ANCHO_EPOCA)
    }
  })
})
