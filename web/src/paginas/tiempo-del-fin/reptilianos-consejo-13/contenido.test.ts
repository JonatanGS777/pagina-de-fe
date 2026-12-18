import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as C from './contenido'
import { CAMBIOS, corregir, IMAGENES } from './datos'

const RAIZ = path.resolve(__dirname, '../../../../../page/Tiempo del Fin')
const VIEJA = fs.readFileSync(path.join(RAIZ, 'reptilianos-consejo-13.html'), 'utf-8')
const limpiar = (t: string) =>
  t
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<\/(li|p|div|figcaption|h1|h2|a|span|button)>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&mdash;/g, '—')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&middot;/g, '·')
    .replace(/\s+/g, ' ')
const TEXTO_VIEJO = limpiar(VIEJA)
const ARTICULO_VIEJO = limpiar(VIEJA.match(/<article[\s\S]*?<\/article>/)![0])

function cadenas(v: unknown, clave = ''): string[] {
  if (typeof v === 'string') return ['tipo', 'url'].includes(clave) ? [] : [v.replace(/\*/g, '')]
  if (Array.isArray(v)) return v.flatMap((x) => cadenas(x))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => cadenas(x, k))
  return []
}

describe('Reptilianos y consejo de los 13', () => {
  it('copia el artículo sin cambiar una palabra, sin «Regresar a los Illuminati»', () => {
    const { ALT_VIEJOS, ...resto } = C
    for (const t of cadenas(resto)) expect(TEXTO_VIEJO, t).toContain(t)
    const nuevo = C.BLOQUES.flatMap((b) =>
      b.tipo === 'parrafo' || b.tipo === 'nota'
        ? [b.texto!.replace(/\*/g, '')]
        : b.tipo === 'figura'
          ? b.pie
            ? [b.pie]
            : []
          : b.elementos!,
    ).join(' ')
    expect(ARTICULO_VIEJO.replace(' Regresar a los Illuminati', '').trim()).toBe(nuevo)
    expect(Object.keys(ALT_VIEJOS)).toHaveLength(11)
  })

  it('las 13 familias, las 11 imágenes en el sitio y ninguna raya', () => {
    const familias = C.BLOQUES.find((b) => b.tipo === 'familias')!.elementos!
    expect(familias).toHaveLength(13)
    const figuras = C.BLOQUES.filter((b) => b.tipo === 'figura').map((b) => b.numero)
    expect(figuras).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    for (const n of figuras) {
      const img = IMAGENES[n!]
      expect(fs.existsSync(path.join(RAIZ, 'images/reptilianos', img.archivo)), img.archivo).toBe(true)
      expect(img.alt.length).toBeGreaterThan(10)
    }
    const todo = cadenas(C).map(corregir).join('\n')
    for (const c of CAMBIOS) expect(cadenas(C).join('\n').split(c.antes).length - 1, c.antes).toBe(1)
    expect(todo).not.toMatch(/[—–]/)
  })
})
