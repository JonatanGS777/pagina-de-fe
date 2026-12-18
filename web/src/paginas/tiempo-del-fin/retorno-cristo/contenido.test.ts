import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { partirEnCitas } from '../rvr1960'
import { CIERRE, PORTADA, SECCIONES } from './contenido'
import { ANCLAS_PREGUNTAS, CORRECCIONES_RVR1960, MOMENTO_DEL_RAPTO, VERSICULOS } from './datos'
import type { Bloque } from './tipos'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/fundamentos/retorno-cristo.html'),
  'utf-8',
)

/** Texto visible de la página vieja, sin etiquetas y con los espacios juntados. */
const TEXTO_VIEJO = VIEJA.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<\/?strong>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function textos(b: Bloque): string[] {
  switch (b.tipo) {
    case 'parrafo':
    case 'subtitulo':
      return [b.texto]
    case 'lista':
      return b.items
    case 'tarjeta':
      return b.bloques.flatMap(textos)
    case 'versiculo':
      return [b.texto, b.cita]
    case 'hitos':
      return b.hitos.flatMap((h) => [h.titulo, ...h.parrafos, h.citas])
    case 'terminos':
      return b.terminos.flatMap((t) => [t.termino, t.texto])
    case 'escudos':
      return b.escudos.flatMap((e) => [e.titulo, e.texto])
    case 'posturas':
      return b.posturas.flatMap((p) => [p.nombre, p.autores, p.texto, ...p.items])
    case 'figura':
      return [b.pie]
    case 'tabla':
      return [...b.encabezados, ...b.filas.flatMap((f) => [f.evento, f.descripcion, f.referencias])]
    case 'nota':
      return [b.titulo, b.texto]
    case 'preguntas':
      return b.preguntas.flatMap((p) => [p.pregunta, ...p.bloques.flatMap(textos)])
  }
}

const BLOQUES = SECCIONES.flatMap((s) => s.bloques)
const TODOS = BLOQUES.flatMap(textos)
const sinNegritas = (t: string) => t.replace(/\*\*/g, '')
function buscar<T extends Bloque['tipo']>(tipo: T): Extract<Bloque, { tipo: T }>[] {
  const todos = (bs: Bloque[]): Bloque[] => bs.flatMap((b) => (b.tipo === 'tarjeta' ? [b, ...todos(b.bloques)] : [b]))
  return todos(BLOQUES).filter((b): b is Extract<Bloque, { tipo: T }> => b.tipo === tipo)
}

describe('El retorno de Cristo', () => {
  it('copia sin cambios cada texto de la página vieja', () => {
    const portada = [PORTADA.etiqueta, PORTADA.titulo, PORTADA.texto, CIERRE.titulo, CIERRE.texto, CIERRE.enlace.texto]
    for (const t of [...portada, ...TODOS]) expect(TEXTO_VIEJO, t).toContain(sinNegritas(t))
    for (const s of SECCIONES) {
      expect(TEXTO_VIEJO).toContain(s.titulo)
      expect(TEXTO_VIEJO).toContain(s.indice)
    }
    expect(VIEJA).toContain(`href="${CIERRE.enlace.href}"`)
  })

  it('tiene las siete secciones en el orden del índice viejo y todas sus piezas', () => {
    const ids = [...VIEJA.matchAll(/<li><a href="#([^"]+)">/g)].map((m) => m[1])
    expect(SECCIONES.map((s) => s.id)).toEqual(ids)
    expect(buscar('hitos')[0].hitos).toHaveLength(3)
    expect(buscar('terminos')[0].terminos).toHaveLength(3)
    expect(buscar('escudos').map((e) => e.escudos.length)).toEqual([3, 4])
    expect(buscar('posturas')[0].posturas).toHaveLength(3)
    expect(buscar('tabla')[0].filas).toHaveLength(6)
    expect(buscar('preguntas')[0].preguntas).toHaveLength(4)
    expect(buscar('figura')).toHaveLength(1)
    expect(buscar('nota')).toHaveLength(1)
  })

  it('la imagen existe en la carpeta del sitio viejo', () => {
    const img = buscar('figura')[0]
    const archivo = path.resolve(__dirname, '../../../../../page/Tiempo del Fin/images', img.src.split('/').pop()!)
    expect(fs.existsSync(archivo)).toBe(true)
    expect(VIEJA).toContain(`alt="${img.alt}"`)
  })

  it('cada postura tiene su momento del rapto con palabras de su propia descripción', () => {
    for (const p of buscar('posturas')[0].posturas) {
      const m = MOMENTO_DEL_RAPTO[p.nombre]
      expect(m, p.nombre).toBeDefined()
      expect(p.texto).toContain(m.palabras)
    }
    expect(new Set(Object.values(MOMENTO_DEL_RAPTO).map((m) => m.lugar)).size).toBe(3)
  })

  it('cada cita que se abre aparece en el texto y trae sus versículos', () => {
    const todo = TODOS.join(' ')
    for (const [clave, pasaje] of Object.entries(VERSICULOS)) {
      expect(todo, clave).toContain(clave)
      expect(pasaje.versos.length, clave).toBeGreaterThan(0)
      for (const v of pasaje.versos) expect(v.texto).not.toMatch(/\(\w\)|<|\s{2}/)
    }
    expect(VERSICULOS['Zacarías 14:4,9'].versos.map((v) => v.n)).toEqual([4, 9])
    expect(VERSICULOS['Mateo 24:5, 24'].versos.map((v) => v.n)).toEqual([5, 24])
    expect(VERSICULOS['25:31-46'].cita).toBe('Mateo 25:31-46')
    expect(VERSICULOS['19:11-16'].cita).toBe('Apocalipsis 19:11-16')
  })

  it('reconoce las citas compuestas sin perder texto', () => {
    const claves = Object.keys(VERSICULOS)
    for (const t of TODOS) {
      expect(
        partirEnCitas(t, claves)
          .map((x) => x.valor)
          .join(''),
      ).toBe(t)
    }
    const hito = 'Mateo 24:30-31, 25:31-46; Lucas 21:25-28'
    expect(
      partirEnCitas(hito, claves)
        .filter((x) => x.tipo === 'cita')
        .map((x) => x.valor),
    ).toEqual(['Mateo 24:30-31', '25:31-46', 'Lucas 21:25-28'])
  })

  it('cambia a RVR1960 solo 1 Juan 2:28', () => {
    expect(Object.keys(CORRECCIONES_RVR1960)).toEqual(['1 Juan 2:28'])
    const v = buscar('versiculo').find((b) => b.cita === '1 Juan 2:28')
    expect(v?.texto).toBe(CORRECCIONES_RVR1960['1 Juan 2:28'].antes)
  })

  it('da un enlace propio y único a cada pregunta', () => {
    expect(ANCLAS_PREGUNTAS).toHaveLength(buscar('preguntas')[0].preguntas.length)
    expect(new Set([...ANCLAS_PREGUNTAS, ...SECCIONES.map((s) => s.id)]).size).toBe(ANCLAS_PREGUNTAS.length + 7)
    const dos = buscar('preguntas')[0].preguntas[2]
    expect(dos.pregunta).toContain('segunda venida')
    expect(dos.bloques.find((b) => b.tipo === 'lista')).toMatchObject({
      items: [expect.stringContaining('primera'), expect.stringContaining('segunda')],
    })
  })

  it('no deja la raya larga en ningún texto', () => {
    expect(JSON.stringify({ PORTADA, SECCIONES, CIERRE })).not.toContain('—')
  })
})
