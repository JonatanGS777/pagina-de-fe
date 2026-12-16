import { describe, expect, it } from 'vitest'
import { DOCTRINAS, EPOCAS, libroDe, librosCitados } from './doctrinas'

describe('doctrinas del índice', () => {
  it('son las ocho de la página, cada una con descripción y cuatro citas', () => {
    expect(DOCTRINAS).toHaveLength(8)
    expect(new Set(DOCTRINAS.map((d) => d.id)).size).toBe(8)
    for (const d of DOCTRINAS) {
      expect(d.descripcion.length).toBeGreaterThan(40)
      expect(d.citas).toHaveLength(4)
    }
  })

  it('las cuatro etapas tienen tres pasajes cada una', () => {
    expect(EPOCAS.map((e) => e.numero)).toEqual(['I', 'II', 'III', 'IV'])
    for (const e of EPOCAS) expect(e.pasajes).toHaveLength(3)
  })

  it('no usa la raya larga', () => {
    expect(JSON.stringify([DOCTRINAS, EPOCAS])).not.toContain(String.fromCharCode(0x2014))
  })
})

describe('libros citados', () => {
  it('saca el libro de cada cita, con número delante o sin él', () => {
    expect(libroDe('1 Juan 2:22-23')).toBe('1 Juan')
    expect(libroDe('Apocalipsis 20:11-15')).toBe('Apocalipsis')
    expect(libroDe('Judas 1:4')).toBe('Judas')
    expect(libroDe('Mateo 24:11, 24')).toBe('Mateo')
  })

  it('cuenta cada libro una vez por doctrina y ordena del más citado al menos', () => {
    const libros = librosCitados()
    expect(libros[0]).toEqual({ libro: 'Judas', cuantas: 6 })
    expect(libros[1]).toEqual({ libro: '2 Pedro', cuantas: 5 })
    for (let i = 1; i < libros.length; i++) expect(libros[i - 1].cuantas).toBeGreaterThanOrEqual(libros[i].cuantas)
    const total = libros.reduce((s, l) => s + l.cuantas, 0)
    const esperado = DOCTRINAS.reduce((s, d) => s + new Set(d.citas.map(libroDe)).size, 0)
    expect(total).toBe(esperado)
  })
})
