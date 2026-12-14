import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

// Raíz del sitio (la carpeta que contiene web/) y las páginas ya convertidas.
const SITIO = path.resolve(import.meta.dirname, '../../..')
const PAGINAS = path.join(SITIO, 'web/src/paginas')

const existe = (ruta: string) =>
  fs.existsSync(path.join(SITIO, ruta)) || fs.existsSync(path.join(SITIO, 'web', ruta))

/** Rutas internas (href/src que empiezan con /) de los Contenido.tsx convertidos. */
function rutasInternas(): { archivo: string; ruta: string }[] {
  const salida: { archivo: string; ruta: string }[] = []
  for (const archivo of fs.readdirSync(PAGINAS, { recursive: true }) as string[]) {
    if (!archivo.endsWith('Contenido.tsx')) continue
    const texto = fs.readFileSync(path.join(PAGINAS, archivo), 'utf8')
    for (const [, ruta] of texto.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)) {
      if (ruta !== '/') salida.push({ archivo, ruta })
    }
  }
  return salida
}

describe('enlaces internos de las páginas convertidas', () => {
  const rutas = rutasInternas()

  it('hay enlaces que revisar', () => {
    expect(rutas.length).toBeGreaterThan(50)
  })

  it('todos llevan a un archivo que existe', () => {
    const rotos = rutas.filter((r) => !existe(r.ruta)).map((r) => `${r.archivo}: ${r.ruta}`)
    expect(rotos).toEqual([])
  })
})
