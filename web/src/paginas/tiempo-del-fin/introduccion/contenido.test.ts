import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import {
  ANCLAS_PREGUNTAS,
  MAPA,
  MARCOS,
  RECURSOS_QUITADOS,
  VERSICULOS,
  VIGILIAS,
  partirCitas,
  tipoDeRecurso,
} from './datos'

const RAIZ = path.resolve(import.meta.dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Tiempo del Fin/introduccion.html'), 'utf8')
const VIEJA = HTML.replace(/<svg[\s\S]*?<\/svg>/g, '')
  .replace(/<\/?(em|strong|i|b)>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/&copy;/g, '©')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object') return Object.entries(x).flatMap(([k, v]) => (k === 'href' ? [] : textos(v)))
  return []
}

describe('contenido', () => {
  it('copia tal cual el texto de la página vieja', () => {
    expect(textos(C).filter((t) => !VIEJA.includes(t))).toEqual([])
  })

  it('copia tal cual los enlaces de la página vieja', () => {
    const hrefs = JSON.stringify(C)
      .match(/"href":"[^"]+"/g)!
      .map((h) => h.slice(8, -1))
    expect(hrefs.filter((h) => !HTML.includes(`href="${h}"`))).toEqual([])
  })

  it('tiene 3 fundamentos, 5 señales, 6 recursos y 5 preguntas', () => {
    expect(C.FUNDAMENTOS.tarjetas).toHaveLength(3)
    expect(C.SENALES.lista).toHaveLength(5)
    expect(C.PREGUNTAS.lista).toHaveLength(5)
    // El «Próximamente» sin enlace no entra al extraer; el PDF de Daniel se quita al pintar.
    expect(C.RECURSOS.lista).toHaveLength(5)
  })

  it('las páginas enlazadas existen', () => {
    const base = path.join(RAIZ, 'page/Tiempo del Fin')
    const relativos = [...C.FUNDAMENTOS.tarjetas, ...C.LLAMADO.botones, ...C.CIERRE.enlaces]
      .map((x) => x.href)
      .filter((h) => !h.startsWith('http'))
    for (const h of relativos) expect(fs.existsSync(path.join(base, h)), h).toBe(true)
  })
})

describe('datos', () => {
  it('las cuatro vigilias son palabras de Marcos 13:35, en orden', () => {
    let desde = 0
    for (const v of VIGILIAS) {
      const i = MARCOS.texto.indexOf(v.nombre, desde)
      expect(i, v.nombre).toBeGreaterThan(-1)
      desde = i + v.nombre.length
    }
  })

  it('cada cita con versículo aparece en alguna respuesta y ninguna repite texto ya escrito', () => {
    const respuestas = C.PREGUNTAS.lista.map((p) => p.respuesta).join(' ')
    for (const c of Object.keys(VERSICULOS)) expect(respuestas, c).toContain(c)
    expect(Object.keys(VERSICULOS)).not.toContain('Mateo 24:36')
    expect(Object.keys(VERSICULOS)).not.toContain('2 Pedro 3:11-12')
  })

  it('parte las respuestas sin perder texto', () => {
    for (const p of C.PREGUNTAS.lista) {
      const trozos = partirCitas(p.respuesta)
      expect(trozos.map((t) => t.valor).join('')).toBe(p.respuesta)
    }
    const rapto = partirCitas(C.PREGUNTAS.lista[1].respuesta).filter((t) => t.tipo === 'cita')
    expect(rapto.map((t) => t.valor)).toEqual(['1 Tesalonicenses 4:16-17'])
    const milenio = partirCitas(C.PREGUNTAS.lista[3].respuesta).filter((t) => t.tipo === 'cita')
    expect(milenio.map((t) => t.valor)).toEqual(['Apocalipsis 20'])
  })

  it('cada pregunta tiene su propio enlace', () => {
    expect(ANCLAS_PREGUNTAS).toHaveLength(C.PREGUNTAS.lista.length)
    expect(new Set(ANCLAS_PREGUNTAS).size).toBe(ANCLAS_PREGUNTAS.length)
  })

  it('quita solo el PDF de Daniel y marca el tipo de cada recurso', () => {
    const vivos = C.RECURSOS.lista.filter((r) => !RECURSOS_QUITADOS.includes(r.href))
    expect(vivos.map((r) => r.titulo)).not.toContain('Daniel y los últimos días')
    expect(vivos).toHaveLength(4)
    expect(vivos.map((r) => tipoDeRecurso(r.href))).toEqual(['PDF', 'Video', 'PDF', 'Video'])
  })

  it('el mapa lleva a las 14 páginas restantes de la sección, que existen (Tercer templo oculto por ahora)', () => {
    const hrefs = MAPA.flatMap((g) => g.paginas.map((p) => p.href))
    expect(hrefs).toHaveLength(14)
    expect(hrefs.some((h) => h.includes('tercertemplo'))).toBe(false)
    for (const h of hrefs) expect(fs.existsSync(path.join(RAIZ, h)), h).toBe(true)
  })
})
