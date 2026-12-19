import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { CAMBIOS, corregir, VERSICULOS } from './datos'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/analisisescatologico/economiaglobal.html'),
  'utf-8',
)
const TEXTO_VIEJO = VIEJA.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '')
  .replace(/<\/(p|div|h\d|span|li|small)>/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return clave === 'tipo' ? [] : [v.replace(/\*\*/g, '')]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}
const bloques = C.SECCIONES.flatMap((s) => s.bloques as { tipo: string; texto?: string; cita?: string }[])

describe('Economía global', () => {
  it('copia cada texto de la página vieja sin cambios', () => {
    const sinEspacios = TEXTO_VIEJO.replace(/\s/g, '')
    for (const t of cadenas(C)) expect(sinEspacios, t).toContain(t.replace(/\s/g, ''))
    expect(C.SECCIONES).toHaveLength(8)
    expect(bloques.filter((b) => b.tipo === 'cifra')).toHaveLength(7)
    expect(bloques.filter((b) => b.tipo === 'punto')).toHaveLength(24)
    expect(JSON.stringify(C)).not.toContain('Análisis escatológico')
  })

  it('aplica cada cambio una vez y no quedan rayas ni banderas', () => {
    const todo = JSON.stringify(C)
    for (const c of CAMBIOS) expect(todo.split(c.antes.replace(/"/g, '\\"')).length - 1, c.antes).toBe(1)
    const mostrado = cadenas(C).map(corregir).join('\n')
    expect(mostrado).not.toMatch(/[—–]/)
    expect(mostrado).not.toMatch(/\p{Regional_Indicator}/u)
    expect(mostrado).toContain('utilizada por 21 países')
    expect(mostrado).toContain('Lanzamiento proyectado: 2029')
  })

  it('cada versículo tiene su pasaje en RVR1960', () => {
    const citas = [C.PORTADA.versiculo.cita, ...bloques.filter((b) => b.tipo === 'versiculo').map((b) => b.cita!)]
    expect(citas.sort()).toEqual(Object.keys(VERSICULOS).sort())
    const apoc18 = bloques.find((b) => b.cita === 'Apocalipsis 18:10-11')!
    expect(corregir(apoc18.texto!)).toMatch(/^"Parándose lejos.*mercaderías;"$/)
    expect(VERSICULOS['Apocalipsis 18:10-11'].versos[0].texto).toMatch(/^parándose lejos/)
  })
})
