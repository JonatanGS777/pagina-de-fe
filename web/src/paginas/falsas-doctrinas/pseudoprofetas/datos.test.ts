import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ALERTA, BIBLIA, DISCERNIR, HISTORICOS, LEER_MAS, OTROS, PORTADA, VERSICULO } from './contenido'
import { cuantos, filtrar, fotoDe, MAESTROS, RETRATOS, retratoPorId, sigloDeNacimiento } from './datos'

const RAIZ = path.resolve(__dirname, '../../../../..')
const VIEJA = fs
  .readFileSync(path.join(RAIZ, 'page/Falsas Doctrinas/pseudoprofetas.html'), 'utf8')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

describe('contenido', () => {
  it('copia cada texto de la página vieja sin cambiar nada', () => {
    const textos = [
      ...Object.values(PORTADA),
      BIBLIA.titulo,
      BIBLIA.intro,
      ...BIBLIA.pasos.flatMap((p) => [p.etapa, p.titulo, p.texto]),
      HISTORICOS.titulo,
      HISTORICOS.intro,
      ...HISTORICOS.retratos.flatMap((r) => [r.epoca, r.nombre, r.fecha, r.lugar, r.texto]),
      OTROS.titulo,
      OTROS.intro,
      ...OTROS.maestros.flatMap((m) => [m.nombre, m.periodo, m.movimiento, ...m.puntos, m.consecuencia]),
      ...Object.values(ALERTA),
      ...Object.values(VERSICULO),
      DISCERNIR.titulo,
      DISCERNIR.intro,
      ...DISCERNIR.senales.flatMap((s) => [s.titulo, s.texto]),
      LEER_MAS,
    ]
    for (const t of textos) expect(VIEJA, t.slice(0, 40)).toContain(t)
  })

  it('tiene 5 pasajes, 6 retratos, 6 maestros y 6 señales', () => {
    expect(BIBLIA.pasos).toHaveLength(5)
    expect(RETRATOS).toHaveLength(6)
    expect(MAESTROS).toHaveLength(6)
    expect(DISCERNIR.senales).toHaveLength(6)
  })

  it('cada retrato tiene su foto en WebP en el repositorio', () => {
    for (const r of RETRATOS) expect(fs.existsSync(path.join(RAIZ, fotoDe(r))), r.id).toBe(true)
    expect(fs.existsSync(path.join(RAIZ, 'page/Falsas Doctrinas/images/falsosprofetas.webp'))).toBe(true)
  })

  it('los enlaces son https', () => {
    for (const u of [...RETRATOS.map((r) => r.url), ...MAESTROS.map((m) => m.url)]) expect(u).toMatch(/^https:\/\//)
  })
})

describe('datos', () => {
  it('saca el siglo de nacimiento del periodo', () => {
    expect(sigloDeNacimiento('1852-1916')).toBe('XIX')
    expect(sigloDeNacimiento('1931-1978')).toBe('XX')
    expect(() => sigloDeNacimiento('Siglo I')).toThrow()
  })

  it('filtra por siglo sin perder a nadie', () => {
    expect(filtrar('XIX').map((m) => m.nombre)).toEqual(['Charles Taze Russell', 'Ellen G. White'])
    expect(cuantos('XIX') + cuantos('XX')).toBe(cuantos('todos'))
  })

  it('ids únicos y retrato por defecto', () => {
    expect(new Set(MAESTROS.map((m) => m.id)).size).toBe(6)
    expect(new Set(RETRATOS.map((r) => r.id)).size).toBe(6)
    expect(retratoPorId('nada')).toBe(RETRATOS[0])
    expect(retratoPorId('david-koresh').nombre).toBe('David Koresh')
  })
})
