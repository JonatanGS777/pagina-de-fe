import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { MENU_SITIO } from './menuSitio'

// Raíz del sitio (la carpeta que contiene web/).
const SITIO = path.resolve(import.meta.dirname, '../../..')

// Una página existe si está en el sitio viejo o ya pasó a React (web/).
const existe = (ruta: string) =>
  fs.existsSync(path.join(SITIO, ruta)) || fs.existsSync(path.join(SITIO, 'web', ruta))

describe('menú de las páginas de contenido', () => {
  const enlaces = MENU_SITIO.flatMap((g) => g.enlaces.map((e) => e.href))

  it.each(enlaces)('%s existe', (href) => {
    expect(existe(href)).toBe(true)
  })

  it('no repite enlaces', () => {
    expect(new Set(enlaces).size).toBe(enlaces.length)
  })
})
