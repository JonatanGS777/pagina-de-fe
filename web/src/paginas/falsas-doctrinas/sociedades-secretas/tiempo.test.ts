import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { EN_ORDEN, fechaDudosa, filas, nombreDelSiglo, posicion, SIGLOS, vecinas } from './tiempo'

// La página vieja, que sigue en la raíz del repositorio.
const VIEJA = fs
  .readFileSync(path.resolve(__dirname, '../../../../../page/Falsas Doctrinas/sociedades-secretas.html'), 'utf8')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

/** Todos los textos de contenido.ts que deben estar, tal cual, en la página vieja. */
function textos(): string[] {
  return [
    C.INTRODUCCION,
    C.LUCAS.texto,
    C.LUCAS.cita,
    C.QUE_SON.titulo,
    ...C.QUE_SON.parrafos,
    C.SUJETOS_TITULO,
    ...C.SOCIEDADES.flatMap((s) => [s.nombre, ...s.parrafos]),
    ...Object.values(C.INFLUENCIA).flat(),
    ...Object.values(C.SIMBOLOGIA).flat(),
    C.BIBLICA.titulo,
    C.BIBLICA.intro,
    C.BIBLICA.antesDeLaLista,
    C.BIBLICA.cierre,
    ...C.BIBLICA.versiculos.map((v) => `"${v.texto}" (${v.cita})`),
    C.NOTA.titulo,
    C.NOTA.texto,
    C.REFERENCIAS.titulo,
    C.REFERENCIAS.nota,
    ...C.REFERENCIAS.lista.flatMap((r) => [r.titulo, r.texto, r.enlace]),
  ]
}

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    for (const t of textos()) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('tiene todo lo que tenía la página vieja', () => {
    expect(C.SOCIEDADES).toHaveLength(6)
    expect(C.INFLUENCIA.lista).toHaveLength(5)
    expect(C.SIMBOLOGIA.simbolos).toHaveLength(7)
    expect(C.BIBLICA.versiculos).toHaveLength(4)
    expect(C.REFERENCIAS.lista).toHaveLength(6)
  })

  it('las referencias son enlaces https', () => {
    for (const r of C.REFERENCIAS.lista) expect(r.url).toMatch(/^https:\/\//)
  })

  it('cada fecha de la línea sale del texto de su sociedad', () => {
    for (const s of C.SOCIEDADES) {
      const texto = s.parrafos.join(' ')
      expect(texto).toContain(s.fecha)
      if (s.hasta && s.fecha !== 'siglo XVII') expect(texto).toContain(String(s.hasta))
    }
  })
})

describe('línea del tiempo', () => {
  it('ordena de la más antigua a la más reciente', () => {
    expect(EN_ORDEN.map((s) => s.desde)).toEqual([1099, 1600, 1717, 1776, 1832, 1954])
  })

  it('todas caben en la regla', () => {
    for (const s of C.SOCIEDADES) {
      expect(posicion(s.desde)).toBeGreaterThan(0)
      expect(posicion(s.hasta ?? s.desde)).toBeLessThan(1)
    }
  })

  it('nombra los siglos con números romanos', () => {
    expect(SIGLOS.map(nombreDelSiglo)).toEqual([
      'siglo XII',
      'siglo XIII',
      'siglo XIV',
      'siglo XV',
      'siglo XVI',
      'siglo XVII',
      'siglo XVIII',
      'siglo XIX',
      'siglo XX',
    ])
  })

  it('separa en filas los rótulos que quedarían encima', () => {
    const f = filas(0.1)
    // 1717 y 1776 están a 59 años (0,06 de la regla): no van en la misma fila.
    expect(f['francmasoneria']).not.toBe(f['illuminati'])
    expect(f['priorato-de-sion']).toBe(0)
  })

  it('solo el Priorato tiene una fecha que el texto pone en duda', () => {
    expect(C.SOCIEDADES.filter(fechaDudosa).map((s) => s.id)).toEqual(['priorato-de-sion'])
  })

  it('pasa de una a otra en orden', () => {
    expect(vecinas('priorato-de-sion')).toEqual({ anterior: null, siguiente: EN_ORDEN[1] })
    expect(vecinas('bilderberg').siguiente).toBeNull()
  })
})
