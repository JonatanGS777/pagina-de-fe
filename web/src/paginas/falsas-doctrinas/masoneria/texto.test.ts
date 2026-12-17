import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { FUENTE, INTRODUCCION, SECCIONES } from './contenido'
import { CUENTAS, GRUPOS, mencionesDe, normalizar, oraciones, ORDENES, PARRAFOS, tramos } from './texto'

// La página vieja, que sigue en la raíz del repositorio.
const VIEJA = fs.readFileSync(path.resolve(__dirname, '../../../../../page/Falsas Doctrinas/masoneria.html'), 'utf8')

/** Texto visible de la página vieja, sin etiquetas y con espacios simples. */
function textoDe(html: string): string {
  return html
    .replace(/<em>(.*?)<\/em>/g, '_$1_')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
}

describe('contenido', () => {
  it('copia cada párrafo de la página vieja sin cambiar nada', () => {
    const vieja = textoDe(VIEJA.slice(VIEJA.indexOf('<article>'), VIEJA.indexOf('</article>')))
    for (const p of PARRAFOS) expect(vieja).toContain(p.texto)
    expect(vieja).toContain(FUENTE)
  })

  it('no se salta ningún párrafo de la página vieja', () => {
    const articulo = VIEJA.slice(VIEJA.indexOf('<article>'), VIEJA.indexOf('</article>'))
    const parrafos = articulo.match(/<p[ >]/g) ?? []
    // Los párrafos de la página más la línea de la fuente.
    expect(PARRAFOS.length + 1).toBe(parrafos.length)
  })

  it('conserva las anclas y el orden de las siete secciones', () => {
    expect(SECCIONES.map((s) => s.id)).toEqual([
      'definicion',
      'constructores',
      'templos',
      'origenes',
      'america',
      'rothschild',
      'estructura',
    ])
    expect(INTRODUCCION).toHaveLength(2)
  })
})

describe('oraciones', () => {
  it('unidas otra vez dan el párrafo exacto', () => {
    for (const p of PARRAFOS) expect(oraciones(p.texto).join(' ')).toBe(p.texto)
  })

  it('no corta en iniciales ni abreviaturas', () => {
    expect(oraciones('Lo dirige N. M. Rothschild & Sons. Luego cambió.')).toEqual([
      'Lo dirige N. M. Rothschild & Sons.',
      'Luego cambió.',
    ])
    expect(oraciones('El clan St. Clair es antiguo. Sigue hoy.')).toHaveLength(2)
    expect(oraciones('Al gran maestro Charles I. R. Wolrige Gordon. Otro.')).toHaveLength(2)
  })

  it('ninguna oración de la página empieza en minúscula', () => {
    for (const p of PARRAFOS) for (const o of oraciones(p.texto)) expect(o).toMatch(/^[^a-záéíóúñ]/)
  })
})

describe('mapa de órdenes', () => {
  it('cada orden del mapa aparece al menos una vez en el texto', () => {
    for (const o of ORDENES) expect(CUENTAS[o.id], o.nombre).toBeGreaterThan(0)
  })

  it('los ids son únicos', () => {
    const ids = ORDENES.map((o) => o.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(GRUPOS.map((g) => g.id)).size).toBe(GRUPOS.length)
  })

  it('encuentra la orden sin importar tildes ni mayúsculas', () => {
    const rito = ORDENES.find((o) => o.id === 'rito-escoces')!
    expect(tramos('El Rito Escocés y el rito escoces', rito)).toEqual([
      [3, 15],
      [21, 33],
    ])
  })

  it('normalizar conserva el largo para poder resaltar', () => {
    const s = 'Círculo de Oro, Hermética, Ñ'
    expect(normalizar(s)).toHaveLength(s.length)
  })

  it('Roma no confunde «romana» con otra cosa que la Iglesia católica romana', () => {
    const roma = ORDENES.find((o) => o.id === 'roma')!
    expect(tramos('la Iglesia católica romana', roma)).toHaveLength(1)
    expect(tramos('los romanos', roma)).toHaveLength(0)
  })

  it('cada mención apunta a un párrafo que la contiene', () => {
    for (const o of ORDENES) for (const m of mencionesDe(o)) expect(m.parrafo.texto).toContain(m.oracion)
  })
})
