import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { leerAvances } from './avance'
import { CLAVE_AVANCE as ACELERADO, CLAVE_INICIO as ACELERADO_INICIO } from '../plan-acelerado/progreso'
import { CLAVE_AVANCE as CRONO, CLAVE_INICIO as CRONO_INICIO, LECTURAS } from '../plan-cronologico/progreso'
import { CLAVE_LEIDAS as TEMA, TOTAL as TEMA_TOTAL } from '../plan-tematico/progreso'
import { CLAVE_HECHOS as DEVO, CLAVE_INICIO as DEVO_INICIO, TOTAL as DEVO_TOTAL } from '../plan-devocional/progreso'

const RAIZ = path.resolve(import.meta.dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/lectura-anual.html'), 'utf8')
const VIEJA = HTML.replace(/<\/?(em|strong|i|b)>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object')
    return Object.entries(x).flatMap(([k, v]) => (['id', 'enlace'].includes(k) ? [] : textos(v)))
  return []
}

const lector = (datos: Record<string, string>) => ({ getItem: (k: string) => datos[k] ?? null })

describe('contenido', () => {
  it('copia tal cual el texto de la página vieja, salvo los dos cambios aprobados', () => {
    const { CITAS, ...resto } = C
    const faltan = textos(resto).filter((t) => !VIEJA.includes(t))
    expect(faltan).toEqual(['Incluye 8 temas fundamentales'])
    expect(VIEJA).toContain('Incluye 52 temas fundamentales')
    expect(CITAS).toHaveLength(2)
  })

  it('las fotos y los enlaces existen', () => {
    for (const c of C.CITAS) expect(fs.existsSync(path.join(RAIZ, 'page/Estudios Exegéticos', c.foto))).toBe(true)
    for (const r of C.RECURSOS.items)
      expect(fs.existsSync(path.join(RAIZ, 'page/Estudios Exegéticos', r.enlace))).toBe(true)
    for (const p of C.PLANES.planes)
      expect(fs.existsSync(path.join(RAIZ, 'page/Estudios Exegéticos/planes', `${p.id}.html`))).toBe(true)
  })
})

describe('avance de cada plan', () => {
  it('usa las mismas claves que guardan los planes', () => {
    expect([ACELERADO, ACELERADO_INICIO, CRONO, CRONO_INICIO, DEVO, DEVO_INICIO]).toEqual([
      'bibliaAceleradaProgreso',
      'bibliaAceleradaInicio',
      'planCronologicoLeidas',
      'planCronologicoInicio',
      'planDevocionalHechos',
      'planDevocionalInicio',
    ])
    expect(LECTURAS).toHaveLength(112)
    expect(DEVO_TOTAL).toBe(48)
    expect(TEMA).toBe('planTematicoLeidas')
    expect(TEMA_TOTAL).toBe(42)
  })

  it('cuenta lo marcado e ignora datos dañados', () => {
    const a = leerAvances(
      lector({
        bibliaAceleradaProgreso: JSON.stringify({ completedDays: [1, 2, 2, 300, 'x'] }),
        planCronologicoLeidas: '{roto',
        planCronologicoInicio: '2026-12-01',
        planDevocionalHechos: JSON.stringify(['Salmo 103:1–14']),
        planTematicoLeidas: JSON.stringify(['Isaías 6:1–8', 'Isaías 6:1–8']),
      }),
    )
    expect(a['plan-acelerado']).toMatchObject({ hechos: 2, total: 90 })
    expect(a['plan-cronologico']).toMatchObject({ hechos: 0, inicio: '2026-12-01' })
    expect(a['plan-devocional']).toMatchObject({ hechos: 1, total: 48 })
    expect(a['plan-tematico']).toMatchObject({ hechos: 1, total: 42 })
    expect(leerAvances(lector({}))['plan-acelerado']).toBeNull()
  })
})
