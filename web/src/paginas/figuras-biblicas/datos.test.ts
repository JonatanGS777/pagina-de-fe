import { describe, expect, it } from 'vitest'
import { ESCENAS } from './imagen-de-fe/escenas'
import { categorias, coincide, normalizar, rutaImagen } from './imagen-de-fe/filtros'
import { coincide as coincideNombre, resaltar } from './nombres-simbologia/buscar'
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

  it('busca en todo el texto de la tarjeta y resalta en el nombre', () => {
    const abraham = NOMBRES.find((n) => n.nombre === 'Abraham')!
    expect(coincideNombre(abraham, 'abraham')).toBe(true)
    expect(coincideNombre(abraham, 'patriarcas')).toBe(true)
    expect(coincideNombre(abraham, 'zzzz')).toBe(false)
    expect(resaltar('Abraham', 'bra')).toEqual(['A', 'bra', 'ham'])
    expect(resaltar('Abraham', 'xyz')).toBeNull()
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
