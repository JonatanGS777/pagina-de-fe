import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { CAMBIOS, corregir, escribirCifra, partirCifra, partirPais, VERSICULOS } from './datos'
import { LUGARES } from './mapa'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/analisisescatologico/conversiones.html'),
  'utf-8',
)
const TEXTO_VIEJO = VIEJA.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<\/(p|div|h\d|span)>/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return clave === 'tipo' ? [] : [v.replace(/\*\*/g, '').replace(/_/g, '')]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}

describe('Avivamientos recientes', () => {
  it('copia cada texto de la página vieja sin cambios', () => {
    for (const t of cadenas(C)) expect(TEXTO_VIEJO, t).toContain(t)
    expect(C.SECCIONES).toHaveLength(9)
    expect(C.SECCIONES.flatMap((s) => s.bloques as { tipo: string }[]).filter((b) => b.tipo === 'cifra')).toHaveLength(
      8,
    )
    expect(JSON.stringify(C)).not.toContain('Análisis escatológico')
    const oraciones = (C.SECCIONES[8].bloques as { tipo: string; texto?: string }[]).filter((b) => b.tipo === 'oracion')
    expect(oraciones.map((o) => o.texto).filter(Boolean)).toHaveLength(5)
  })

  it('aplica cada cambio una vez: Joel en RVR1960 y Zakaria', () => {
    const todo = JSON.stringify(C)
    for (const c of CAMBIOS) expect(todo.split(c.antes).length - 1, c.antes).toBe(1)
    const joel = C.SECCIONES[4].bloques[0] as unknown as { texto: string }
    expect(corregir(joel.texto)).toContain('"Y después de esto derramaré mi Espíritu sobre toda carne')
    expect(VERSICULOS['Joel 2:28-32'].versos[0].texto).toMatch(/^Y después de esto derramaré/)
  })

  it('cada país tiene su lugar en el mapa y sin bandera ni raya', () => {
    const paises = (C.SECCIONES[3].bloques as unknown as { texto: string }[]).map((b) => partirPais(b.texto))
    expect(paises.map((p) => p.nombre).sort()).toEqual(Object.keys(LUGARES).sort())
    for (const p of paises) expect(p.nota).toBeTruthy()
  })

  it('las cifras terminan escritas igual que en la página vieja', () => {
    expect(partirCifra('1:7')).toBeNull()
    for (const n of ['2,64 mil millones', '1 millón', '450.000', '78', '900.000']) {
      const p = partirCifra(n)!
      expect(escribirCifra(p.valor, p.decimales) + p.resto).toBe(n)
    }
  })
})
