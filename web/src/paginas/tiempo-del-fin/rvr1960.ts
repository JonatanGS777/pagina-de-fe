/** Nota de derechos que acompaña a los versículos de Reina-Valera 1960 en las páginas de Tiempo del Fin. */
export const DERECHOS_RVR1960 =
  'Reina-Valera 1960 ® © Sociedades Bíblicas en América Latina, 1960. Renovado © Sociedades Bíblicas Unidas, 1988. Utilizado con permiso.'

export type Pasaje = { cita: string; versos: { n: number; texto: string }[] }

export type Trozo = { tipo: 'texto'; valor: string } | { tipo: 'cita'; valor: string }

/** Parte un texto en trozos de texto y citas, buscando las claves dadas tal como están escritas. */
export function partirEnCitas(texto: string, claves: string[]): Trozo[] {
  if (claves.length === 0) return [{ tipo: 'texto', valor: texto }]
  const escapadas = [...claves].sort((a, b) => b.length - a.length).map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const patron = new RegExp(`(?<![\\d:])(${escapadas.join('|')})(?![\\d:])`, 'g')
  const trozos: Trozo[] = []
  let ultimo = 0
  for (const m of texto.matchAll(patron)) {
    if (m.index > ultimo) trozos.push({ tipo: 'texto', valor: texto.slice(ultimo, m.index) })
    trozos.push({ tipo: 'cita', valor: m[0] })
    ultimo = m.index + m[0].length
  }
  if (ultimo < texto.length) trozos.push({ tipo: 'texto', valor: texto.slice(ultimo) })
  return trozos
}
