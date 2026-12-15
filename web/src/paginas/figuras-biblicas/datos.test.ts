import { describe, expect, it } from 'vitest'
import { ESCENAS } from './imagen-de-fe/escenas'
import { categorias, coincide, normalizar, rutaImagen } from './imagen-de-fe/filtros'
import { CAMBIOS, filtrar, idDe, relacionados, trozos } from './nombres-simbologia/lexico'
import { CATEGORIAS, NOMBRES } from './nombres-simbologia/nombres'
import { enlaceCompartir } from './tipologia-cantares/compartir'
import fs from 'node:fs'
import path from 'node:path'

const SITIO = path.resolve(import.meta.dirname, '../../../..')

describe('Nombres y su simbología', () => {
  it('tiene los 101 nombres en sus 5 categorías', () => {
    expect(NOMBRES).toHaveLength(101)
    const porCategoria = Object.fromEntries(
      Object.keys(CATEGORIAS).map((c) => [c, NOMBRES.filter((n) => n.categoria === c).length]),
    )
    expect(porCategoria).toEqual({ adam: 16, moises: 13, david: 23, jesus: 18, apostoles: 31 })
  })

  it('busca sin tildes en todo el texto y marca lo encontrado', () => {
    const todos = { categoria: 'todas' as const, idioma: 'todos' as const }
    expect(filtrar({ ...todos, busqueda: 'abraham' }).some((n) => n.nombre === 'Abraham')).toBe(true)
    expect(filtrar({ ...todos, busqueda: 'PATRIARCAS' }).length).toBe(16)
    expect(filtrar({ ...todos, busqueda: 'salvacion' }).length).toBeGreaterThan(3)
    expect(filtrar({ ...todos, busqueda: 'zzzz' })).toHaveLength(0)
    expect(filtrar({ busqueda: '', categoria: 'todas', idioma: 'griego' }).every((n) => /[\u0370-\u03FF]/.test(n.original))).toBe(true)
    expect(trozos('Ezequías', 'quia')).toEqual([
      { texto: 'Eze', marcado: false },
      { texto: 'quía', marcado: true },
      { texto: 's', marcado: false },
    ])
  })

  it('une los nombres que comparten significado y da ids únicos', () => {
    const josue = NOMBRES.find((n) => n.nombre === 'Josué')!
    expect(relacionados(josue).map((r) => r.nombre.nombre)).toEqual(expect.arrayContaining(['Isaías', 'Jesús']))
    expect(new Set(NOMBRES.map(idDe)).size).toBe(NOMBRES.length)
    for (const c of CAMBIOS) expect(NOMBRES.some((n) => n.nombre === c.entrada)).toBe(true)
  })
})

describe('Galería bíblica', () => {
  it('tiene las 125 escenas que anuncia (73 del AT y 52 del NT), sin ids repetidos', () => {
    expect(ESCENAS).toHaveLength(125)
    expect(ESCENAS.filter((e) => e.testament === 'AT')).toHaveLength(73)
    expect(ESCENAS.filter((e) => e.testament === 'NT')).toHaveLength(52)
    expect(new Set(ESCENAS.map((e) => e.id)).size).toBe(125)
  })

  it('cada escena tiene su imagen', () => {
    const faltan = ESCENAS.map(rutaImagen).filter((r) => !fs.existsSync(path.join(SITIO, r)))
    expect(faltan).toEqual([])
  })

  it('filtra sin importar tildes ni mayúsculas', () => {
    expect(normalizar('  Adán ')).toBe('adan')
    const todos = { testamento: 'all', categoria: 'all', busqueda: '' }
    expect(ESCENAS.filter((e) => coincide(e, { ...todos, busqueda: 'ADAN' })).length).toBeGreaterThan(0)
    expect(ESCENAS.filter((e) => coincide(e, { ...todos, testamento: 'NT', busqueda: 'adan' }))).toHaveLength(0)
  })

  it('cuenta las escenas por categoría', () => {
    const lista = categorias(ESCENAS)
    expect(lista.reduce((suma, c) => suma + c.total, 0)).toBe(125)
    expect(lista[0].nombre).toBe(ESCENAS[0].category)
  })
})

describe('Compartir Cantares', () => {
  it('arma los mismos enlaces que la página vieja', () => {
    const url = 'https://x.com/a b'
    expect(enlaceCompartir('facebook', url, 'T')).toBe('https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fx.com%2Fa%20b')
    expect(enlaceCompartir('twitter', url, 'T í')).toBe('https://twitter.com/intent/tweet?text=T%20%C3%AD&url=https%3A%2F%2Fx.com%2Fa%20b')
    expect(enlaceCompartir('whatsapp', url, 'T')).toBe('https://api.whatsapp.com/send?text=T https%3A%2F%2Fx.com%2Fa%20b')
    expect(enlaceCompartir('email', url, 'T')).toBe('mailto:?subject=T&body=https%3A%2F%2Fx.com%2Fa%20b')
  })
})
