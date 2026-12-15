import { describe, expect, it } from 'vitest'
import { aModerno, gramos, hoyHebreo, inclinacion, jornales, proximaFiesta } from './mercado'

describe('el puesto del mercado', () => {
  it('convierte con un valor fijo o con un rango', () => {
    expect(aModerno('longitud', 'estadio', 2)).toBe('370 metros')
    expect(aModerno('longitud', 'codo', 10)).toBe('entre 4,5 y 5 metros')
  })

  it('50 siclos equilibran una mina', () => {
    expect(inclinacion(gramos('siclo', 50), gramos('mina', 1))).toBe(0)
    expect(inclinacion(gramos('talento', 1), gramos('mina', 1))).toBe(-1)
    expect(inclinacion(0, 0)).toBe(0)
  })

  it('cuenta los jornales', () => {
    expect(jornales('denario', 300).texto).toBe('300 días de trabajo')
    expect(jornales('siclo', 30).dias).toBe(120)
    expect(jornales('talento', 1).texto).toMatch(/años de trabajo/)
    expect(jornales('blanca', 2).texto).toMatch(/minutos de trabajo/)
  })

  it('ubica las fiestas en el calendario hebreo', () => {
    const desde = new Date(2026, 11, 15)
    expect(hoyHebreo(desde)).toBe('5 de Tevet de 5787')
    // Pésaj 5787: 15 de Nisán cae el 22 de abril de 2027.
    const pesaj = proximaFiesta('pesaj', desde)!
    expect([pesaj.getFullYear(), pesaj.getMonth(), pesaj.getDate()]).toEqual([2027, 3, 22])
  })
})
