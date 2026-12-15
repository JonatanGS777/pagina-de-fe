import { describe, expect, it } from 'vitest'
import { GOBIERNOS, MOMENTOS, REGIONES, gobernantesDe } from './datos'

describe('atlas de contexto histórico', () => {
  it('cada momento dice quién gobierna las seis regiones', () => {
    for (const m of MOMENTOS) {
      for (const r of REGIONES) expect(GOBIERNOS[m.gobierno[r.id]], `${m.etiqueta} ${r.nombre}`).toBeDefined()
    }
  })

  it('los momentos van en orden de tiempo', () => {
    const anios = MOMENTOS.map((m) => m.anio)
    expect(anios).toEqual([...anios].sort((a, b) => a - b))
  })

  it('agrupa las regiones por gobernante sin perder ninguna', () => {
    const dividido = MOMENTOS.find((m) => m.anio === -4)!
    const grupos = gobernantesDe(dividido)
    expect(grupos.flatMap((g) => g.regiones)).toHaveLength(REGIONES.length)
    expect(grupos.find((g) => g.id === 'antipas')?.regiones).toEqual(['Galilea', 'Perea'])
  })
})
