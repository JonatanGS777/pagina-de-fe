import fs from 'node:fs'
import path from 'node:path'

// Carpetas de web/ que no contienen páginas.
const IGNORADAS = new Set(['node_modules', 'dist', 'src', 'public'])

/**
 * Busca todas las páginas .html dentro de web/ y devuelve un mapa
 * { nombre: ruta absoluta } para rollupOptions.input.
 * La ruta relativa de cada archivo es la misma que tendrá en producción,
 * así una página pasada a React reemplaza a su versión vieja sin cambiar
 * la dirección (por ejemplo, page/Época de Jesús/apologia-cristiana.html).
 */
export function buscarEntradas(raiz: string): Record<string, string> {
  const entradas: Record<string, string> = {}

  const recorrer = (carpeta: string) => {
    for (const item of fs.readdirSync(carpeta, { withFileTypes: true })) {
      if (item.name.startsWith('.')) continue
      const ruta = path.join(carpeta, item.name)
      if (item.isDirectory()) {
        if (carpeta === raiz && IGNORADAS.has(item.name)) continue
        recorrer(ruta)
      } else if (item.isFile() && item.name.endsWith('.html')) {
        const relativa = path.relative(raiz, ruta).split(path.sep).join('/')
        entradas[relativa.replace(/\.html$/, '')] = ruta
      }
    }
  }

  recorrer(raiz)
  return entradas
}
