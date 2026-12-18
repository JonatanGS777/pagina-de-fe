import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { CAMBIOS, corregir, ENLACES_REFERENCIAS, partirTitulo, VERSICULOS_RVR1960 } from './datos'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/lineas-sangre-illuminati.html'),
  'utf-8',
)
const limpiar = (t: string) =>
  t
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<\/(li|p|div|cite|h1|h2|span)>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&middot;/g, '·')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
const TEXTO_VIEJO = limpiar(VIEJA)

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return ['tipo', 'id'].includes(clave) ? [] : [v.replace(/\*\*/g, '').replace(/_/g, '')]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}

describe('Líneas de sangre illuminati', () => {
  it('copia cada texto de la página vieja sin cambios', () => {
    const todas = cadenas(C)
    for (const t of todas) expect(TEXTO_VIEJO, t).toContain(t)
    expect(C.SECCIONES).toHaveLength(7)
    const citas = C.SECCIONES.flatMap((s) => s.bloques).filter((b) => b.tipo === 'cita')
    expect(citas).toHaveLength(20)
    const parrafos = [...C.SECCIONES.flatMap((s) => s.bloques), ...C.ANEXO.bloques].filter((b) => b.tipo === 'parrafo')
    expect(parrafos.length + citas.length + 3 + 3).toBe((VIEJA.match(/<p[ >]/g) ?? []).length)
    expect(TEXTO_VIEJO).toContain('Protocolos de los Sabios Ancianos de Sión')
  })

  it('cada cambio se aplica una vez y no quedan rayas, salvo los rangos de años', () => {
    const todo = cadenas(C).join('\n')
    const original = JSON.stringify(C)
    for (const c of CAMBIOS) expect(original.split(c.antes.replace(/"/g, '\\"')).length - 1, c.antes).toBe(1)
    const nuevo = JSON.stringify(C, (k, v) =>
      typeof v === 'string' ? (k === 'titulo' ? partirTitulo(corregir(v)).texto : corregir(v)) : v,
    )
    const rayas = nuevo.match(/.{0,12}[—–].{0,12}/g) ?? []
    expect(rayas.filter((r) => !/\d–\d/.test(r))).toEqual([])
    expect(todo).not.toBe('')
  })

  it('versículos del anexo en RVR1960 y referencias enlazadas', () => {
    expect(VERSICULOS_RVR1960['Daniel 2:21']).toMatch(/^Él muda los tiempos y las edades/)
    expect(VERSICULOS_RVR1960['Proverbios 21:1']).toMatch(/^Como los repartimientos de las aguas/)
    expect(VERSICULOS_RVR1960['Efesios 6:12']).toMatch(/^Porque no tenemos lucha contra sangre y carne/)
    const citas = C.ANEXO.bloques.filter((b) => b.tipo === 'versiculo').map((b) => corregir(b.cita!))
    expect(citas.sort()).toEqual(Object.keys(VERSICULOS_RVR1960).sort())
    expect(ENLACES_REFERENCIAS).toHaveLength(C.REFERENCIAS.fuentes.length)
    expect(ENLACES_REFERENCIAS[1]).toContain('web.archive.org/web/20251015')
  })
})
