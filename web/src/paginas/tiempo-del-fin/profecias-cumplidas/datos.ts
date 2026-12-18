/*
 * Lo que la página nueva añade a la vieja. No hay texto doctrinal propio: las fuentes se parten en citas para abrir
 * su pasaje (pasajes.ts), los dos arreglos de texto y los «Ver también» los aprobó el usuario el 18 de diciembre de
 * 2026, y el orden por época sale de la fecha que la propia página pone entre paréntesis en cada fuente.
 */
export { DERECHOS_RVR1960 } from '../rvr1960'

/** Cada fuente partida en citas: «texto» es lo que se ve y «ref» la cita completa que se busca en pasajes.ts. */
export const CITAS_FUENTE: Record<number, { texto: string; ref: string }[]> = {
  1: [
    { texto: 'Isaías 13:17-22', ref: 'Isaías 13:17-22' },
    { texto: 'Jeremías 51:11-12', ref: 'Jeremías 51:11-12' },
  ],
  2: [{ texto: 'Ezequiel 26:3-14', ref: 'Ezequiel 26:3-14' }],
  3: [
    { texto: 'Daniel 8:5-8', ref: 'Daniel 8:5-8' },
    { texto: '21-22', ref: 'Daniel 8:21-22' },
  ],
  4: [{ texto: 'Isaías 44:28', ref: 'Isaías 44:28' }],
  5: [{ texto: 'Nahúm 1-3', ref: 'Nahúm 1-3' }],
  6: [
    { texto: 'Jeremías 49:17-18', ref: 'Jeremías 49:17-18' },
    { texto: 'Ezequiel 35:1-15', ref: 'Ezequiel 35:1-15' },
  ],
  7: [
    { texto: 'Oseas 13:16', ref: 'Oseas 13:16' },
    { texto: 'Miqueas 1:6-7', ref: 'Miqueas 1:6-7' },
  ],
  8: [
    { texto: 'Daniel 2:40-43', ref: 'Daniel 2:40-43' },
    { texto: '7:7', ref: 'Daniel 7:7' },
  ],
  9: [
    { texto: 'Mateo 24:1-2', ref: 'Mateo 24:1-2' },
    { texto: 'Lucas 21:6', ref: 'Lucas 21:6' },
  ],
  10: [
    { texto: 'Deuteronomio 28:64-66', ref: 'Deuteronomio 28:64-66' },
    { texto: 'Lucas 21:24', ref: 'Lucas 21:24' },
  ],
  11: [
    { texto: 'Miqueas 5:2', ref: 'Miqueas 5:2' },
    { texto: 'Isaías 7:14', ref: 'Isaías 7:14' },
    { texto: '53:1-12', ref: 'Isaías 53:1-12' },
  ],
  12: [{ texto: 'Jeremías 31:35-37', ref: 'Jeremías 31:35-37' }],
  13: [
    { texto: 'Ezequiel 37:21-22', ref: 'Ezequiel 37:21-22' },
    { texto: 'Isaías 11:11-12', ref: 'Isaías 11:11-12' },
  ],
  14: [
    { texto: 'Sofonías 3:9', ref: 'Sofonías 3:9' },
    { texto: 'Jeremías 31:23', ref: 'Jeremías 31:23' },
  ],
  15: [
    { texto: 'Mateo 24:14', ref: 'Mateo 24:14' },
    { texto: 'Marcos 13:10', ref: 'Marcos 13:10' },
  ],
  16: [{ texto: 'Daniel 12:4', ref: 'Daniel 12:4' }],
  17: [
    { texto: 'Isaías 35:1-2', ref: 'Isaías 35:1-2' },
    { texto: 'Ezequiel 36:34-36', ref: 'Ezequiel 36:34-36' },
  ],
  18: [
    { texto: 'Mateo 24:11', ref: 'Mateo 24:11' },
    { texto: '1 Timoteo 4:1', ref: '1 Timoteo 4:1' },
  ],
  19: [
    { texto: 'Lucas 21:11', ref: 'Lucas 21:11' },
    { texto: 'Mateo 24:7', ref: 'Mateo 24:7' },
  ],
  20: [
    { texto: '2 Tesalonicenses 2:3', ref: '2 Tesalonicenses 2:3' },
    { texto: '2 Timoteo 4:3-4', ref: '2 Timoteo 4:3-4' },
  ],
  21: [{ texto: 'Zacarías 12:6-9', ref: 'Zacarías 12:6-9' }],
  22: [
    { texto: 'Juan 15:20', ref: 'Juan 15:20' },
    { texto: '2 Timoteo 3:12', ref: '2 Timoteo 3:12' },
  ],
  23: [
    { texto: 'Mateo 24:22', ref: 'Mateo 24:22' },
    { texto: 'Apocalipsis 11:18', ref: 'Apocalipsis 11:18' },
  ],
  24: [
    { texto: 'Daniel 12:4', ref: 'Daniel 12:4' },
    { texto: 'Apocalipsis 13:7', ref: 'Apocalipsis 13:7' },
  ],
  25: [
    { texto: 'Apocalipsis 11:18', ref: 'Apocalipsis 11:18' },
    { texto: 'Isaías 24:5-6', ref: 'Isaías 24:5-6' },
  ],
  26: [{ texto: 'Isaías 7:14', ref: 'Isaías 7:14' }],
  27: [{ texto: 'Miqueas 5:2', ref: 'Miqueas 5:2' }],
  28: [{ texto: 'Zacarías 11:12-13', ref: 'Zacarías 11:12-13' }],
  29: [
    { texto: 'Salmo 22:16-18', ref: 'Salmos 22:16-18' },
    { texto: 'Isaías 53:5-12', ref: 'Isaías 53:5-12' },
  ],
  30: [
    { texto: 'Salmo 34:20', ref: 'Salmos 34:20' },
    { texto: 'Éxodo 12:46', ref: 'Éxodo 12:46' },
  ],
  31: [
    { texto: 'Salmo 16:10', ref: 'Salmos 16:10' },
    { texto: 'Isaías 53:10-12', ref: 'Isaías 53:10-12' },
  ],
  32: [
    { texto: 'Salmo 68:18', ref: 'Salmos 68:18' },
    { texto: '110:1', ref: 'Salmos 110:1' },
  ],
  33: [{ texto: 'Joel 2:28-29', ref: 'Joel 2:28-29' }],
  34: [{ texto: 'Daniel 9:24-27', ref: 'Daniel 9:24-27' }],
  35: [
    { texto: 'Ezequiel 29:14-15', ref: 'Ezequiel 29:14-15' },
    { texto: '30:12-13', ref: 'Ezequiel 30:12-13' },
  ],
  36: [{ texto: 'Génesis 18-19', ref: 'Génesis 18-19' }],
  37: [{ texto: 'Génesis 6:13-17', ref: 'Génesis 6:13-17' }],
  38: [{ texto: 'Éxodo 7-12', ref: 'Éxodo 7-12' }],
  39: [
    { texto: 'Jeremías 25:11-12', ref: 'Jeremías 25:11-12' },
    { texto: '29:10', ref: 'Jeremías 29:10' },
  ],
  40: [{ texto: 'Josué 6:1-5', ref: 'Josué 6:1-5' }],
  41: [{ texto: 'Génesis 41:25-32', ref: 'Génesis 41:25-32' }],
  42: [{ texto: 'Isaías 17:1-3', ref: 'Isaías 17:1-3' }],
  43: [{ texto: 'Isaías 44:28-45:13', ref: 'Isaías 44:28-45:13' }],
  44: [
    { texto: '2 Reyes 19:32-35', ref: '2 Reyes 19:32-35' },
    { texto: 'Isaías 37:33-37', ref: 'Isaías 37:33-37' },
  ],
  45: [
    { texto: 'Éxodo 4:21', ref: 'Éxodo 4:21' },
    { texto: '7:3-4', ref: 'Éxodo 7:3-4' },
  ],
  46: [
    { texto: 'Job 1:8-12', ref: 'Job 1:8-12' },
    { texto: '2:3-6', ref: 'Job 2:3-6' },
  ],
  47: [{ texto: '1 Samuel 2:27-36', ref: '1 Samuel 2:27-36' }],
  48: [
    { texto: 'Jueces 7:7', ref: 'Jueces 7:7' },
    { texto: '14-15', ref: 'Jueces 7:14-15' },
  ],
  49: [
    { texto: 'Isaías 42:6', ref: 'Isaías 42:6' },
    { texto: '49:6', ref: 'Isaías 49:6' },
    { texto: '60:3', ref: 'Isaías 60:3' },
  ],
  50: [{ texto: 'Abdías 1:1-21', ref: 'Abdías 1:1-21' }],
}

