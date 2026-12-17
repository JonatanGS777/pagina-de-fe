import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import {
  CLAVE_LEIDAS,
  CLAVE_RESPUESTAS,
  LECTURAS,
  TOTAL,
  avanceDe,
  guardarLeidas,
  guardarRespuestas,
  leerLeidas,
  leerRespuestas,
  siguienteDe,
} from './progreso'

const RAIZ = path.resolve(import.meta.dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/planes/plan-tematico.html'), 'utf8')
const VIEJA = HTML.replace(/<\/?(em|strong|i|b)>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object')
    return Object.entries(x).flatMap(([k, v]) => (['id', 'dia'].includes(k) ? [] : textos(v)))
  return []
}

function memoria(datos: Record<string, string> = {}) {
  return {
    datos,
    getItem: (k: string) => datos[k] ?? null,
    setItem: (k: string, v: string) => void (datos[k] = v),
    removeItem: (k: string) => void delete datos[k],
  }
}

describe('contenido', () => {
  it('copia tal cual todo el texto de la página vieja', () => {
    const { DIAS_VIEJOS, ...resto } = C
    expect(textos(resto).filter((t) => !VIEJA.includes(t))).toEqual([])
    for (const d of DIAS_VIEJOS) expect(VIEJA).toContain(d)
  })

  it('tiene 8 temas y 42 lecturas numeradas del 1 al 42 (antes saltaban)', () => {
    expect(C.TEMAS).toHaveLength(8)
    expect(TOTAL).toBe(42)
    expect(LECTURAS.map((l) => l.dia)).toEqual(Array.from({ length: 42 }, (_, i) => i + 1))
    expect(C.DIAS_VIEJOS.slice(23, 25)).toEqual(['Día 24', 'Día 33'])
    expect(new Set(LECTURAS.map((l) => l.ref)).size).toBe(42)
  })
})

describe('avance', () => {
  it('guarda y lee lo marcado, sin referencias desconocidas', () => {
    const a = memoria({ [CLAVE_LEIDAS]: JSON.stringify(['Isaías 6:1–8', 'inventada', 3]) })
    const l = leerLeidas(a)
    expect([...l]).toEqual(['Isaías 6:1–8'])
    l.add('Génesis 3:1–24')
    guardarLeidas(a, l)
    expect(JSON.parse(a.datos[CLAVE_LEIDAS])).toEqual(['Isaías 6:1–8', 'Génesis 3:1–24'])
    guardarLeidas(a, new Set())
    expect(a.datos[CLAVE_LEIDAS]).toBeUndefined()
    expect(leerLeidas(memoria({ [CLAVE_LEIDAS]: '{roto' })).size).toBe(0)
  })

  it('cuenta por tema y halla la siguiente sin leer', () => {
    const dios = C.TEMAS[0]
    const l = new Set(['Éxodo 15:11, Levítico 19:1–2'])
    expect(avanceDe(dios, l)).toEqual({ hechas: 1, total: 12 })
    expect(siguienteDe(dios, l)?.ref).toBe('Isaías 6:1–8')
    const mision = C.TEMAS[6]
    expect(siguienteDe(mision, new Set(mision.grupos[0].lecturas.map((x) => x.ref)))).toBeNull()
  })

  it('guarda solo las respuestas con texto, por tema', () => {
    const a = memoria()
    guardarRespuestas(a, { dios: ['Mucho', '', '', ''], salvation: ['', '', '', ''] })
    expect(JSON.parse(a.datos[CLAVE_RESPUESTAS])).toEqual({ dios: ['Mucho', '', '', ''] })
    expect(leerRespuestas(a)).toEqual({ dios: ['Mucho', '', '', ''] })
    guardarRespuestas(a, { dios: [' ', '', '', ''] })
    expect(a.datos[CLAVE_RESPUESTAS]).toBeUndefined()
    expect(leerRespuestas(memoria({ [CLAVE_RESPUESTAS]: '[1]' }))).toEqual({})
  })
})
