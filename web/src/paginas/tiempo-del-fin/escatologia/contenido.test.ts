import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { partirEnCitas } from '../rvr1960'
import * as C from './contenido'
import { CAMBIOS, corregir, ETAPAS, NIVELES, RAMAS_ARBOL, VERSICULOS } from './datos'

const { COMPARACION, CORRIENTES, INDICE, SECCIONES } = C

const VIEJA = fs.readFileSync(path.resolve(__dirname, '../../../../../page/Tiempo del Fin/escatologia.html'), 'utf-8')

/** Texto visible de la página vieja, sin etiquetas y con los espacios juntados. */
const TEXTO_VIEJO = VIEJA.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<\/?strong>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return ['id', 'tipo'].includes(clave) ? [] : [v]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}
const TODOS = cadenas(C)
const TEXTO_NUEVO = TODOS.map(corregir).join('\n')

describe('Escatología protestante', () => {
  it('copia sin cambios cada texto de la página vieja', () => {
    for (const t of TODOS) expect(TEXTO_VIEJO, t).toContain(t)
  })

  it('tiene todas las piezas de la página vieja', () => {
    expect(INDICE).toHaveLength(12)
    expect(CORRIENTES.ramas.map((r) => r.id)).toEqual(INDICE.slice(3, 8).map((x) => x.id))
    expect(CORRIENTES.ramas.map((r) => r.titulo)).toEqual(INDICE.slice(3, 8).map((x) => x.texto))
    expect(COMPARACION.filas).toHaveLength(5)
    expect(COMPARACION.columnas).toHaveLength(5)
    expect(SECCIONES.map((s) => s.id)).toEqual([
      'introduccion',
      'fundamentos',
      'historia',
      'apocaliptica',
      'implicaciones',
      'conclusion',
    ])
    for (const s of INDICE) expect(VIEJA).toContain(`href="#${s.id}"`)
    const etapas = SECCIONES.flatMap((s) => s.bloques).filter((b) => b.tipo === 'etapa')
    expect(etapas).toHaveLength(ETAPAS.length)
    expect(VIEJA.match(/class="lineage-label"/g)).toHaveLength(ETAPAS.length)
    // Cada párrafo de la página vieja quedó en el contenido: además de las secciones, el lema de la portada, la
    // entrada de las corrientes, las ramas y el destacado del cuadro; el párrafo del pie del sitio viejo no cuenta.
    const viejos = [...VIEJA.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].length
    const nuevos = SECCIONES.flatMap((s) => s.bloques).reduce(
      (n, b) => n + (b.tipo === 'parrafo' ? 1 : (b.parrafos?.length ?? 0)),
      0,
    )
    const otros =
      1 +
      1 +
      CORRIENTES.ramas.flatMap((r) => r.parrafos).length +
      COMPARACION.bloques.flatMap((b) => b.parrafos ?? []).length
    expect(nuevos + otros).toBe(viejos - 1)
  })

  it('aplica cada cambio aprobado una sola vez y deja el resto igual', () => {
    expect(CAMBIOS).toHaveLength(10)
    const todo = TODOS.join('\n')
    for (const c of CAMBIOS) {
      expect(todo.split(c.antes).length - 1, c.antes).toBe(1)
      expect(TEXTO_NUEVO).toContain(c.ahora)
    }
    for (const nombre of ['Th. Ice', 'J. Owen', 'Claude B. Boyd', 'C. J. Ryrie', 'William Peterson', 'Sailhamer'])
      expect(TEXTO_NUEVO).not.toContain(nombre)
    expect(TEXTO_NUEVO).not.toMatch(/[—–](?!\d)/)
    expect(TEXTO_NUEVO).toContain('Mateo 24–25')
  })

  it('el árbol tiene una punta por corriente y sale del tronco o de otra rama', () => {
    expect(RAMAS_ARBOL.map((r) => r.id).sort()).toEqual(CORRIENTES.ramas.map((r) => r.id).sort())
    expect(new Set(RAMAS_ARBOL.map((r) => r.columna)).size).toBe(5)
    for (const r of RAMAS_ARBOL) {
      expect(r.nace).toBeGreaterThanOrEqual(0)
      expect(r.nace).toBeLessThan(NIVELES.length)
      if (r.de !== 'tronco') expect(RAMAS_ARBOL.find((o) => o.id === r.de)!.nace).toBeLessThan(r.nace)
    }
  })

  it('cada cita que se abre aparece en el texto y trae sus versículos', () => {
    for (const [clave, pasaje] of Object.entries(VERSICULOS)) {
      expect(TEXTO_NUEVO, clave).toContain(clave)
      expect(pasaje.versos.length).toBeGreaterThan(0)
      for (const v of pasaje.versos) expect(v.texto).not.toMatch(/\(\w\)|\[\w\]|<|\s{2}/)
    }
    for (const t of TODOS) {
      expect(
        partirEnCitas(t, Object.keys(VERSICULOS))
          .map((x) => x.valor)
          .join(''),
      ).toBe(t)
    }
  })
})
