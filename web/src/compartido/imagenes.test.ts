import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Cada imagen fija que nombran las páginas de React (en TS, TSX o CSS) existe en el sitio.
 * Las rutas armadas con variables (`${...}`) se prueban en la prueba de cada página.
 */
const SRC = path.resolve(import.meta.dirname, '..')
const SITIO = path.resolve(SRC, '../..')
const RUTA = /["'`(]((?:\/images|\/page)\/[^"'`()\n$]+?\.(?:webp|jpe?g|png|gif|svg))["'`)]/g

function archivos(dir: string): string[] {
  return fs
    .readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.(tsx?|css)$/.test(f) && !f.endsWith('.test.ts'))
    .map((f) => path.join(dir, f))
}

describe('imágenes', () => {
  const usos = archivos(SRC).flatMap((f) =>
    [...fs.readFileSync(f, 'utf8').matchAll(RUTA)].map((m) => [path.relative(SRC, f), m[1]] as const),
  )
  it('hay imágenes que revisar', () => expect(usos.length).toBeGreaterThan(50))
  it.each(usos)('%s nombra %s, que existe', (_, ruta) => {
    expect(fs.existsSync(path.join(SITIO, ruta))).toBe(true)
  })
})
