import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { GRUPOS, MENSAJE, PORTADA, TELEGRAM } from './contenido'
import { canalesDe, cuantos, inclinacion } from './tablon'

const RAIZ = path.resolve(__dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/enlaces-recursos.html'), 'utf8')
const VIEJA = HTML.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object')
    return Object.entries(x).flatMap(([k, v]) => (k === 'url' || k === 'id' ? [] : textos(v)))
  return []
}

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const todos = textos([PORTADA, MENSAJE, TELEGRAM, GRUPOS])
    expect(todos.length).toBeGreaterThan(50)
    for (const t of todos) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('tiene 9 canales: 7 con enlace de Telegram que estaba en la página vieja y 2 «Próximamente»', () => {
    const canales = GRUPOS.flatMap((g) => g.canales)
    expect(canales).toHaveLength(9)
    const con = canales.filter((c) => c.url)
    expect(con).toHaveLength(7)
    for (const c of con) {
      expect(c.url).toMatch(/^https:\/\/t\.me\//)
      expect(HTML).toContain(`href="${c.url}"`)
    }
    expect(canales.filter((c) => !c.url).map((c) => c.boton)).toEqual(['Próximamente', 'Próximamente'])
  })
})

describe('tablón', () => {
  it('filtra por grupo y cuenta', () => {
    expect(cuantos('todos')).toBe(9)
    expect(GRUPOS.map((g) => cuantos(g.id))).toEqual([3, 3, 3])
    expect(canalesDe('libros').map((g) => g.grupo.id)).toEqual(['libros'])
  })

  it('la inclinación es fija y pequeña', () => {
    expect(inclinacion(3)).toBe(inclinacion(12))
    for (let i = 0; i < 9; i++) expect(Math.abs(inclinacion(i))).toBeLessThan(2)
  })
})
