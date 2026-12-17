import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ELEMENTOS, LECTURAS, enMetros } from './datos'

describe('el templo', () => {
  it('recorre los nueve elementos del atrio al lugar santísimo', () => {
    expect(ELEMENTOS).toHaveLength(9)
    expect(ELEMENTOS[0].id).toBe('court-inner')
    expect(ELEMENTOS.at(-1)?.id).toBe('debir')
    for (const e of ELEMENTOS) {
      expect(e.imagen).toMatch(/^\/page\/Figuras Bíblicas\/images\/.+\.(webp|jpg)$/)
      expect(fs.existsSync(path.join(import.meta.dirname, '../../../../..', e.imagen))).toBe(true)
      expect(e.enlace3d).toContain(`part=${e.id}`)
    }
  })

  it('tiene las seis lecturas canónicas', () => {
    expect(LECTURAS.map((l) => l.enfoque)).toEqual(['debir', 'todo', 'velo', 'conjunto', 'hekal', 'luz'])
  })

  it('pasa codos a metros con el rango de 45 a 50 cm', () => {
    expect(enMetros(60)).toBe('27 a 30 m')
    expect(enMetros(10)).toBe('4,5 a 5 m')
  })
})
