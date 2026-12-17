import { PORTADA, SEMANAS } from './contenido'

/**
 * Avance y diario del plan devocional. Todo se guarda solo en el navegador del lector (localStorage):
 * nada se envía. La página vieja no guardaba nada, así que las claves son nuevas. Los días hechos y el
 * diario se guardan por la referencia del pasaje, que no cambia aunque se ajuste la numeración.
 */
export const CLAVE_HECHOS = 'planDevocionalHechos'
export const CLAVE_DIARIO = 'planDevocionalDiario'
export const CLAVE_INICIO = 'planDevocionalInicio'

type Semana = (typeof SEMANAS)[number]
export type Dia = Semana['dias'][number] & { semana: number }

export const DIAS: Dia[] = SEMANAS.flatMap((s, semana) => s.dias.map((d) => ({ ...d, semana })))
export const TOTAL = DIAS.length

/** Lo que el lector escribe un día: una respuesta por pregunta y una nota libre. */
export interface Entrada {
  respuestas: [string, string, string]
  nota: string
}
export type Diario = Record<string, Entrada>

export interface Almacen {
  getItem(clave: string): string | null
  setItem(clave: string, valor: string): void
  removeItem(clave: string): void
}

const REFS = new Set<string>(DIAS.map((d) => d.ref))

function leerJson(almacen: Almacen, clave: string): unknown {
  try {
    return JSON.parse(almacen.getItem(clave) ?? 'null')
  } catch {
    return null
  }
}

export function leerHechos(almacen: Almacen): Set<string> {
  const x = leerJson(almacen, CLAVE_HECHOS)
  return new Set(Array.isArray(x) ? x.filter((r): r is string => typeof r === 'string' && REFS.has(r)) : [])
}

export function guardarHechos(almacen: Almacen, hechos: Set<string>) {
  almacen.setItem(CLAVE_HECHOS, JSON.stringify(DIAS.filter((d) => hechos.has(d.ref)).map((d) => d.ref)))
}

const texto = (x: unknown) => (typeof x === 'string' ? x : '')

export function leerDiario(almacen: Almacen): Diario {
  const x = leerJson(almacen, CLAVE_DIARIO)
  const diario: Diario = {}
  if (!x || typeof x !== 'object') return diario
  for (const [ref, e] of Object.entries(x as Record<string, unknown>)) {
    if (!REFS.has(ref) || !e || typeof e !== 'object') continue
    const r = (e as { respuestas?: unknown }).respuestas
    const lista = Array.isArray(r) ? r : []
    diario[ref] = {
      respuestas: [texto(lista[0]), texto(lista[1]), texto(lista[2])],
      nota: texto((e as { nota?: unknown }).nota),
    }
  }
  return diario
}

export const vacia = (e: Entrada | undefined) => !e || (!e.nota.trim() && e.respuestas.every((r) => !r.trim()))

/** Guarda el diario sin las entradas vacías. */
export function guardarDiario(almacen: Almacen, diario: Diario) {
  const limpio = Object.fromEntries(Object.entries(diario).filter(([, e]) => !vacia(e)))
  if (Object.keys(limpio).length) almacen.setItem(CLAVE_DIARIO, JSON.stringify(limpio))
  else almacen.removeItem(CLAVE_DIARIO)
}

/** Días hechos en cada semana. */
export function porSemana(hechos: Set<string>): number[] {
  return SEMANAS.map((s) => s.dias.filter((d) => hechos.has(d.ref)).length)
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

/** Qué día del plan toca hoy: 1 el día de inicio; menos de 1 si aún no empieza; más de 48 si ya terminó. */
export function diaDeHoy(inicio: string, hoy: Date): number {
  return aDia(fechaLocal(hoy)) - aDia(inicio) + 1
}

/** Días anteriores a hoy sin marcar. */
export function pendientes(hechos: Set<string>, hoy: number): Dia[] {
  return DIAS.filter((d) => d.dia < hoy && !hechos.has(d.ref))
}

export function siguienteSinHacer(hechos: Set<string>): Dia | null {
  return DIAS.find((d) => !hechos.has(d.ref)) ?? null
}

/** El diario como texto simple, para guardarlo fuera del navegador. */
export function diarioEnTexto(diario: Diario): string {
  const partes = [PORTADA.titulo, 'Mi diario devocional', '']
  for (const d of DIAS) {
    const e = diario[d.ref]
    if (vacia(e)) continue
    partes.push(`Día ${d.dia}: ${d.ref}`, SEMANAS[d.semana].titulo, '')
    d.preguntas.forEach((p, i) => {
      if (e!.respuestas[i].trim()) partes.push(p, e!.respuestas[i].trim(), '')
    })
    if (e!.nota.trim()) partes.push('Lo que Dios me habló', e!.nota.trim(), '')
    partes.push('')
  }
  return partes.join('\n')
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

/** Un evento de día completo por día del plan, desde la fecha de inicio. */
export function calendario(inicio: string, ahora: Date, url: string): string {
  const sello = ahora.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ministerio La Gloria es del Señor//Plan devocional//ES',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${escapar(PORTADA.titulo)}`,
  ]
  for (const d of DIAS) {
    lineas.push(
      'BEGIN:VEVENT',
      `UID:plan-devocional-${inicio.replace(/-/g, '')}-dia-${d.dia}@lagloriaesdelsenor.com`,
      `DTSTAMP:${sello}`,
      `DTSTART;VALUE=DATE:${sumarDias(inicio, d.dia - 1)}`,
      `DTEND;VALUE=DATE:${sumarDias(inicio, d.dia)}`,
      `SUMMARY:${escapar(`Día ${d.dia}: ${d.ref}`)}`,
      `DESCRIPTION:${escapar(`${SEMANAS[d.semana].titulo}\n${url}`)}`,
      `URL:${url}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    )
  }
  lineas.push('END:VCALENDAR')
  return lineas.map(plegar).join('\r\n') + '\r\n'
}
