const CLAVE = 'galeria-biblica-favoritas'

/** Escenas marcadas como favoritas en este navegador. */
export function leerFavoritas(): Set<number> {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '[]')
    return new Set(Array.isArray(v) ? v.filter((x): x is number => typeof x === 'number') : [])
  } catch {
    return new Set()
  }
}

export function guardarFavoritas(ids: Set<number>) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...ids]))
  } catch {
    // Sin almacenamiento: las favoritas valen solo por esta visita.
  }
}