/** Arreglos aprobados por el usuario; cada «antes» aparece una sola vez en el campo indicado. */
export const CAMBIOS: { id: number; campo: 'fuente' | 'cumplimiento'; antes: string; ahora: string }[] = [
  { id: 36, campo: 'fuente', antes: '(siglo XV a. C.)', ahora: '(época de Abraham)' },
  { id: 45, campo: 'cumplimiento', antes: 'plagas, El faraón', ahora: 'plagas, el faraón' },
]

export function corregido(id: number, campo: 'fuente' | 'cumplimiento', texto: string) {
  return CAMBIOS.filter((c) => c.id === id && c.campo === campo).reduce((t, c) => t.replace(c.antes, c.ahora), texto)
}

/** Profecías que tratan lo mismo y se enlazan con «Ver también» (aprobado por el usuario). */
export const VER_TAMBIEN: number[][] = [
  [11, 26, 27, 29],
  [4, 43],
  [6, 50],
]

export function relacionadas(id: number) {
  return VER_TAMBIEN.find((g) => g.includes(id))?.filter((x) => x !== id) ?? []
}

const ROMANOS: Record<string, number> = { I: 1, V: 5, X: 10 }
function romano(r: string) {
  let n = 0
  for (let i = 0; i < r.length; i++) {
    const v = ROMANOS[r[i]]
    n += v < (ROMANOS[r[i + 1]] ?? 0) ? -v : v
  }
  return n
}

