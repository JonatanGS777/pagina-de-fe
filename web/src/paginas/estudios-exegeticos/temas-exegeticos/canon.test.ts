import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ESTUDIOS, FILTROS, INTRO, INVITACION, PORTADA, VERSICULO } from './contenido'
import {
  altoDelLomo,
  ANTIGUO,
  APARTE,
  coincide,
  estudioDelLibro,
  estudioPorId,
  marcador,
  minutos,
  NUEVO,
  UBICACION,
} from './canon'

const RAIZ = path.resolve(__dirname, '../../../../..')
const VIEJA = fs
  .readFileSync(path.join(RAIZ, 'page/Estudios Exegéticos/temas-exegeticos.html'), 'utf8')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const textos = [
      ...Object.values(PORTADA),
      ...Object.values(INTRO),
      ...FILTROS.map((f) => f.nombre),
      ...ESTUDIOS.flatMap((e) => [e.etiqueta, e.titulo, e.texto, e.lectura, e.enlace]),
      ...Object.values(VERSICULO),
      INVITACION.titulo,
      INVITACION.texto,
      ...INVITACION.botones.map((b) => b.texto),
    ]
    for (const t of textos) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('cada estudio tiene su página y su foto', () => {
    for (const e of ESTUDIOS) {
      expect(fs.existsSync(path.join(RAIZ, `page/Estudios Exegéticos/${e.id}.html`)), e.id).toBe(true)
      expect(fs.existsSync(path.join(RAIZ, `images/${e.imagen}.webp`)), e.imagen).toBe(true)
    }
    expect(fs.existsSync(path.join(RAIZ, 'page/Estudios Exegéticos/images/hero-temas-exegeticos.webp'))).toBe(true)
  })

  it('los botones de la invitación llevan a páginas que existen', () => {
    for (const b of INVITACION.botones) expect(fs.existsSync(path.join(RAIZ, b.href))).toBe(true)
  })
})

describe('canon', () => {
  it('tiene 39 libros en el AT, 27 en el NT y 1189 capítulos', () => {
    expect(ANTIGUO).toHaveLength(39)
    expect(NUEVO).toHaveLength(27)
    const suma = (l: typeof ANTIGUO) => l.reduce((s, b) => s + b.capitulos, 0)
    expect(suma(ANTIGUO)).toBe(929)
    expect(suma(NUEVO)).toBe(260)
  })

  it('cada estudio con libro está en el estante y el capítulo cabe en el libro', () => {
    for (const [id, u] of Object.entries(UBICACION)) {
      const libro = [...ANTIGUO, ...NUEVO].find((l) => l.nombre === u!.libro)
      expect(libro, id).toBeDefined()
      expect(u!.capitulo).toBeLessThanOrEqual(libro!.capitulos)
      expect(estudioDelLibro(u!.libro)?.id).toBe(id)
    }
    expect(APARTE.map((e) => e.id)).toEqual(['templo'])
  })

  it('el lomo más alto es Salmos y el marcador queda dentro', () => {
    expect(altoDelLomo(150)).toBe(1)
    expect(altoDelLomo(1)).toBeGreaterThan(0)
    for (const e of ESTUDIOS) {
      const m = marcador(e)
      if (m !== null) (expect(m).toBeGreaterThan(0), expect(m).toBeLessThanOrEqual(1))
    }
  })

  it('filtra igual que la página vieja', () => {
    const ids = (f: string) => ESTUDIOS.filter((e) => coincide(e, f)).map((e) => e.id)
    expect(ids('all')).toHaveLength(5)
    expect(ids('epistolas')).toEqual(['hebreos7', 'romanos11'])
    expect(ids('antiguo-testamento')).toEqual(['cantarcantares', 'templo'])
    for (const f of FILTROS) expect(ids(f.id).length).toBeGreaterThan(0)
  })

  it('saca los minutos y elige un estudio por defecto', () => {
    expect(ESTUDIOS.map(minutos)).toEqual([25, 30, 35, 28, 32])
    expect(estudioPorId('nada').id).toBe('cantarcantares')
  })
})
