import { describe, expect, it } from 'vitest'
import { SACRIFICIOS, corderos } from './sacrificios'

describe('los sacrificios', () => {
  it('son cinco: tres voluntarios y dos obligatorios', () => {
    expect(SACRIFICIOS).toHaveLength(5)
    expect(SACRIFICIOS.filter((s) => s.clase === 'voluntaria').map((s) => s.id)).toEqual(['holocausto', 'vegetal', 'paz'])
  })

  it('el holocausto se quemaba entero y solo el de paz alimentaba al oferente', () => {
    expect(SACRIFICIOS[0].fuego.cantidad).toBe('todo')
    expect(SACRIFICIOS.filter((s) => s.oferente.cantidad !== 'nada').map((s) => s.id)).toEqual(['paz'])
  })

  it('cuenta dos corderos por día', () => {
    expect(corderos(1)).toBe(730)
    expect(corderos(1500)).toBe(1_095_000)
  })
})
