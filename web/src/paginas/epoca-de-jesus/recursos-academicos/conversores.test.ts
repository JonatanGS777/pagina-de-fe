import { describe, expect, it } from 'vitest'
import { aMetros } from './conversores'

describe('aMetros', () => {
  it('convierte como la página vieja', () => {
    expect(aMetros('codos', '10')).toBe('= 4.75 metros')
    expect(aMetros('estadios', '2')).toBe('= 370 metros')
    expect(aMetros('millas', '1.5')).toBe('= 2220 metros')
  })

  it('un valor vacío o inválido cuenta como 0', () => {
    expect(aMetros('codos', '')).toBe('= 0.00 metros')
    expect(aMetros('millas', 'abc')).toBe('= 0 metros')
  })
})
