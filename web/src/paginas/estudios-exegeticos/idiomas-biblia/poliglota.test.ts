import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { direccion, lenguaDeAncla, urlVideo } from './poliglota'

const RAIZ = path.resolve(__dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/idiomas-biblia.html'), 'utf8')
const VIEJA = HTML.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object')
    return Object.entries(x).flatMap(([k, v]) => (['url', 'imagen', 'lista', 'alt'].includes(k) ? [] : textos(v)))
  return []
}

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const todos = textos([
      C.PORTADA,
      C.POR_QUE,
      C.VERSICULOS,
      C.TRES,
      C.IDIOMAS,
      C.HEBREO,
      C.ARAMEO,
      C.GRIEGO,
      C.RECURSOS,
      C.VIDEOS,
    ])
    expect(todos.length).toBeGreaterThan(70)
    for (const t of todos) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('los enlaces y las listas de videos estaban en la página vieja; las fotos están en WebP', () => {
    for (const r of C.RECURSOS.items) expect(HTML).toContain(`href="${r.url}"`)
    for (const v of C.VIDEOS.items) {
      expect(HTML).toContain(`list=${v.lista}`)
      expect(v.url).not.toContain('si=')
    }
    for (const i of C.IDIOMAS) expect(fs.existsSync(path.join(RAIZ, i.imagen))).toBe(true)
    expect(fs.existsSync(path.join(RAIZ, 'page/Estudios Exegéticos/images/papiros-web.webp'))).toBe(true)
  })
})

describe('políglota', () => {
  it('reconoce las anclas viejas', () => {
    expect(lenguaDeAncla('#arameo')).toBe('arameo')
    expect(lenguaDeAncla('#idiomas')).toBeNull()
  })

  it('hebreo y arameo de derecha a izquierda', () => {
    expect(C.LENGUAS.map(direccion)).toEqual(['rtl', 'rtl', 'ltr'])
  })

  it('el video usa youtube-nocookie', () => {
    expect(urlVideo('ABC')).toBe('https://www.youtube-nocookie.com/embed/videoseries?list=ABC&autoplay=1')
  })
})
