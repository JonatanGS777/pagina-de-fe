import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import {
  calendario,
  CLAVE_AVANCE,
  CLAVE_CELEBRADAS,
  DIAS,
  diaDeHoy,
  etapaDe,
  etapaPorCelebrar,
  guardarAvance,
  leerAvance,
  leerCelebradas,
  leerInicio,
  pendientes,
  porEtapa,
  siguienteSinLeer,
  type Almacen,
} from './progreso'

const RAIZ = path.resolve(import.meta.dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/planes/plan-acelerado.html'), 'utf8')
const VIEJA = HTML.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object') return Object.entries(x).flatMap(([k, v]) => (k === 'foto' ? [] : textos(v)))
  return []
}

function memoria(inicial: Record<string, string> = {}): Almacen & { datos: Record<string, string> } {
  const datos = { ...inicial }
  return {
    datos,
    getItem: (k) => datos[k] ?? null,
    setItem: (k, v) => void (datos[k] = v),
    removeItem: (k) => void delete datos[k],
  }
}

describe('contenido', () => {
  it('copia el texto de la página vieja tal cual', () => {
    for (const t of textos(C)) expect(VIEJA, t.slice(0, 50)).toContain(t)
    expect(HTML).toContain(`src="${C.CONSEJO.foto}"`)
  })
  it('tiene 90 días seguidos en 6 etapas de 15', () => {
    expect(DIAS.map((d) => d.dia)).toEqual(Array.from({ length: 90 }, (_, i) => i + 1))
    expect(C.PLAN.etapas.map((e) => e.dias.length)).toEqual([15, 15, 15, 15, 15, 15])
    for (const d of DIAS) expect(d.lecturas.length).toBeGreaterThan(0)
  })
  it('la foto existe', () => {
    expect(fs.existsSync(path.join(RAIZ, 'page/Estudios Exegéticos/planes', C.CONSEJO.foto))).toBe(true)
  })
})

describe('avance', () => {
  it('lee lo que guardó la página vieja y descarta lo que no sirve', () => {
    const a = memoria({ [CLAVE_AVANCE]: JSON.stringify({ completedDays: [3, 1, 2, 91, 0, 'x', 2.5] }) })
    expect([...leerAvance(a)]).toEqual([3, 1, 2])
    expect(leerAvance(memoria({ [CLAVE_AVANCE]: '{roto' })).size).toBe(0)
    expect(leerAvance(memoria()).size).toBe(0)
  })
  it('guarda con el mismo formato', () => {
    const a = memoria()
    guardarAvance(a, new Set([5, 2]))
    expect(a.datos[CLAVE_AVANCE]).toBe('{"completedDays":[2,5]}')
  })
  it('cuenta por etapa y celebra cada etapa una sola vez', () => {
    const leidos = new Set(Array.from({ length: 15 }, (_, i) => i + 16))
    expect(etapaDe(15)).toBe(1)
    expect(etapaDe(16)).toBe(2)
    expect(porEtapa(leidos)).toEqual([0, 15, 0, 0, 0, 0])
    expect(etapaPorCelebrar(leidos, [])).toBe(2)
    expect(etapaPorCelebrar(leidos, [2])).toBeNull()
    expect(leerCelebradas(memoria({ [CLAVE_CELEBRADAS]: '[1,"a",2]' }))).toEqual([1, 2])
  })
})

describe('lectura de hoy', () => {
  it('cuenta los días desde el inicio en hora local', () => {
    expect(diaDeHoy('2026-12-17', new Date(2026, 11, 17, 23, 59))).toBe(1)
    expect(diaDeHoy('2026-12-17', new Date(2026, 11, 18, 0, 1))).toBe(2)
    expect(diaDeHoy('2026-12-17', new Date(2027, 2, 16))).toBe(90)
    expect(diaDeHoy('2026-12-20', new Date(2026, 11, 17))).toBe(-2)
  })
  it('dice qué días anteriores faltan y cuál sigue', () => {
    expect(pendientes(new Set([1, 3]), 5)).toEqual([2, 4])
    expect(pendientes(new Set(), 1)).toEqual([])
    expect(pendientes(new Set(), 200)).toHaveLength(90)
    expect(siguienteSinLeer(new Set([1, 2, 4]))).toBe(3)
    expect(siguienteSinLeer(new Set(DIAS.map((d) => d.dia)))).toBeNull()
  })
  it('lee una fecha de inicio válida', () => {
    expect(leerInicio(memoria({ bibliaAceleradaInicio: '2026-12-01' }))).toBe('2026-12-01')
    expect(leerInicio(memoria({ bibliaAceleradaInicio: 'ayer' }))).toBeNull()
  })
})

describe('calendario', () => {
  const ics = calendario('2026-12-30', new Date('2026-12-17T12:00:00Z'), 'https://lagloriaesdelsenor.com/x')
  it('tiene 90 eventos de día completo que cruzan el año', () => {
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(90)
    expect(ics).toContain('DTSTART;VALUE=DATE:20261230')
    expect(ics).toContain('DTSTART;VALUE=DATE:20270101')
    expect(ics).toContain('DTEND;VALUE=DATE:20270330')
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true)
  })
  it('respeta el largo de línea y escapa comas', () => {
    for (const l of ics.split('\r\n')) expect(new TextEncoder().encode(l).length).toBeLessThanOrEqual(75)
    const desplegado = ics.replace(/\r\n /g, '')
    expect(desplegado).toContain('SUMMARY:Día 19: Jueces y Rut')
    expect(desplegado).toContain('DESCRIPTION:Jueces 13–21 · Rut 1–4\\n45 minutos')
  })
})
