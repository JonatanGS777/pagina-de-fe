import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { CAMBIOS, corregir, SENALES, VERSICULOS } from './datos'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/analisisescatologico/tecnologia.html'),
  'utf-8',
)
const TEXTO_VIEJO = VIEJA.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&')
  .replace(/\s/g, '')

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return clave === 'id' ? [] : [v.replace(/\*\*/g, '')]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}

describe('La marca de la bestia', () => {
  it('copia cada texto de la página vieja sin cambios', () => {
    for (const t of cadenas(C)) expect(TEXTO_VIEJO, t).toContain(t.replace(/\s/g, ''))
    expect(C.TECNOLOGIAS.tecnologias.map((t) => t.id)).toEqual(['neural', 'ocular', 'muscular', 'auditory'])
    for (const t of C.TECNOLOGIAS.tecnologias) expect(t.campos).toHaveLength(3)
    expect(C.CRONOLOGIA.fases).toHaveLength(4)
    expect(C.LLAMADO.pasos?.campos).toHaveLength(5)
  })

  it('aplica cada cambio una vez y no quedan rayas, salvo los rangos de años', () => {
    const todo = JSON.stringify(C)
    for (const c of CAMBIOS) expect(todo.split(JSON.stringify(c.antes).slice(1, -1)).length - 1, c.antes).toBe(1)
    const crudas = (v: unknown): string[] =>
      typeof v === 'string'
        ? [v]
        : Array.isArray(v)
          ? v.flatMap(crudas)
          : v && typeof v === 'object'
            ? Object.values(v).flatMap(crudas)
            : []
    const mostrado = crudas(C).map(corregir).join('\n')
    expect(mostrado.replace(/\d–\d/g, '')).not.toMatch(/[—–]/)
    expect(mostrado).not.toContain('Paráfrasis')
  })

  it('cada cita tiene su pasaje en RVR1960 y cada tecnología su señal en la lámina', () => {
    const citas = [
      C.PORTADA.versiculo.cita,
      ...C.PROFECIAS.versiculos.map((v) => v.cita),
      ...C.DECEPCION.versiculos.map((v) => v.cita),
      C.LLAMADO.versiculo.cita,
    ].map(corregir)
    expect([...citas].sort()).toEqual(Object.keys(VERSICULOS).sort())
    const daniel = C.DECEPCION.versiculos.find((v) => v.cita.includes('Daniel'))!
    expect(corregir(daniel.texto)).toBe(`"${VERSICULOS['Daniel 11:32'].versos[0].texto}"`)
    const marcos = corregir(C.LLAMADO.versiculo.texto)
    expect(marcos).toContain('Velad, pues, porque no sabéis')
    expect(Object.keys(SENALES).sort()).toEqual(C.TECNOLOGIAS.tecnologias.map((t) => t.id).sort())
  })
})

describe('Nubes de puntos del escáner (scripts/nube-de-puntos.py)', () => {
  it('trae la cabeza, la mano y una señal en 3D por tecnología', () => {
    const carpeta = path.resolve(__dirname, 'nube')
    const cabeza = fs.readFileSync(path.join(carpeta, 'cabeza.bin'))
    const mano = fs.readFileSync(path.join(carpeta, 'mano.bin'))
    expect(cabeza.length % 6).toBe(0)
    expect(mano.length % 6).toBe(0)
    expect(cabeza.length / 6).toBeGreaterThan(5000)
    expect(mano.length / 6).toBeGreaterThan(2000)
    const senales = JSON.parse(fs.readFileSync(path.join(carpeta, 'senales.json'), 'utf-8'))
    expect(Object.keys(senales).sort()).toEqual(C.TECNOLOGIAS.tecnologias.map((t) => t.id).sort())
    for (const p of Object.values(senales) as number[][]) {
      expect(p).toHaveLength(3)
      for (const c of p) expect(Math.abs(c)).toBeLessThanOrEqual(1)
    }
  })
})
