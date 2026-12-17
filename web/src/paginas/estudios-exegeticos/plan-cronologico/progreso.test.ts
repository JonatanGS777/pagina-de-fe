import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import {
  calendario,
  CLAVE_AVANCE,
  diaDeHoy,
  diasLeidos,
  guardarAvance,
  LECTURAS,
  lecturaDelDia,
  leerAvance,
  leerInicio,
  pendientes,
  siguienteSinLeer,
  TOTAL,
  TRAMOS,
  type Almacen,
} from './progreso'

const RAIZ = path.resolve(import.meta.dirname, '../../../../..')
const HTML = fs.readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/planes/plan-cronologico.html'), 'utf8')
const VIEJA = HTML.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

function textos(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (Array.isArray(x)) return x.flatMap(textos)
  if (x && typeof x === 'object')
    return Object.entries(x).flatMap(([k, v]) => (['id', 'corto'].includes(k) ? [] : textos(v)))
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

const NUEVAS = LECTURAS.filter((l) => 'nueva' in l)

describe('contenido', () => {
  it('copia tal cual el texto de la página vieja, salvo las 17 lecturas añadidas', () => {
    const { PERIODOS, ...resto } = C
    const periodos = PERIODOS.map((p) => ({
      ...p,
      grupos: p.grupos.map((g) => ({
        ...g,
        lecturas: g.lecturas.filter((l) => !('nueva' in l)).map((l) => [l.ref, l.nota]),
      })),
    }))
    const faltan = textos([resto, periodos]).filter((t) => !VIEJA.includes(t))
    expect(faltan).toEqual([])
    expect(NUEVAS).toHaveLength(17)
    expect(LECTURAS).toHaveLength(112)
  })

  it('reparte las lecturas en 365 días seguidos, sin huecos ni repeticiones', () => {
    let dia = 1
    for (const l of LECTURAS) {
      expect(l.inicio).toBe(dia)
      expect(l.fin).toBeGreaterThanOrEqual(l.inicio)
      dia = l.fin + 1
    }
    expect(dia - 1).toBe(TOTAL)
    expect(new Set(LECTURAS.map((l) => l.ref)).size).toBe(LECTURAS.length)
    expect(TRAMOS[0].inicio).toBe(1)
    expect(TRAMOS[9].fin).toBe(365)
  })

  it('incluye los libros que la página vieja dejaba fuera', () => {
    const refs = LECTURAS.map((l) => l.ref).join(' | ')
    for (const r of ['1 Crónicas 1–9', '2 Crónicas 33–36', 'Salmos 107–150', 'Joel 1–3', 'Marcos 11–13'])
      expect(refs).toContain(r)
  })
})

describe('avance', () => {
  it('guarda por referencia, en orden del plan, e ignora lo que no existe', () => {
    const a = memoria()
    guardarAvance(a, new Set(['Job 1–14', 'Génesis 1–3']))
    expect(JSON.parse(a.datos[CLAVE_AVANCE])).toEqual(['Génesis 1–3', 'Job 1–14'])
    a.datos[CLAVE_AVANCE] = JSON.stringify(['Génesis 1–3', 'Libro inventado', 7])
    expect([...leerAvance(a)]).toEqual(['Génesis 1–3'])
    a.datos[CLAVE_AVANCE] = '{roto'
    expect(leerAvance(a).size).toBe(0)
  })

  it('cuenta los días leídos por período', () => {
    const l = LECTURAS[1]
    const { total, porPeriodo } = diasLeidos(new Set([l.ref]))
    expect(total).toBe(l.fin - l.inicio + 1)
    expect(porPeriodo[0]).toBe(total)
  })

  it('sabe qué lectura toca hoy y cuáles quedaron atrás', () => {
    expect(diaDeHoy('2026-12-10', new Date(2026, 11, 17))).toBe(8)
    expect(diaDeHoy('2026-12-31', new Date(2027, 0, 1))).toBe(2)
    expect(lecturaDelDia(1)?.ref).toBe(LECTURAS[0].ref)
    expect(lecturaDelDia(365)?.ref).toBe('Apocalipsis 15–22')
    expect(lecturaDelDia(0)).toBeNull()
    const hoy = LECTURAS[3].inicio
    expect(pendientes(new Set([LECTURAS[1].ref]), hoy).map((l) => l.n)).toEqual([1, 3])
    expect(siguienteSinLeer(new Set([LECTURAS[0].ref]))?.n).toBe(2)
    expect(leerInicio(memoria({ planCronologicoInicio: 'ayer' }))).toBeNull()
  })
})

describe('calendario', () => {
  it('crea un evento por lectura que abarca sus días', () => {
    const ics = calendario('2026-12-30', new Date('2026-12-17T12:00:00Z'), 'https://ejemplo.org/p')
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(LECTURAS.length)
    expect(ics).toContain('DTSTART;VALUE=DATE:20261230')
    const ultima = LECTURAS[LECTURAS.length - 1]
    expect(ics).toContain(`DTEND;VALUE=DATE:20271230`)
    expect(ultima.fin).toBe(365)
    for (const linea of ics.split('\r\n')) expect(new TextEncoder().encode(linea).length).toBeLessThanOrEqual(75)
    expect(ics).toContain('\\,')
  })
})
