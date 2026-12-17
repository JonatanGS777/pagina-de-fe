import { PLAN, PORTADA } from './contenido'

/**
 * Avance del plan acelerado. Usa las mismas claves y el mismo formato que la página vieja
 * ({ completedDays: number[] } y una lista de etapas ya celebradas), para que nadie pierda lo marcado.
 * La fecha de inicio es nueva y va en su propia clave.
 */
export const CLAVE_AVANCE = 'bibliaAceleradaProgreso'
export const CLAVE_CELEBRADAS = 'bibliaAceleradaSprintsCelebrados'
export const CLAVE_INICIO = 'bibliaAceleradaInicio'

export const TOTAL = 90
export const POR_ETAPA = 15

export type Dia = (typeof PLAN.etapas)[number]['dias'][number]
export const DIAS: Dia[] = PLAN.etapas.flatMap((e) => e.dias)

export interface Almacen {
  getItem(clave: string): string | null
  setItem(clave: string, valor: string): void
  removeItem(clave: string): void
}

function leerJson(almacen: Almacen, clave: string): unknown {
  try {
    return JSON.parse(almacen.getItem(clave) ?? 'null')
  } catch {
    return null
  }
}

const esDia = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= TOTAL

export function leerAvance(almacen: Almacen): Set<number> {
  const guardado = leerJson(almacen, CLAVE_AVANCE) as { completedDays?: unknown } | null
  const dias = Array.isArray(guardado?.completedDays) ? guardado.completedDays : []
  return new Set(dias.filter(esDia))
}

export function guardarAvance(almacen: Almacen, leidos: Set<number>) {
  almacen.setItem(CLAVE_AVANCE, JSON.stringify({ completedDays: [...leidos].sort((a, b) => a - b) }))
}

export function leerCelebradas(almacen: Almacen): number[] {
  const x = leerJson(almacen, CLAVE_CELEBRADAS)
  return Array.isArray(x) ? x.filter((n) => Number.isInteger(n)) : []
}

export const etapaDe = (dia: number) => Math.ceil(dia / POR_ETAPA)

export function porEtapa(leidos: Set<number>): number[] {
  const cuenta = [0, 0, 0, 0, 0, 0]
  for (const d of leidos) cuenta[etapaDe(d) - 1]++
  return cuenta
}

/** La primera etapa recién completada que aún no se celebró, o null. */
export function etapaPorCelebrar(leidos: Set<number>, celebradas: number[]): number | null {
  const cuenta = porEtapa(leidos)
  const i = cuenta.findIndex((n, i) => n === POR_ETAPA && !celebradas.includes(i + 1))
  return i < 0 ? null : i + 1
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

/** Qué día del plan toca hoy: 1 el día de inicio; menos de 1 si aún no empieza; más de 90 si ya terminó el tiempo. */
export function diaDeHoy(inicio: string, hoy: Date): number {
  return aDia(fechaLocal(hoy)) - aDia(inicio) + 1
}

/** Días anteriores a hoy que no están marcados. */
export function pendientes(leidos: Set<number>, hoy: number): number[] {
  const hasta = Math.min(hoy - 1, TOTAL)
  return Array.from({ length: Math.max(hasta, 0) }, (_, i) => i + 1).filter((d) => !leidos.has(d))
}

export function siguienteSinLeer(leidos: Set<number>): number | null {
  for (let d = 1; d <= TOTAL; d++) if (!leidos.has(d)) return d
  return null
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

const compacta = (fecha: string) => fecha.replace(/-/g, '')

function sumarDias(fecha: string, n: number): string {
  const [a, m, d] = fecha.split('-').map(Number)
  const x = new Date(Date.UTC(a, m - 1, d + n))
  return `${x.getUTCFullYear()}${String(x.getUTCMonth() + 1).padStart(2, '0')}${String(x.getUTCDate()).padStart(2, '0')}`
}

/** Un evento de día completo por cada lectura, desde la fecha de inicio. */
export function calendario(inicio: string, ahora: Date, url: string): string {
  const sello = ahora.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ministerio La Gloria es del Señor//Plan acelerado//ES',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${escapar(PORTADA.titulo)}`,
  ]
  for (const d of DIAS) {
    lineas.push(
      'BEGIN:VEVENT',
      `UID:plan-acelerado-${compacta(inicio)}-dia-${d.dia}@lagloriaesdelsenor.com`,
      `DTSTAMP:${sello}`,
      `DTSTART;VALUE=DATE:${sumarDias(inicio, d.dia - 1)}`,
      `DTEND;VALUE=DATE:${sumarDias(inicio, d.dia)}`,
      `SUMMARY:${escapar(`Día ${d.dia}: ${d.titulo}`)}`,
      `DESCRIPTION:${escapar(`${d.lecturas.join(' · ')}\n${d.minutos} minutos\n${url}`)}`,
      `URL:${url}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    )
  }
  lineas.push('END:VCALENDAR')
  return lineas.map(plegar).join('\r\n') + '\r\n'
}
