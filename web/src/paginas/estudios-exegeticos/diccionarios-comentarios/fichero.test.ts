import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { GRUPOS, NOMBRE_IDIOMA, ORIGINALES, PESTANAS, PORTADA, VER_DETALLES, VERSICULO } from './contenido'
import { buscar, cuantas, FICHAS, normalizar } from './fichero'

const RAIZ = path.resolve(__dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/diccionarios-comentarios.html'), 'utf8')
const VIEJA = HTML.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

const TODO = { texto: '', tipo: 'todos', idioma: 'todos' } as const

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const textos = [
      ...Object.values(PORTADA),
      ...PESTANAS,
      ...Object.values(NOMBRE_IDIOMA),
      ...GRUPOS.flatMap((g) => [g.titulo, g.intro, ...g.recursos.flatMap((r) => [r.titulo, r.autor, r.texto])]),
      VER_DETALLES,
      ORIGINALES.titulo,
      ORIGINALES.intro,
      ...ORIGINALES.idiomas.flatMap((o) => [o.titulo, o.texto, o.enlace]),
      ...Object.values(VERSICULO),
    ]
    for (const t of textos) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('sin guion largo en ningún texto', () => {
    expect(JSON.stringify({ GRUPOS, ORIGINALES, PORTADA })).not.toContain('—')
  })

  it('cada enlace es https y estaba en la página vieja (el de hebreo, sin parámetros de anuncios)', () => {
    const urls = [...FICHAS.map((f) => f.url), ...ORIGINALES.idiomas.map((o) => o.url)]
    const viejas = HTML.replace(/&amp;/g, '&')
    for (const u of urls) {
      expect(u).toMatch(/^https:\/\//)
      expect(u).not.toMatch(/gclid|utm_/)
      expect(viejas).toContain(u)
    }
  })

  it('la portada tiene su imagen en WebP', () => {
    expect(fs.existsSync(path.join(RAIZ, 'page/Estudios Exegéticos/images/diccionariocomentario.webp'))).toBe(true)
  })
})

describe('fichero', () => {
  it('tiene 30 fichas con id único', () => {
    expect(FICHAS).toHaveLength(30)
    expect(new Set(FICHAS.map((f) => f.id)).size).toBe(30)
  })

  it('busca sin tildes, por título, autor o descripción, y con varias palabras', () => {
    expect(buscar({ ...TODO, texto: 'MATTHEW henry' }).map((f) => f.autor)).toEqual(['Matthew Henry'])
    expect(buscar({ ...TODO, texto: 'arqueologico' }).length).toBeGreaterThan(0)
    expect(buscar({ ...TODO, texto: 'zzz' })).toHaveLength(0)
    expect(normalizar('Teología')).toBe('teologia')
  })

  it('filtra por tipo e idioma y cuenta igual', () => {
    expect(buscar({ ...TODO, tipo: 'diccionarios' })).toHaveLength(15)
    const arameo = buscar({ ...TODO, idioma: 'arameo' })
    for (const f of arameo) expect(f.idiomas).toContain('arameo')
    expect(cuantas(TODO, { idioma: 'arameo' })).toBe(arameo.length)
    expect(cuantas(TODO, { tipo: 'diccionarios' }) + cuantas(TODO, { tipo: 'comentarios' })).toBe(30)
  })
})
