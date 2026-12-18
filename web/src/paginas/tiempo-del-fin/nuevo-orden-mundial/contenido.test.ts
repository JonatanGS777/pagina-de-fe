import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { CAMBIOS, corregir, LUGARES_CRONOLOGIA, partirEnSiglas, SIGLAS } from './datos'
import { ALTO_MAPA, ANCHO_MAPA, TIERRA } from './mapa'

const { INDICE, SECCIONES } = C

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/nuevo-orden-mundial.html'),
  'utf-8',
)
const TEXTO_VIEJO = VIEJA.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return ['id', 'tipo', 'caja'].includes(clave) ? [] : [v]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}
const TODOS = cadenas(C)
const NUEVO = TODOS.map(corregir).join('\n')

describe('El nuevo orden mundial', () => {
  it('copia sin cambios cada texto de la página vieja', () => {
    for (const t of TODOS) expect(TEXTO_VIEJO, t).toContain(t)
    expect(INDICE).toHaveLength(9)
    expect(SECCIONES.map((s) => s.id)).toEqual(INDICE.map((i) => i.id))
    const parrafos = SECCIONES.flatMap((s) => s.bloques ?? []).filter((b) => b.tipo === 'parrafo').length
    expect(parrafos).toBe((VIEJA.match(/<p>/g) ?? []).length)
    expect(SECCIONES.find((s) => s.id === 'cronologia')!.filas).toHaveLength(8)
  })

  it('aplica cada cambio aprobado una sola vez y no deja rayas', () => {
    const todo = TODOS.join('\n')
    for (const c of CAMBIOS) {
      expect(todo.split(c.antes).length - 1, c.antes).toBe(1)
      expect(NUEVO).toContain(c.ahora)
    }
    expect(NUEVO).not.toMatch(/[—–]/)
    expect(NUEVO).not.toContain('1991 a la ONU')
    expect(NUEVO).not.toContain('tras Guerra del Golfo')
  })

  it('marca cada sigla una sola vez por sección y sin cambiar el texto', () => {
    const vistas = new Set<string>()
    const t = 'La ONU y la OMS; luego la ONU otra vez, EE. UU. y el G7/G20, pero no BMW ni COVID-19.'
    const trozos = partirEnSiglas(t, vistas)
    expect(trozos.map((x) => x.valor).join('')).toBe(t)
    expect(trozos.filter((x) => x.tipo === 'sigla').map((x) => x.valor)).toEqual(['ONU', 'OMS', 'EE. UU.', 'G7', 'G20'])
    for (const s of Object.keys(SIGLAS)) expect(NUEVO, s).toContain(s)
  })

  it('el atlas tiene un sello por hecho de la cronología, dentro del mapa', () => {
    const filas = SECCIONES.find((s) => s.id === 'cronologia')!.filas!
    expect(LUGARES_CRONOLOGIA.map((l) => l.anio)).toEqual(filas.map((f) => f.anio))
    for (const l of LUGARES_CRONOLOGIA)
      for (const [x, y] of [l.punto, l.sello]) {
        expect(x).toBeGreaterThan(10)
        expect(x).toBeLessThan(ANCHO_MAPA - 10)
        expect(y).toBeGreaterThan(10)
        expect(y).toBeLessThan(ALTO_MAPA - 10)
      }
    for (let i = 0; i < LUGARES_CRONOLOGIA.length; i++)
      for (let j = i + 1; j < LUGARES_CRONOLOGIA.length; j++) {
        const [a, b] = [LUGARES_CRONOLOGIA[i].sello, LUGARES_CRONOLOGIA[j].sello]
        expect(Math.hypot(a[0] - b[0], a[1] - b[1]), `${i}-${j}`).toBeGreaterThan(32)
      }
    expect(TIERRA.startsWith('M')).toBe(true)
  })
})
