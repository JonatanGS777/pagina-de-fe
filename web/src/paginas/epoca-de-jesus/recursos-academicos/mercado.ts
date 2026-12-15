// Cuentas del puesto del mercado: convertidor, balanza, jornales y calendario hebreo.
// Los valores salen de las tarjetas de la página; donde la página da un rango,
// se guarda el rango y el resultado se muestra «entre … y …».

export type Magnitud = 'longitud' | 'peso' | 'capacidad'

export interface Unidad {
  id: string
  nombre: string
  /** Valor mínimo y máximo en la unidad moderna (metros, gramos o litros). */
  rango: [number, number]
}

export const UNIDADES: Record<Magnitud, { moderna: string; unidades: Unidad[] }> = {
  longitud: {
    moderna: 'metros',
    unidades: [
      { id: 'palmo-menor', nombre: 'Palmo menor', rango: [0.075, 0.075] },
      { id: 'palmo', nombre: 'Palmo', rango: [0.22, 0.23] },
      { id: 'codo', nombre: 'Codo', rango: [0.45, 0.5] },
      { id: 'estadio', nombre: 'Estadio', rango: [185, 185] },
      { id: 'camino-sabado', nombre: 'Camino de sábado', rango: [1200, 1200] },
      { id: 'milla', nombre: 'Milla romana', rango: [1480, 1480] },
    ],
  },
  peso: {
    moderna: 'gramos',
    unidades: [
      { id: 'gera', nombre: 'Gera', rango: [0.57, 0.57] },
      { id: 'pim', nombre: 'Pim', rango: [7.6, 7.6] },
      { id: 'siclo', nombre: 'Siclo', rango: [11.4, 11.4] },
      { id: 'libra', nombre: 'Libra romana', rango: [327, 327] },
      { id: 'mina', nombre: 'Mina', rango: [570, 570] },
      { id: 'talento', nombre: 'Talento', rango: [34000, 34000] },
    ],
  },
  capacidad: {
    moderna: 'litros',
    unidades: [
      { id: 'log', nombre: 'Log', rango: [0.31, 0.31] },
      { id: 'omer', nombre: 'Omer', rango: [2.2, 3.7] },
      { id: 'hin', nombre: 'Hin', rango: [3.7, 6.2] },
      { id: 'bato', nombre: 'Bato', rango: [22, 37] },
      { id: 'efa', nombre: 'Efa', rango: [22, 37] },
      { id: 'coro', nombre: 'Coro', rango: [220, 370] },
    ],
  },
}

export const unidad = (magnitud: Magnitud, id: string) =>
  UNIDADES[magnitud].unidades.find((u) => u.id === id) ?? UNIDADES[magnitud].unidades[0]

const numero = new Intl.NumberFormat('es', { maximumFractionDigits: 2 })
const redondo = (n: number) => numero.format(n >= 100 ? Math.round(n) : n)

/** «Entre 4,5 y 5 metros» o «185 metros». */
export function aModerno(magnitud: Magnitud, id: string, cantidad: number): string {
  const { rango } = unidad(magnitud, id)
  const moderna = UNIDADES[magnitud].moderna
  const [a, b] = [rango[0] * cantidad, rango[1] * cantidad]
  return a === b ? `${redondo(a)} ${moderna}` : `entre ${redondo(a)} y ${redondo(b)} ${moderna}`
}

/** Peso de una carga de la balanza, con el valor medio del rango. */
export function gramos(id: string, cantidad: number): number {
  const { rango } = unidad('peso', id)
  return ((rango[0] + rango[1]) / 2) * cantidad
}

/** Hacia dónde se inclina la balanza: -1 izquierda, 0 en equilibrio (2 % de margen), 1 derecha. */
export function inclinacion(izquierda: number, derecha: number): -1 | 0 | 1 {
  const mayor = Math.max(izquierda, derecha)
  if (mayor === 0 || Math.abs(izquierda - derecha) / mayor <= 0.02) return 0
  return izquierda > derecha ? -1 : 1
}

// ── Dinero: todo se cuenta en denarios, el jornal de un día (Mateo 20:2). ──

export interface Moneda {
  id: string
  nombre: string
  denarios: number
}

export const MONEDAS: Moneda[] = [
  { id: 'blanca', nombre: 'Blanca', denarios: 1 / 128 },
  { id: 'cuadrante', nombre: 'Cuadrante', denarios: 1 / 64 },
  { id: 'denario', nombre: 'Denario', denarios: 1 },
  { id: 'dracma', nombre: 'Dracma', denarios: 1 },
  { id: 'siclo', nombre: 'Siclo de plata', denarios: 4 },
  { id: 'talento', nombre: 'Talento', denarios: 6000 },
]

