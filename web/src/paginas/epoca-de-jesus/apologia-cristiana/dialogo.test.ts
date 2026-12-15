import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { buscar, preguntaDelAncla, textoDe } from './dialogo'
import { PREGUNTAS } from './preguntas'

describe('el ágora', () => {
  it('tiene las 10 preguntas, cada una con argumentos', () => {
    expect(PREGUNTAS).toHaveLength(10)
    for (const p of PREGUNTAS) expect(p.argumentos.length).toBeGreaterThanOrEqual(4)
  })

  it('saca el texto plano de un trozo de JSX', () => {
    const nodo = createElement('span', null, 'C. S. Lewis, en ', createElement('em', null, 'Mero cristianismo'))
    expect(textoDe(nodo)).toBe('C. S. Lewis, en Mero cristianismo')
  })

  it('busca sin tildes y dice dónde está lo encontrado', () => {
    const r = buscar(PREGUNTAS, 'resurreccion')
    expect(r.length).toBeGreaterThan(0)
    expect(buscar(PREGUNTAS, 'Romanos 8:22')[0]).toEqual({ indice: 0, donde: 2 })
    expect(buscar(PREGUNTAS, '')).toHaveLength(10)
  })

  it('entiende los enlaces a una pregunta', () => {
    expect(preguntaDelAncla('#pregunta-3', 10)).toBe(2)
    expect(preguntaDelAncla('#pregunta-11', 10)).toBeNull()
    expect(preguntaDelAncla('#preguntas', 10)).toBeNull()
  })
})
