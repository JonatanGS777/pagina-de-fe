// Lógica de sesión sin Firebase, para poder probarla sola.
// Usa las mismas claves de localStorage que js/auth.js, así el sitio viejo
// y el nuevo leen los mismos datos mientras conviven.

const DIA_MS = 1000 * 60 * 60 * 24

/** Días completos entre dos fechas, contados de medianoche a medianoche. */
export function diasEntre(desde: Date, hasta: Date): number {
  const a = new Date(desde)
  a.setHours(0, 0, 0, 0)
  const b = new Date(hasta)
  b.setHours(0, 0, 0, 0)
  return Math.round((b.getTime() - a.getTime()) / DIA_MS)
}

/** Inicial del primer nombre, para el avatar cuando no hay foto. */
export function inicial(nombre: string | null | undefined): string {
  const primero = nombre?.trim().split(/\s+/)[0] || 'Usuario'
  return primero.charAt(0).toUpperCase()
}

export interface EstadisticasUsuario {
  visitas: string
  dias: string
}

/** Visitas y días como miembro, leídos de localStorage (igual que antes). */
export function leerEstadisticas(almacen: Storage, ahora = new Date()): EstadisticasUsuario {
  const visitas = almacen.getItem('visitCount') || '1'
  const ingreso = almacen.getItem('joinDate')
  const fecha = ingreso ? new Date(ingreso) : ahora
  const dias = Number.isNaN(fecha.getTime()) ? 0 : Math.max(0, diasEntre(fecha, ahora))
  return { visitas, dias: dias === 0 ? 'Nuevo' : String(dias) }
}

// Datos que sobreviven al cerrar sesión, como hacía js/auth.js.
const CLAVES_QUE_SE_GUARDAN = ['joinDate', 'uid', 'email'] as const

/** Limpia localStorage al cerrar sesión, pero conserva la fecha de ingreso. */
export function limpiarAlSalir(almacen: Storage) {
  const guardadas = CLAVES_QUE_SE_GUARDAN.map((clave) => [clave, almacen.getItem(clave)] as const)
  almacen.clear()
  for (const [clave, valor] of guardadas) {
    if (valor !== null) almacen.setItem(clave, valor)
  }
}
