import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import {
  calendario,
  CLAVE_DIARIO,
  CLAVE_HECHOS,
  diaDeHoy,
  DIAS,
  diarioEnTexto,
  guardarDiario,
  guardarHechos,
  leerDiario,
  leerHechos,
  leerInicio,
  pendientes,
  porSemana,
  siguienteSinHacer,
  type Almacen,
} from './progreso'

const RAIZ = path.resolve(import.meta.dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/planes/plan-devocional.html'), 'utf8')
const VIEJA = HTML.replace(/<\/?(em|strong|i|b)>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object') return Object.values(x).flatMap(textos)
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
  it('copia tal cual el texto de la página vieja', () => {
    const faltan = textos(C).filter((t) => !VIEJA.includes(t))
    expect(faltan).toEqual([])
  })

  it('tiene 48 días numerados seguidos, en semanas ordenadas, con 3 preguntas cada uno', () => {
    expect(DIAS.map((d) => d.dia)).toEqual(Array.from({ length: 48 }, (_, i) => i + 1))
    expect(C.SEMANAS.map((s) => s.titulo.match(/Semana (\d)/)![1])).toEqual(['1', '2', '3', '4', '5', '6', '7', '8'])
    expect(C.SEMANAS[6].titulo).toContain('servicio')
    for (const d of DIAS) expect(d.preguntas).toHaveLength(3)
    expect(new Set(DIAS.map((d) => d.ref)).size).toBe(48)
  })
})

describe('avance y diario', () => {
  it('guarda los días hechos por referencia e ignora lo que no existe', () => {
    const a = memoria()
    guardarHechos(a, new Set(['Efesios 2:1–10', 'Salmo 103:1–14']))
    expect(JSON.parse(a.datos[CLAVE_HECHOS])).toEqual(['Salmo 103:1–14', 'Efesios 2:1–10'])
    a.datos[CLAVE_HECHOS] = JSON.stringify(['Salmo 103:1–14', 'Juan 99:1', 3])
    expect([...leerHechos(a)]).toEqual(['Salmo 103:1–14'])
    expect(porSemana(leerHechos(a))[0]).toBe(1)
  })

  it('guarda el diario sin entradas vacías y repara datos dañados', () => {
    const a = memoria()
    guardarDiario(a, {
      'Salmo 103:1–14': { respuestas: ['Su misericordia', '', ''], nota: '' },
      'Isaías 40:28–31': { respuestas: ['', ' ', ''], nota: '' },
    })
    expect(Object.keys(JSON.parse(a.datos[CLAVE_DIARIO]))).toEqual(['Salmo 103:1–14'])
    a.datos[CLAVE_DIARIO] = JSON.stringify({ 'Salmo 103:1–14': { respuestas: 'x', nota: 5 }, Otro: {} })
    expect(leerDiario(a)).toEqual({ 'Salmo 103:1–14': { respuestas: ['', '', ''], nota: '' } })
    guardarDiario(a, {})
    expect(a.datos[CLAVE_DIARIO]).toBeUndefined()
    a.datos[CLAVE_DIARIO] = '{roto'
    expect(leerDiario(a)).toEqual({})
  })

  it('pasa el diario a texto con las preguntas respondidas', () => {
    const t = diarioEnTexto({ 'Salmo 103:1–14': { respuestas: ['Su misericordia', '', ''], nota: 'Gracias' } })
    expect(t).toContain('Día 1: Salmo 103:1–14')
    expect(t).toContain(DIAS[0].preguntas[0])
    expect(t).not.toContain(DIAS[0].preguntas[1])
    expect(t).toContain('Gracias')
  })

  it('sabe qué día toca hoy y cuáles quedaron sin marcar', () => {
    expect(diaDeHoy('2026-12-10', new Date(2026, 11, 17))).toBe(8)
    expect(pendientes(new Set([DIAS[1].ref]), 4).map((d) => d.dia)).toEqual([1, 3])
    expect(siguienteSinHacer(new Set([DIAS[0].ref]))?.dia).toBe(2)
    expect(leerInicio(memoria({ planDevocionalInicio: 'mañana' }))).toBeNull()
  })
})

describe('calendario', () => {
  it('crea un evento por día', () => {
    const ics = calendario('2026-12-30', new Date('2026-12-17T12:00:00Z'), 'https://ejemplo.org/p')
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(48)
    expect(ics).toContain('DTSTART;VALUE=DATE:20261230')
    expect(ics).toContain('DTEND;VALUE=DATE:20270216')
    for (const linea of ics.split('\r\n')) expect(new TextEncoder().encode(linea).length).toBeLessThanOrEqual(75)
  })
})
