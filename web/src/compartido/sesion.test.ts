import { describe, expect, it } from 'vitest'
import { diasEntre, inicial, leerEstadisticas, limpiarAlSalir } from './sesion'

class AlmacenFalso implements Storage {
  private datos = new Map<string, string>()
  get length() {
    return this.datos.size
  }
  clear() {
    this.datos.clear()
  }
  getItem(clave: string) {
    return this.datos.get(clave) ?? null
  }
  key(i: number) {
    return [...this.datos.keys()][i] ?? null
  }
  removeItem(clave: string) {
    this.datos.delete(clave)
  }
  setItem(clave: string, valor: string) {
    this.datos.set(clave, valor)
  }
}

describe('diasEntre', () => {
  it('cuenta días de medianoche a medianoche', () => {
    expect(diasEntre(new Date(2026, 11, 1, 23, 50), new Date(2026, 11, 2, 0, 10))).toBe(1)
    expect(diasEntre(new Date(2026, 11, 1, 8), new Date(2026, 11, 1, 22))).toBe(0)
    expect(diasEntre(new Date(2026, 0, 1), new Date(2026, 11, 13))).toBe(346)
  })
})

describe('inicial', () => {
  it('usa la primera letra del primer nombre', () => {
    expect(inicial('ana maría López')).toBe('A')
    expect(inicial('  Élida  ')).toBe('É')
  })

  it('usa U cuando no hay nombre', () => {
    expect(inicial(null)).toBe('U')
    expect(inicial('')).toBe('U')
  })
})

describe('leerEstadisticas', () => {
  const ahora = new Date(2026, 11, 13, 12)

  it('dice «Nuevo» el primer día y 1 visita si no hay datos', () => {
    expect(leerEstadisticas(new AlmacenFalso(), ahora)).toEqual({ visitas: '1', dias: 'Nuevo' })
  })

  it('lee visitas y días desde la fecha de ingreso', () => {
    const almacen = new AlmacenFalso()
    almacen.setItem('visitCount', '7')
    almacen.setItem('joinDate', new Date(2026, 11, 3, 9).toISOString())
    expect(leerEstadisticas(almacen, ahora)).toEqual({ visitas: '7', dias: '10' })
  })

  it('no se rompe con una fecha inválida', () => {
    const almacen = new AlmacenFalso()
    almacen.setItem('joinDate', 'no es fecha')
    expect(leerEstadisticas(almacen, ahora).dias).toBe('Nuevo')
  })
})

describe('limpiarAlSalir', () => {
  it('borra todo menos joinDate, uid y email', () => {
    const almacen = new AlmacenFalso()
    almacen.setItem('joinDate', '2026-01-01T00:00:00.000Z')
    almacen.setItem('uid', 'abc')
    almacen.setItem('email', 'a@b.c')
    almacen.setItem('visitCount', '4')
    almacen.setItem('name', 'Ana')

    limpiarAlSalir(almacen)

    expect(almacen.length).toBe(3)
    expect(almacen.getItem('uid')).toBe('abc')
    expect(almacen.getItem('visitCount')).toBeNull()
  })
})
