import { describe, expect, it } from 'vitest'
import { codigoDe, mensajeDe } from './mensajes'

describe('mensajes de inicio de sesión', () => {
  it('lee el código de un error de Firebase', () => {
    expect(codigoDe({ code: 'auth/popup-blocked' })).toBe('auth/popup-blocked')
    expect(codigoDe(new Error('x'))).toBe('')
    expect(codigoDe(null)).toBe('')
  })

  it('explica la falta de conexión', () => {
    expect(mensajeDe('auth/network-request-failed')).toMatch(/internet/)
  })

  it('tiene un mensaje general para lo demás', () => {
    expect(mensajeDe('auth/algo-raro')).toBe('No se pudo iniciar sesión. Intenta de nuevo.')
  })
})
