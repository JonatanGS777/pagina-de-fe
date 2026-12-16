import { describe, expect, it } from 'vitest'
import { ASPECTOS, BIBLIOGRAFIA, GLOSARIO, SECCIONES } from './contenido'
import {
  coincidencias,
  hallazgosPorSeccion,
  libroDe,
  librosCitados,
  normalizar,
  textoPlano,
  textosDe,
  trozos,
} from './texto'

const TODOS = [...SECCIONES.flatMap(textosDe), ...BIBLIOGRAFIA, ...GLOSARIO.map((g) => g.definicion)]

describe('contenido', () => {
  it('conserva las anclas de la página original', () => {
    expect(SECCIONES.map((s) => s.id)).toEqual([
      'introduccion',
      'teologico',
      'declive',
      'historico',
      'literatura',
      'nag-hammadi',
      'conclusion',
    ])
    const tabla = SECCIONES[1].bloques.find((b) => b.tipo === 'h3' && b.id === 'tabla')
    expect(tabla).toBeDefined()
  })

  it('tiene los seis aspectos de la tabla comparativa', () => {
    expect(ASPECTOS).toHaveLength(6)
  })

  it('no usa guion largo en ningún texto', () => {
    const largo = String.fromCharCode(0x2014)
    for (const t of TODOS) expect(t).not.toContain(largo)
  })

  it('cada término marcado existe en el glosario', () => {
    const claves = new Set(GLOSARIO.map((g) => g.clave))
    for (const t of TODOS) {
      for (const tr of trozos(t)) if (tr.tipo === 'termino') expect(claves).toContain(tr.clave)
    }
  })

  it('todas las marcas se cierran: no quedan llaves ni corchetes sueltos', () => {
    for (const t of TODOS) expect(textoPlano(t)).not.toMatch(/[{}]|\[\[|\]\]|\*\*|(^|\s)_/)
  })
})

describe('libroDe', () => {
  it('entiende abreviaturas y nombres completos', () => {
    expect(libroDe('1 Jn 4:2-3')).toBe('1 Juan')
    expect(libroDe('1 Juan 2:18-27')).toBe('1 Juan')
    expect(libroDe('Jn 1:14')).toBe('Juan')
    expect(libroDe('Ap 2:6, 15')).toBe('Apocalipsis')
    expect(libroDe('Proverbios 8')).toBe('Proverbios')
    expect(libroDe('1 Corintios 2:6-8')).toBe('1 Corintios')
  })

  it('avisa si no conoce el libro', () => {
    expect(() => libroDe('Hola 1:1')).toThrow()
  })
})

describe('trozos', () => {
  it('separa citas, términos, cursivas y negritas', () => {
    const t = trozos('**Basílides** dijo [[eones|eón]] en _latín_ ({Jn 3:19-21|3:19-21}).')
    expect(t).toEqual([
      { tipo: 'texto', texto: 'Basílides', estilo: 'negrita' },
      { tipo: 'texto', texto: ' dijo ' },
      { tipo: 'termino', clave: 'eones', vista: 'eón' },
      { tipo: 'texto', texto: ' en ' },
      { tipo: 'texto', texto: 'latín', estilo: 'cursiva' },
      { tipo: 'texto', texto: ' (' },
      { tipo: 'cita', cita: 'Jn 3:19-21', vista: '3:19-21', libro: 'Juan' },
      { tipo: 'texto', texto: ').' },
    ])
  })
})

describe('búsqueda', () => {
  it('normaliza sin cambiar el largo', () => {
    const s = 'Sophía, Génesis y Ética'
    expect(normalizar(s)).toBe('sophia, genesis y etica')
    expect(normalizar(s)).toHaveLength(s.length)
  })

  it('encuentra sin importar tildes ni mayúsculas', () => {
    expect(coincidencias('La Sophía y la sophia', 'SOFIA')).toEqual([])
    expect(coincidencias('La Sophía y la sophia', 'sophia')).toEqual([
      [3, 9],
      [15, 21],
    ])
  })

  it('ignora consultas de menos de dos letras', () => {
    expect(coincidencias('gnosis', 'g')).toEqual([])
  })

  it('cuenta por sección', () => {
    const n = hallazgosPorSeccion('Yaldabaoth', null)
    expect(n['nag-hammadi']).toBe(3)
    expect(n.introduccion).toBe(0)
  })

  it('con un libro elegido cuenta solo sus citas', () => {
    const n = hallazgosPorSeccion('', 'Romanos')
    expect(n.teologico).toBe(4)
    expect(Object.values(n).reduce((a, b) => a + b, 0)).toBe(4)
  })
})

describe('librosCitados', () => {
  it('va en el orden de la Biblia', () => {
    const libros = librosCitados().map((l) => l.libro)
    expect(libros[0]).toBe('Génesis')
    expect(libros.at(-1)).toBe('Apocalipsis')
    expect(libros.indexOf('Juan')).toBeLessThan(libros.indexOf('1 Juan'))
  })

  it('suma todas las citas', () => {
    const juan = librosCitados().find((l) => l.libro === 'Juan')
    expect(juan?.veces).toBe(9)
  })
})