/** Épocas sin siglo, en años aproximados (negativos = antes de Cristo), solo para ordenar. */
const EPOCAS: Record<string, number> = {
  'época antediluviana': -3000,
  'época de Abraham': -2000,
  'época patriarcal': -1900,
}

/**
 * Año aproximado de la profecía según la fecha entre paréntesis de su fuente; si hay dos fechas se toma la primera.
 * «siglo VIII a. C.» da -750; «33 d. C.» da 33. Sirve solo para ordenar.
 */
export function anioDeLaFuente(fuente: string) {
  const fecha = fuente.match(/\(([^()]*)\)$/)?.[1] ?? ''
  if (fecha in EPOCAS) return EPOCAS[fecha]
  const siglo = fecha.match(/^siglos? ([IVX]+)/)
  const ac = /^[^y]*a\. C\./.test(fecha)
  if (siglo) {
    const s = romano(siglo[1])
    return ac ? -(s * 100 - 50) : s * 100 - 50
  }
  const anio = fecha.match(/^(\d+) (a|d)\. C\./)
  if (anio) return anio[2] === 'a' ? -Number(anio[1]) : Number(anio[1])
  return Number.NaN
}

/** Orden de los libros de la Biblia que aparecen en las fuentes, para ordenar por libro. */
export const ORDEN_LIBROS = [
  'Génesis',
  'Éxodo',
  'Deuteronomio',
  'Josué',
  'Jueces',
  '1 Samuel',
  '2 Reyes',
  'Job',
  'Salmo',
  'Isaías',
  'Jeremías',
  'Ezequiel',
  'Daniel',
  'Oseas',
  'Joel',
  'Abdías',
  'Miqueas',
  'Nahúm',
  'Sofonías',
  'Zacarías',
  'Mateo',
  'Marcos',
  'Lucas',
  'Juan',
  '2 Tesalonicenses',
  '1 Timoteo',
  '2 Timoteo',
  'Apocalipsis',
]

export function libroDeLaFuente(fuente: string) {
  return fuente.match(/^((?:\d )?[A-ZÁÉÍÓÚ][a-záéíóúñ]+)/)?.[1] ?? ''
}

/** Dirección propia de cada profecía, hecha con su título: «La caída de Babilonia» da «la-caida-de-babilonia». */
export function ancla(titulo: string) {
  return titulo
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
