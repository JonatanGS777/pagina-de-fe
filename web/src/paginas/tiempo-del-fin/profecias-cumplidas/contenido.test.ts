import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { CATEGORIAS, PORTADA, PROFECIAS } from './contenido'
import {
  ancla,
  anioDeLaFuente,
  CAMBIOS,
  CITAS_FUENTE,
  corregido,
  libroDeLaFuente,
  ORDEN_LIBROS,
  relacionadas,
  VER_TAMBIEN,
} from './datos'
import { PASAJES } from './pasajes'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/profecias-cumplidas.html'),
  'utf-8',
)
/** La página vieja guardaba las profecías como texto JavaScript entre comillas dobles. */
const comoEnLaVieja = (t: string) => JSON.stringify(t)

describe('Profecías cumplidas', () => {
  it('copia sin cambios las 50 profecías y la portada', () => {
    expect(PROFECIAS).toHaveLength(50)
    expect(PROFECIAS.map((p) => p.id)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1))
    for (const p of PROFECIAS) {
      expect(VIEJA).toContain(`id: ${p.id},`)
      for (const t of [p.titulo, p.fuente, p.profecia, p.cumplimiento, p.ciclo])
        expect(VIEJA, t).toContain(comoEnLaVieja(t))
      expect(VIEJA).toContain(`category: "${p.categoria}"`)
    }
    for (const t of Object.values(PORTADA)) expect(VIEJA.replace(/\s+/g, ' ')).toContain(t)
    expect(CATEGORIAS.map((c) => c.id).sort()).toEqual([...new Set(PROFECIAS.map((p) => p.categoria))].sort())
  })

  it('aplica solo los dos arreglos aprobados', () => {
    expect(CAMBIOS).toHaveLength(2)
    for (const c of CAMBIOS) {
      const p = PROFECIAS.find((x) => x.id === c.id)!
      expect(p[c.campo].split(c.antes).length - 1).toBe(1)
      expect(corregido(c.id, c.campo, p[c.campo])).toContain(c.ahora)
    }
    expect(corregido(36, 'fuente', PROFECIAS[35].fuente)).toBe('Génesis 18-19 (época de Abraham)')
    expect(corregido(1, 'fuente', PROFECIAS[0].fuente)).toBe(PROFECIAS[0].fuente)
    expect(JSON.stringify(PROFECIAS)).not.toContain('—')
  })

  it('cada fuente se parte en citas que repiten su texto y tienen pasaje', () => {
    for (const p of PROFECIAS) {
      const citas = CITAS_FUENTE[p.id]
      expect(citas.length).toBeGreaterThan(0)
      expect(`${citas.map((c) => c.texto).join(', ')} (`).toBe(p.fuente.slice(0, p.fuente.lastIndexOf('(') + 1))
      for (const c of citas) {
        expect(PASAJES[c.ref], c.ref).toBeDefined()
        for (const ps of PASAJES[c.ref]) {
          expect(ps.versos.length).toBeGreaterThan(0)
          for (const v of ps.versos) expect(v.texto).not.toMatch(/\(\w\)|\[\w\]|<|\s{2}/)
        }
      }
    }
    // Un pasaje de varios capítulos queda en un trozo por capítulo.
    expect(PASAJES['Éxodo 7-12'].map((p) => p.cita)).toEqual([
      'Éxodo 7',
      'Éxodo 8',
      'Éxodo 9',
      'Éxodo 10',
      'Éxodo 11',
      'Éxodo 12',
    ])
    expect(PASAJES['Isaías 44:28-45:13'].map((p) => p.cita)).toEqual(['Isaías 44:28', 'Isaías 45:1-13'])
    expect(PASAJES['Daniel 8:21-22'][0].versos.map((v) => v.n)).toEqual([21, 22])
  })

  it('ordena por época y por libro sin dejar ninguna fuera', () => {
    for (const p of PROFECIAS) {
      const fuente = corregido(p.id, 'fuente', p.fuente)
      expect(Number.isFinite(anioDeLaFuente(fuente)), fuente).toBe(true)
      expect(ORDEN_LIBROS, p.fuente).toContain(libroDeLaFuente(p.fuente))
    }
    expect(anioDeLaFuente('Isaías 44:28 (siglo VIII a. C.)')).toBe(-750)
    expect(anioDeLaFuente('Mateo 24:14, Marcos 13:10 (33 d. C.)')).toBe(33)
    expect(anioDeLaFuente('Salmo 34:20, Éxodo 12:46 (siglos XV-X a. C.)')).toBe(-1450)
    expect(anioDeLaFuente('Daniel 12:4, Apocalipsis 13:7 (siglos VI a. C. y I d. C.)')).toBe(-550)
    expect(anioDeLaFuente('Génesis 6:13-17 (época antediluviana)')).toBeLessThan(
      anioDeLaFuente('Génesis 18-19 (época de Abraham)'),
    )
  })

  it('cada profecía tiene un enlace propio distinto y los «Ver también» van y vuelven', () => {
    const anclas = PROFECIAS.map((p) => ancla(p.titulo))
    expect(new Set(anclas).size).toBe(50)
    expect(ancla('La caída de Babilonia')).toBe('la-caida-de-babilonia')
    for (const grupo of VER_TAMBIEN)
      for (const id of grupo) {
        expect(PROFECIAS.some((p) => p.id === id)).toBe(true)
        for (const otra of relacionadas(id)) expect(relacionadas(otra)).toContain(id)
      }
    expect(relacionadas(1)).toEqual([])
  })
})
