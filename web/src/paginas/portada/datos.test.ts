import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ENLACES_RAPIDOS, MENU, TARJETAS } from './datos'

// Raíz del sitio (la carpeta que contiene web/).
const SITIO = path.resolve(import.meta.dirname, '../../../..')

const existe = (ruta: string) => {
  const limpia = decodeURI(ruta.split('?')[0]).replace(/^\//, '')
  return (
    fs.existsSync(path.join(SITIO, limpia)) || fs.existsSync(path.join(SITIO, 'web', limpia))
  )
}

describe('enlaces de la portada', () => {
  const enlaces = [
    ...MENU.flatMap((grupo) => grupo.enlaces.map((e) => e.href)),
    ...TARJETAS.flatMap((t) => [t.href, t.imagen]),
    ...ENLACES_RAPIDOS.map((e) => e.href),
    '/images/hero-escrituras-antiguas.jpg',
    '/images/EMD.png',
    '/admin.html',
    '/access.html',
    '/auth/profile.html',
    '/nuestras-ensenanzas/index.html',
  ]

  it.each(enlaces)('%s existe', (enlace) => {
    expect(existe(enlace)).toBe(true)
  })

  it('el menú tiene las seis secciones de antes', () => {
    expect(MENU.map((g) => g.titulo)).toEqual([
      'Figuras bíblicas',
      'Falsas doctrinas',
      'Estudios exegéticos',
      'Tiempo del fin',
      'Época de Jesús',
      'Estudios bíblicos',
    ])
    expect(MENU.reduce((n, g) => n + g.enlaces.length, 0)).toBe(43)
  })
})
