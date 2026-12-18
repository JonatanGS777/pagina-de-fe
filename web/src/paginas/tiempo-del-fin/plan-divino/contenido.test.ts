import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { partirEnCitas } from '../rvr1960'
import * as C from './contenido'
import { COLUMNAS_CARTA, CORRECCIONES_RVR1960, INICIO_DISPENSACIONES, TRAMOS_FASES, VERSICULOS } from './datos'

const { ATRIBUTOS, CIERRE, DISPENSACIONES, FASES, FUNDAMENTOS, PORTADA, PRESENTACION, PROPOSITO } = C

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/fundamentos/plan-divino.html'),
  'utf-8',
)

/** Texto visible de la página vieja, sin etiquetas y con los espacios juntados. */
const TEXTO_VIEJO = VIEJA.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<\/?strong>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

/** Todas las cadenas visibles del contenido; rutas, enlaces y textos alternativos se prueban aparte. */
function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return ['src', 'href', 'id', 'alt'].includes(clave) ? [] : [v]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}
const TODOS = cadenas(C)
const LEIBLES = [
  ...FASES.flatMap((f) => [...f.parrafos, ...f.items]),
  ...PROPOSITO.rasgos.map((r) => r.texto),
  ...ATRIBUTOS.lista.map((a) => a.texto),
]

describe('El plan divino', () => {
  it('copia sin cambios cada texto de la página vieja', () => {
    for (const t of TODOS) expect(TEXTO_VIEJO, t).toContain(t)
  })

  it('tiene todas las piezas de la página vieja', () => {
    const ids = [...VIEJA.matchAll(/<li><a href="#([^"]+)">/g)].map((m) => m[1])
    expect(FASES.map((f) => f.id)).toEqual(ids)
    expect(PROPOSITO.rasgos).toHaveLength(4)
    expect(DISPENSACIONES.lista).toHaveLength(7)
    expect(ATRIBUTOS.lista).toHaveLength(6)
    expect(FUNDAMENTOS.lista).toHaveLength(6)
    expect(PROPOSITO.cierre.cita).toBe('Romanos 11:36')
    expect([PORTADA.titulo, PRESENTACION.titulo, CIERRE.titulo].every(Boolean)).toBe(true)
    expect(VIEJA).toContain(`href="${CIERRE.enlace.href}"`)
  })

  it('las dos imágenes existen en la carpeta del sitio viejo', () => {
    const figuras = FASES.flatMap((f) => ('figura' in f && f.figura ? [f.figura] : []))
    expect(figuras).toHaveLength(2)
    for (const f of figuras) {
      const archivo = path.resolve(__dirname, '../../../../../page/Tiempo del Fin/images', f.src.split('/').pop()!)
      expect(fs.existsSync(archivo), f.src).toBe(true)
      expect(VIEJA).toContain(`alt="${f.alt}"`)
    }
  })

  it('la carta cubre cada fase una vez y deja las dispensaciones dentro de la línea', () => {
    expect(TRAMOS_FASES.map((t) => t.id)).toEqual(FASES.map((f) => f.id))
    const fin = INICIO_DISPENSACIONES + 2 * DISPENSACIONES.lista.length
    expect(fin).toBeLessThanOrEqual(COLUMNAS_CARTA + 1)
    let ultimo = 1
    for (const t of TRAMOS_FASES) {
      if ('punto' in t) {
        expect(t.punto).toBe(ultimo)
        continue
      }
      expect(t.desde).toBe(ultimo)
      expect(t.hasta).toBeGreaterThan(t.desde)
      ultimo = t.hasta
    }
    expect(ultimo).toBe(COLUMNAS_CARTA + 1)
    // La encarnación cae en el paso de la Ley (Moisés-Cristo) a la Gracia (Cristo-rapto).
    const punto = TRAMOS_FASES.find((t) => 'punto' in t)!
    const gracia = DISPENSACIONES.lista.findIndex((d) => d.periodo.startsWith('Cristo'))
    expect('punto' in punto && punto.punto).toBe(INICIO_DISPENSACIONES + 2 * gracia)
    expect(FASES.find((f) => f.id === punto.id)!.parrafos.join(' ')).toContain('punto central de la historia')
  })

  it('cada cita que se abre aparece en el texto y trae sus versículos', () => {
    const todo = LEIBLES.join(' ')
    for (const [clave, pasaje] of Object.entries(VERSICULOS)) {
      expect(todo, clave).toContain(clave)
      expect(pasaje.versos.length).toBeGreaterThan(0)
      for (const v of pasaje.versos) expect(v.texto).not.toMatch(/\(\w\)|\[\w\]|<|\s{2}/)
    }
    for (const t of LEIBLES) {
      expect(
        partirEnCitas(t, Object.keys(VERSICULOS))
          .map((x) => x.valor)
          .join(''),
      ).toBe(t)
    }
  })

  it('cambia a RVR1960 solo las dos citas aprobadas', () => {
    expect(Object.keys(CORRECCIONES_RVR1960).sort()).toEqual(['1 Corintios 15:24,28', 'Apocalipsis 21:1-3'])
    const citas = [...FASES.map((f) => f.cita), ...FUNDAMENTOS.lista]
    for (const [cita, c] of Object.entries(CORRECCIONES_RVR1960)) {
      expect(citas.find((x) => x.cita === cita)?.texto).toBe(c.antes)
      expect(c.ahora).not.toBe(c.antes)
    }
    expect(CORRECCIONES_RVR1960['1 Corintios 15:24,28'].ahora).toContain('[...] Pero luego que todas las cosas')
    expect(CORRECCIONES_RVR1960['Apocalipsis 21:1-3'].ahora.startsWith('Vi un cielo nuevo')).toBe(true)
  })

  it('no deja la raya larga en ningún texto', () => {
    expect(JSON.stringify(C)).not.toContain('—')
  })
})
