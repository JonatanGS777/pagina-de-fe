import { PERIODOS, PORTADA } from './contenido'

/**
 * Avance del plan cronológico. La página vieja no guardaba nada, así que las claves son nuevas.
 * Cada lectura se guarda por su referencia («Génesis 1–3») y no por su número, para que un ajuste
 * futuro del plan no mueva lo que el lector ya marcó.
 */
export const CLAVE_AVANCE = 'planCronologicoLeidas'
export const CLAVE_INICIO = 'planCronologicoInicio'
export const TOTAL = 365

type Periodo = (typeof PERIODOS)[number]
type Grupo = Periodo['grupos'][number]
export type Lectura = Grupo['lecturas'][number] & { periodo: number; n: number }

/** Las lecturas en orden, cada una con el índice de su período (0 a 9) y su número (1 a 112). */
export const LECTURAS: Lectura[] = PERIODOS.flatMap((p, periodo) =>
  p.grupos.flatMap((g) => g.lecturas.map((l) => ({ ...l, periodo }))),
).map((l, i) => ({ ...l, n: i + 1 }))

/** Días de cada período, de su primera a su última lectura. */
export const TRAMOS = PERIODOS.map((_, i) => {
  const ls = LECTURAS.filter((l) => l.periodo === i)
  return { inicio: ls[0].inicio, fin: ls[ls.length - 1].fin }
})

export interface Almacen {
  getItem(clave: string): string | null
  setItem(clave: string, valor: string): void
  removeItem(clave: string): void
}

const REFS = new Set<string>(LECTURAS.map((l) => l.ref))

export function leerAvance(almacen: Almacen): Set<string> {
  try {
    const x = JSON.parse(almacen.getItem(CLAVE_AVANCE) ?? '[]')
    return new Set(Array.isArray(x) ? x.filter((r): r is string => typeof r === 'string' && REFS.has(r)) : [])
  } catch {
    return new Set()
  }
}

export function guardarAvance(almacen: Almacen, leidas: Set<string>) {
  almacen.setItem(CLAVE_AVANCE, JSON.stringify(LECTURAS.filter((l) => leidas.has(l.ref)).map((l) => l.ref)))
}

/** Días leídos (cada lectura vale los días que ocupa), en total y por período. */
export function diasLeidos(leidas: Set<string>): { total: number; porPeriodo: number[] } {
  const porPeriodo = PERIODOS.map(() => 0)
  for (const l of LECTURAS) if (leidas.has(l.ref)) porPeriodo[l.periodo] += l.fin - l.inicio + 1
  return { total: porPeriodo.reduce((a, b) => a + b, 0), porPeriodo }
}

/** Fecha local en formato AAAA-MM-DD. */
export function fechaLocal(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function leerInicio(almacen: Almacen): string | null {
  const x = almacen.getItem(CLAVE_INICIO)
  return x && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : null
}

function aDia(fecha: string): number {
  const [a, m, d] = fecha.split('-').map(Number)
  return Date.UTC(a, m - 1, d) / 86_400_000
}

/** Qué día del plan toca hoy: 1 el día de inicio; menos de 1 si aún no empieza; más de 365 si ya pasó el año. */
export function diaDeHoy(inicio: string, hoy: Date): number {
  return aDia(fechaLocal(hoy)) - aDia(inicio) + 1
}

/** La lectura que corresponde a un día del plan. */
export function lecturaDelDia(dia: number): Lectura | null {
  return LECTURAS.find((l) => dia >= l.inicio && dia <= l.fin) ?? null
}

/** Lecturas que ya debían estar terminadas (acaban antes de hoy) y no están marcadas. */
export function pendientes(leidas: Set<string>, hoy: number): Lectura[] {
  return LECTURAS.filter((l) => l.fin < hoy && !leidas.has(l.ref))
}

export function siguienteSinLeer(leidas: Set<string>): Lectura | null {
  return LECTURAS.find((l) => !leidas.has(l.ref)) ?? null
}

// ── Calendario (iCalendar, RFC 5545) ──

function escapar(t: string): string {
  return t.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

/** Corta las líneas a 75 bytes como pide el formato, sin partir letras con tilde. */
function plegar(linea: string): string {
  const cod = new TextEncoder()
  const partes: string[] = []
  let actual = ''
  for (const c of linea) {
    const limite = partes.length ? 74 : 75
    if (cod.encode(actual + c).length > limite) {
      partes.push(actual)
      actual = c
    } else actual += c
  }
  partes.push(actual)
  return partes.join('\r\n ')
}

function sumarDias(fecha: string, n: number): string {
  const [a, m, d] = fecha.split('-').map(Number)
  const x = new Date(Date.UTC(a, m - 1, d + n))
  return `${x.getUTCFullYear()}${String(x.getUTCMonth() + 1).padStart(2, '0')}${String(x.getUTCDate()).padStart(2, '0')}`
}

export const diasTexto = (l: { inicio: number; fin: number }) =>
  l.inicio === l.fin ? `Día ${l.inicio}` : `Días ${l.inicio}–${l.fin}`

/** Un evento de día completo por lectura; las que ocupan varios días abarcan esos días. */
export function calendario(inicio: string, ahora: Date, url: string): string {
  const sello = ahora.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ministerio La Gloria es del Señor//Plan cronológico//ES',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${escapar(PORTADA.titulo)}`,
  ]
  for (const l of LECTURAS) {
    lineas.push(
      'BEGIN:VEVENT',
      `UID:plan-cronologico-${inicio.replace(/-/g, '')}-${l.n}@lagloriaesdelsenor.com`,
      `DTSTAMP:${sello}`,
      `DTSTART;VALUE=DATE:${sumarDias(inicio, l.inicio - 1)}`,
      `DTEND;VALUE=DATE:${sumarDias(inicio, l.fin)}`,
      `SUMMARY:${escapar(l.ref)}`,
      `DESCRIPTION:${escapar(`${diasTexto(l)} · ${PERIODOS[l.periodo].titulo}\n${l.nota}\n${url}`)}`,
      `URL:${url}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    )
  }
  lineas.push('END:VCALENDAR')
  return lineas.map(plegar).join('\r\n') + '\r\n'
}
