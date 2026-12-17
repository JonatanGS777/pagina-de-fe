import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { cuantasSirven, PLATAFORMAS, sirve } from './armeria'

const RAIZ = path.resolve(__dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/software-biblico.html'), 'utf8')
const VIEJA = HTML.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object') return Object.entries(x).flatMap(([k, v]) => (k === 'url' ? [] : textos(v)))
  return []
}

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const todos = textos([
      C.PORTADA,
      C.SECCIONES,
      C.APLICACIONES,
      C.VERSICULO,
      C.PASOS,
      C.TABLA,
      C.CARACTERISTICAS,
      C.PESTANAS_IDIOMA,
      C.MODULOS,
      C.RECURSOS,
      C.PREGUNTAS,
    ])
    expect(todos.length).toBeGreaterThan(150)
    for (const t of todos) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('cada enlace estaba en la página vieja', () => {
    for (const u of [...C.APLICACIONES, ...C.RECURSOS].map((x) => x.url)) expect(HTML).toContain(`href="${u}"`)
  })

  it('tiene las 7 partes completas', () => {
    expect(C.SECCIONES).toHaveLength(7)
    expect([
      C.APLICACIONES.length,
      C.PASOS.length,
      C.CARACTERISTICAS.length,
      C.MODULOS.length,
      C.RECURSOS.length,
      C.PREGUNTAS.length,
    ]).toEqual([3, 4, 4, 3, 3, 4])
  })
})

describe('armería', () => {
  it('lee las plataformas de la tabla', () => {
    expect(PLATAFORMAS).toEqual({
      Xiphos: ['Windows', 'Linux'],
      BibleTime: ['Windows', 'Mac', 'Linux'],
      AndBible: ['Android'],
    })
  })

  it('dice qué sirve en cada dispositivo', () => {
    expect(sirve('AndBible', null)).toBe(true)
    expect(sirve('AndBible', 'Mac')).toBe(false)
    expect([cuantasSirven('Windows'), cuantasSirven('Mac'), cuantasSirven('Linux'), cuantasSirven('Android')]).toEqual([
      2, 1, 2, 1,
    ])
  })
})
