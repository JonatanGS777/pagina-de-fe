import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { partirEnCitas } from '../rvr1960'
import { CITA_INICIAL, PORTADA, SECCIONES } from './contenido'
import { CORRECCIONES_RVR1960, VERSICULOS } from './datos'
import type { Bloque } from './tipos'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/fundamentos/base-profetica.html'),
  'utf-8',
)

/** Texto visible de la página vieja, sin etiquetas y con los espacios juntados. */
const TEXTO_VIEJO = VIEJA.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function textos(b: Bloque): string[] {
  switch (b.tipo) {
    case 'parrafo':
    case 'subtitulo':
    case 'grupo':
      return [b.texto]
    case 'lista':
      return b.items
    case 'caja':
      return [b.titulo, ...b.items]
    case 'tarjeta':
      return b.bloques.flatMap(textos)
    case 'versiculo':
      return [b.texto, b.cita]
    case 'dicho':
      return [b.texto, b.autor]
    case 'libro':
      return [b.nombre, b.referencia, b.texto, ...b.items].filter(Boolean)
    case 'promesa':
      return b.pasos.map((p) => `${p.texto} (${p.cita})`)
  }
}

const TODOS = SECCIONES.flatMap((s) => s.bloques.flatMap(textos))
const sinNegritas = (t: string) => t.replace(/\*\*/g, '')

describe('Base profética', () => {
  it('copia sin cambios cada texto de la página vieja', () => {
    for (const t of [PORTADA.titulo, PORTADA.texto, CITA_INICIAL.texto, CITA_INICIAL.cita, ...TODOS]) {
      expect(TEXTO_VIEJO, t).toContain(sinNegritas(t))
    }
    for (const s of SECCIONES) {
      expect(TEXTO_VIEJO).toContain(s.titulo)
      expect(TEXTO_VIEJO).toContain(s.indice)
    }
  })

  it('tiene las siete secciones en el orden del índice viejo', () => {
    const ids = [...VIEJA.matchAll(/<li><a href="#([^"]+)">/g)].map((m) => m[1])
    expect(SECCIONES.map((s) => s.id)).toEqual(ids)
    expect(SECCIONES).toHaveLength(7)
  })

  it('no deja la raya larga en ningún texto', () => {
    expect(JSON.stringify({ PORTADA, CITA_INICIAL, SECCIONES })).not.toContain('—')
  })

  it('separa los seis libros con su descripción y su lista', () => {
    const libros = SECCIONES.find((s) => s.id === 'libros')!.bloques.filter((b) => b.tipo === 'libro')
    expect(libros.map((b) => b.nombre)).toEqual([
      'Daniel',
      'Ezequiel',
      'Isaías, Jeremías, Zacarías',
      'Apocalipsis',
      'Discurso del Monte de los Olivos',
      'Epístolas paulinas',
    ])
    for (const b of libros) expect(b.items.length).toBeGreaterThan(0)
  })

  it('pone las siete promesas del Mesías en orden con su cita', () => {
    const promesa = SECCIONES.flatMap((s) => s.bloques).find((b) => b.tipo === 'promesa')!
    expect(promesa.pasos.map((p) => p.cita)).toEqual([
      'Génesis 12:3',
      'Génesis 49:10',
      '2 Samuel 7:12-16',
      'Miqueas 5:2',
      'Isaías 53',
      'Salmo 16:10',
      'Daniel 7:13-14',
    ])
    for (const p of promesa.pasos) expect(VERSICULOS[p.cita]).toBeDefined()
  })

  it('cada cita que se abre aparece en el texto y trae sus versículos', () => {
    const todo = TODOS.join(' ')
    for (const [clave, pasaje] of Object.entries(VERSICULOS)) {
      expect(todo, clave).toContain(clave)
      expect(pasaje.versos.length).toBeGreaterThan(0)
      for (const v of pasaje.versos) expect(v.texto).not.toMatch(/\(\w\)|<|\s{2}/)
    }
    expect(VERSICULOS['Isaías 53'].versos.map((v) => v.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
    expect(VERSICULOS['7:17-27'].cita).toBe('Daniel 7:17-27')
  })

  it('reconoce las citas dentro del texto sin confundirlas', () => {
    const claves = Object.keys(VERSICULOS)
    const t =
      'Jesús afirmó (Juan 5:39), y es "la revelación de Jesucristo" (Apocalipsis 1:1). Apocalipsis 17:7-18 interpreta'
    const citas = partirEnCitas(t, claves)
      .filter((x) => x.tipo === 'cita')
      .map((x) => x.valor)
    expect(citas).toEqual(['Juan 5:39', 'Apocalipsis 1:1', 'Apocalipsis 17:7-18'])
    expect(
      partirEnCitas(t, claves)
        .map((x) => x.valor)
        .join(''),
    ).toBe(t)
  })

  it('cambia a RVR1960 solo las tres citas que el usuario aprobó', () => {
    const versiculos = SECCIONES.flatMap((s) =>
      s.bloques.flatMap((b) => (b.tipo === 'tarjeta' ? b.bloques : [b])),
    ).filter((b) => b.tipo === 'versiculo')
    expect(Object.keys(CORRECCIONES_RVR1960).sort()).toEqual(
      ['1 Juan 2:28', '1 Tesalonicenses 4:18', '2 Pedro 1:20-21'].sort(),
    )
    for (const [cita, c] of Object.entries(CORRECCIONES_RVR1960)) {
      expect(versiculos.find((b) => b.cita === cita)?.texto).toBe(c.antes)
      expect(c.ahora).not.toBe(c.antes)
    }
  })
})
