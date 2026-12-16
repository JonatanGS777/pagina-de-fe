import { describe, expect, it } from 'vitest'
import {
  ADVERTENCIA,
  CONCEPTOS,
  CONCLUSIONES,
  CRONOLOGIA,
  ESCUELAS,
  INTRODUCCION,
  NOTAS,
  enEscala,
  etiquetaAnio,
  trozos,
} from './datos'

const TEXTOS = [
  ...INTRODUCCION,
  ...ESCUELAS.flatMap((e) => [e.nombre, e.lema, ...e.parrafos, e.verso.texto, e.comentario]),
  ...CRONOLOGIA.flatMap((h) => [h.titulo, h.texto]),
  ...CONCEPTOS.flatMap((c) => [c.nombre, c.griega, c.biblica]),
  ADVERTENCIA.texto,
  ...CONCLUSIONES,
  ...Object.values(NOTAS),
]

describe('contenido', () => {
  it('conserva las anclas de la página original', () => {
    expect(ESCUELAS.map((e) => e.id)).toEqual(['platonismo', 'neoplatonismo', 'epicureismo', 'estoicismo'])
  })

  it('usa las imágenes livianas', () => {
    for (const e of ESCUELAS) expect(e.imagen).toMatch(/^\/page\/Falsas Doctrinas\/images\/[a-z]+\.webp$/)
  })

  it('no usa guion largo en ningún texto', () => {
    const largo = String.fromCharCode(0x2014)
    for (const t of TEXTOS) expect(t).not.toContain(largo)
  })

  it('cada nota marcada existe', () => {
    for (const t of TEXTOS) {
      for (const tr of trozos(t)) if (tr.tipo === 'nota') expect(NOTAS[tr.clave]).toBeDefined()
    }
  })

  it('las marcas se cierran', () => {
    for (const t of TEXTOS) {
      const visible = trozos(t)
        .map((x) => x.texto)
        .join('')
      expect(visible).not.toMatch(/\*|\[\[|\]\]|(^|\s)_/)
    }
  })

  it('cada concepto tiene dos pasajes', () => {
    expect(CONCEPTOS).toHaveLength(6)
    for (const c of CONCEPTOS) expect(c.pasajes).toHaveLength(2)
  })
})

describe('cronología', () => {
  it('va en orden y cabe en la escala', () => {
    for (let i = 1; i < CRONOLOGIA.length; i++)
      expect(CRONOLOGIA[i].desde).toBeGreaterThanOrEqual(CRONOLOGIA[i - 1].desde)
    for (const h of CRONOLOGIA) {
      expect(h.hasta).toBeGreaterThanOrEqual(h.desde)
      expect(enEscala(h.desde)).toBeGreaterThan(0)
      expect(enEscala(h.hasta)).toBeLessThan(1)
    }
  })

  it('nombra los años', () => {
    expect(etiquetaAnio(-250)).toBe('250 a. C.')
    expect(etiquetaAnio(430)).toBe('430 d. C.')
  })
})

describe('trozos', () => {
  it('separa griego, notas y cursiva', () => {
    expect(trozos('En su [[teoria-ideas|teoría]], el *logos* _per se_.')).toEqual([
      { tipo: 'texto', texto: 'En su ' },
      { tipo: 'nota', clave: 'teoria-ideas', texto: 'teoría' },
      { tipo: 'texto', texto: ', el ' },
      { tipo: 'griego', texto: 'logos' },
      { tipo: 'texto', texto: ' ' },
      { tipo: 'cursiva', texto: 'per se' },
      { tipo: 'texto', texto: '.' },
    ])
  })
})
