import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { CAMBIOS, corregir, numero, VERSICULOS } from './datos'
import { LISTA_USCIRF } from './mapa'

const VIEJA = fs.readFileSync(
  path.resolve(__dirname, '../../../../../page/Tiempo del Fin/analisisescatologico/persecusion.html'),
  'utf-8',
)
const SCRIPT = VIEJA.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)![1]
const TEXTO_VIEJO = VIEJA.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&')
  .replace(/\s/g, '')

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return ['tipo', 'id', 'nombre'].includes(clave) ? [] : [v]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}

describe('Mapa de mártires', () => {
  it('copia cada texto de la página vieja sin cambios', () => {
    const { GRAFICAS, ...texto } = C
    for (const t of cadenas(texto)) expect(TEXTO_VIEJO, t).toContain(t.replace(/\s/g, ''))
    expect(C.SECCIONES).toHaveLength(5)
    expect(C.SECCIONES.map((s) => s.tarjetas.length)).toEqual([0, 4, 4, 0, 4])
    expect(Object.keys(GRAFICAS)).toHaveLength(5)
    expect(JSON.stringify(C)).not.toContain('Análisis escatológico')
  })

  it('las gráficas llevan los mismos datos que el script de Chart.js', () => {
    for (const [id, g] of Object.entries(C.GRAFICAS)) {
      expect(SCRIPT, id).toContain(`getElementById('${id}')`)
      for (const s of g.series) expect(SCRIPT.replace(/\s/g, ''), id).toContain(`data:[${s.valores.join(',')}]`)
      for (const e of g.etiquetas) expect(SCRIPT, id).toContain(`'${e}'`)
    }
    const uscirf = C.GRAFICAS.cpcChart.etiquetas
    expect(Object.keys(LISTA_USCIRF).sort()).toEqual([...uscirf].sort())
    expect(numero(4476)).toBe('4.476')
    expect(numero(0.3)).toBe('0,3')
  })

  it('Juan y Hebreos en RVR1960, sin rayas', () => {
    const todo = JSON.stringify(C)
    for (const c of CAMBIOS) expect(todo.split(c.antes.replace(/"/g, '\\"')).length - 1, c.antes).toBe(1)
    const mostrado = cadenas(C).map(corregir).join('\n')
    expect(mostrado).not.toMatch(/[—–]/)
    expect(mostrado).toContain('Si el mundo os aborrece')
    expect(mostrado).toContain('"Acordaos de los presos')
    expect(VERSICULOS['Hebreos 13:3'].versos[0].texto).toMatch(/^Acordaos de los presos, como si estuvierais presos/)
  })
})

describe('Cifras de la Lista Mundial (cifras.json)', () => {
  it('trae todos los datos que la página usa', async () => {
    const { CIFRAS } = await import('./datos')
    expect(CIFRAS.lista).toBeGreaterThanOrEqual(2026)
    for (const k of [
      'perseguidosMillones',
      'asesinados',
      'detenidos',
      'iglesiasAtacadas',
      'desplazados',
      'asesinadosNigeria',
    ] as const)
      expect(CIFRAS[k], k).toBeGreaterThan(0)
    expect(Object.keys(CIFRAS.puntajes).sort()).toEqual([...C.GRAFICAS.cpcChart.etiquetas].sort())
    for (const p of Object.values(CIFRAS.puntajes)) expect(p.puntaje).toBeLessThanOrEqual(100)
  })

  it('se aplica a la portada, las dos gráficas y los dos textos', async () => {
    const { CIFRAS, graficaAlDia, portadaAlDia, textoAlDia } = await import('./datos')
    const portada = portadaAlDia(C.PORTADA.cifras)
    expect(portada.map((c) => c.numero)).toEqual([
      `${CIFRAS.perseguidosMillones} millones`,
      numero(CIFRAS.asesinados),
      numero(CIFRAS.iglesiasAtacadas),
      numero(CIFRAS.desplazados),
    ])
    expect(portada[1].nota).toBe(`(Lista Mundial ${CIFRAS.lista})`)
    expect(portada[3].nota).toBe(`(${Math.round(CIFRAS.desplazados / 1000)} mil personas)`)
    expect(graficaAlDia('persecutionStats', C.GRAFICAS.persecutionStats).series[0].valores).toEqual([
      CIFRAS.asesinados,
      CIFRAS.iglesiasAtacadas,
      CIFRAS.detenidos,
      Math.round(CIFRAS.desplazados / 1000),
    ])
    const cpc = graficaAlDia('cpcChart', C.GRAFICAS.cpcChart)
    expect(cpc.series[0].valores).toEqual([...cpc.series[0].valores].sort((a, b) => b - a))
    expect(graficaAlDia('causesChart', C.GRAFICAS.causesChart)).toBe(C.GRAFICAS.causesChart)
    const africa = C.SECCIONES[1].tarjetas[2].texto
    expect(textoAlDia(africa)).toContain(
      `con ${numero(CIFRAS.asesinadosNigeria)} cristianos asesinados según la Lista Mundial ${CIFRAS.lista} por grupos`,
    )
    expect(textoAlDia('Estadísticas críticas 2024')).toBe(`Estadísticas críticas ${CIFRAS.lista}`)
  })
})
