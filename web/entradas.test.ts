import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { buscarEntradas } from './entradas'

let carpeta: string

function crear(relativa: string) {
  const ruta = path.join(carpeta, relativa)
  fs.mkdirSync(path.dirname(ruta), { recursive: true })
  fs.writeFileSync(ruta, '<!doctype html>')
}

afterEach(() => fs.rmSync(carpeta, { recursive: true, force: true }))

describe('buscarEntradas', () => {
  it('mantiene la ruta de producción, con espacios y acentos', () => {
    carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'web-'))
    crear('base-react.html')
    crear('page/Época de Jesús/apologia-cristiana.html')

    const entradas = buscarEntradas(carpeta)

    expect(Object.keys(entradas).sort()).toEqual([
      'base-react',
      'page/Época de Jesús/apologia-cristiana',
    ])
    expect(entradas['page/Época de Jesús/apologia-cristiana']).toBe(
      path.join(carpeta, 'page/Época de Jesús/apologia-cristiana.html'),
    )
  })

  it('ignora node_modules, dist, src, public y carpetas ocultas', () => {
    carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'web-'))
    crear('node_modules/x/index.html')
    crear('dist/index.html')
    crear('src/plantilla.html')
    crear('public/otra.html')
    crear('.cache/a.html')
    crear('index.html')

    expect(Object.keys(buscarEntradas(carpeta))).toEqual(['index'])
  })

  it('solo ignora esas carpetas en la raíz de web/', () => {
    carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'web-'))
    crear('page/src/a.html')

    expect(Object.keys(buscarEntradas(carpeta))).toEqual(['page/src/a'])
  })
})
