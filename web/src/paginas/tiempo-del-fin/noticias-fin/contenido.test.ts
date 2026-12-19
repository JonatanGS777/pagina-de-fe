import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { ancla, diaDe, EN_INGLES, GRUPOS_MEDIOS, medioAlDia, palabraRvr1960, TEMAS, VERSICULOS } from './datos'
import { partirEnCitas } from '../rvr1960'

const RAIZ = path.resolve(__dirname, '../../../../../page/Tiempo del Fin')
const VIEJA = fs.readFileSync(path.join(RAIZ, 'noticias-fin.html'), 'utf-8')
const TEXTO_VIEJO = VIEJA.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return ['url', 'imagen', 'enlace', 'alt'].includes(clave) ? [] : [v]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}

describe('Noticias del fin', () => {
  it('copia sin cambios cada texto de la página vieja', () => {
    for (const t of cadenas(C)) expect(TEXTO_VIEJO, t).toContain(t)
    expect(C.MEDIOS.lista).toHaveLength(9)
    expect(C.ANALISIS.lista).toHaveLength(6)
    for (const a of C.ANALISIS.lista) expect(VIEJA).toContain(`alt="${a.alt}"`)
    for (const a of C.ANALISIS.lista) {
      expect(fs.existsSync(path.join(RAIZ, 'images', a.imagen)), a.imagen).toBe(true)
      expect(fs.existsSync(path.join(RAIZ, a.enlace)), a.enlace).toBe(true)
    }
  })

  it('cada medio está en un grupo y los dos en inglés enlazan directo', () => {
    expect(GRUPOS_MEDIOS.flatMap((g) => g.medios).sort()).toEqual(C.MEDIOS.lista.map((m) => m.nombre).sort())
    const todos = C.MEDIOS.lista.map(medioAlDia)
    expect(todos.filter((m) => m.url.includes('translate.goog'))).toEqual([])
    for (const n of Object.keys(EN_INGLES)) {
      const m = todos.find((x) => x.nombre === n)!
      expect(m.descripcion).toMatch(/\(en inglés\)\.$/)
      expect(m.url).toBe(EN_INGLES[n])
    }
    expect(todos.map((m) => m.descripcion).join(' ')).not.toContain('versión traducida')
  })

  it('las fechas, los temas y las anclas se leen bien', () => {
    expect(diaDe('25 de abril de 2025')).toBe(Date.UTC(2025, 3, 25) / 86_400_000)
    const dias = C.ANALISIS.lista.map((a) => diaDe(a.fecha))
    expect(Math.max(...dias) - Math.min(...dias)).toBe(20)
    for (const a of C.ANALISIS.lista) expect(TEMAS).toContain(a.tema)
    expect(new Set(C.ANALISIS.lista.map((a) => ancla(a.enlace))).size).toBe(6)
  })

  it('cada versículo se usa y «18» solo aparece en el resumen de la economía', () => {
    const claves = Object.keys(VERSICULOS)
    const usadas = C.ANALISIS.lista.flatMap((a) =>
      partirEnCitas(a.resumen, claves).flatMap((t) => (t.tipo === 'cita' ? [[a.enlace, t.valor]] : [])),
    )
    expect(new Set(usadas.map((u) => u[1]))).toEqual(new Set(claves))
    expect(usadas.filter((u) => u[1] === '18')).toEqual([['analisisescatologico/economiaglobal.html', '18']])
    expect(VERSICULOS['18'].cita).toBe('Apocalipsis 18')
    expect(VERSICULOS['Mateo 24'].versos).toHaveLength(51)
    expect(VERSICULOS['Joel 2:28-32'].versos.map((v) => v.n)).toEqual([28, 29, 30, 31, 32])
  })

  it('Daniel 12:8-10 queda igual a Reina-Valera 1960', () => {
    const rvr =
      'Y yo oí, mas no entendí. Y dije: Señor mío, ¿cuál será el fin de estas cosas? Él respondió: Anda, Daniel, pues estas palabras están cerradas y selladas hasta el tiempo del fin. Muchos serán limpios, y emblanquecidos y purificados; los impíos procederán impíamente, y ninguno de los impíos entenderá, pero los entendidos comprenderán.'
    expect(C.PALABRA.cita).toBe('Daniel 12:8-10')
    expect(palabraRvr1960(C.PALABRA.texto)).toBe(`"${rvr}"`)
  })
})

describe('Análisis ocultos por ahora', () => {
  it('el Tercer templo sigue en el texto copiado pero no se muestra', async () => {
    const { OCULTOS } = await import('./datos')
    for (const o of OCULTOS) expect(C.ANALISIS.lista.map((a) => a.enlace)).toContain(o)
    expect(C.ANALISIS.lista.filter((a) => !OCULTOS.includes(a.enlace))).toHaveLength(5)
  })
})