export interface Ejemplo {
  texto: string
  cita: string
  moneda: string
  cantidad: number
}

export const EJEMPLOS: Ejemplo[] = [
  { texto: 'La ofrenda de la viuda', cita: 'Marcos 12:42', moneda: 'blanca', cantidad: 2 },
  { texto: 'Las treinta piezas de plata', cita: 'Mateo 26:15', moneda: 'siclo', cantidad: 30 },
  { texto: 'Los cien denarios del consiervo', cita: 'Mateo 18:28', moneda: 'denario', cantidad: 100 },
  { texto: 'El perfume de nardo', cita: 'Marcos 14:5', moneda: 'denario', cantidad: 300 },
  { texto: 'La deuda de diez mil talentos', cita: 'Mateo 18:24', moneda: 'talento', cantidad: 10000 },
]

/** Cuánto trabajo era una cantidad: jornales, y en años si pasa de uno. */
export function jornales(monedaId: string, cantidad: number) {
  const moneda = MONEDAS.find((m) => m.id === monedaId) ?? MONEDAS[2]
  const dias = moneda.denarios * cantidad
  let texto: string
  if (dias < 1) {
    const horas = dias * 12
    texto = horas < 1 ? `${redondo(horas * 60)} minutos de trabajo` : `${redondo(horas)} horas de trabajo`
  } else if (dias < 365) {
    texto = `${redondo(dias)} ${dias === 1 ? 'día' : 'días'} de trabajo`
  } else {
    const anios = dias / 365
    texto = `${redondo(anios)} ${anios === 1 ? 'año' : 'años'} de trabajo`
  }
  // La página da 30 a 50 dólares de hoy por denario.
  return { dias, texto, dolares: [dias * 30, dias * 50] as [number, number] }
}

export const dolares = (n: number) =>
  new Intl.NumberFormat('es', { style: 'currency', currency: 'USD', maximumFractionDigits: n < 10 ? 2 : 0 }).format(n)

// ── Calendario hebreo, con el que ya trae el navegador. ──

export type IdFiesta = 'pesaj' | 'segunda-pascua' | 'shavuot' | 'rosh' | 'kipur' | 'sukot' | 'januca'

/** Mes y día hebreos de cada fiesta (nombres de mes como los da Intl en inglés). */
const FECHAS: Record<IdFiesta, [string, number]> = {
  pesaj: ['Nisan', 15],
  'segunda-pascua': ['Iyar', 14],
  shavuot: ['Sivan', 6],
  rosh: ['Tishri', 1],
  kipur: ['Tishri', 10],
  sukot: ['Tishri', 15],
  januca: ['Kislev', 25],
}

const MESES: Record<string, string> = {
  Nisan: 'Nisán',
  Iyar: 'Iyar',
  Sivan: 'Siván',
  Tamuz: 'Tamuz',
  Av: 'Av',
  Elul: 'Elul',
  Tishri: 'Tishri',
  Heshvan: 'Jeshván',
  Kislev: 'Kislev',
  Tevet: 'Tevet',
  Shevat: 'Shevat',
  Adar: 'Adar',
  'Adar I': 'Adar I',
  'Adar II': 'Adar II',
}

const hebreo = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric' })

export function fechaHebrea(fecha: Date) {
  const partes = Object.fromEntries(hebreo.formatToParts(fecha).map((p) => [p.type, p.value]))
  return { dia: Number(partes.day), mes: partes.month, anio: Number(partes.year) }
}

/** «5 de Tevet de 5787». */
export function hoyHebreo(fecha = new Date()) {
  const { dia, mes, anio } = fechaHebrea(fecha)
  return `${dia} de ${MESES[mes] ?? mes} de ${anio}`
}

/** El próximo día (desde hoy, incluido) en que cae la fiesta. */
export function proximaFiesta(id: IdFiesta, desde = new Date()): Date | null {
  const [mes, dia] = FECHAS[id]
  const d = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate(), 12)
  for (let i = 0; i < 400; i++) {
    const h = fechaHebrea(d)
    if (h.mes === mes && h.dia === dia) return d
    d.setDate(d.getDate() + 1)
  }
  return null
}

const civil = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
export const fechaCivil = (d: Date) => civil.format(d)

/** Días que faltan, contados de mediodía a mediodía. */
export const diasHasta = (d: Date, desde = new Date()) => {
  const hoy = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate(), 12)
  return Math.round((d.getTime() - hoy.getTime()) / 86400000)
}
