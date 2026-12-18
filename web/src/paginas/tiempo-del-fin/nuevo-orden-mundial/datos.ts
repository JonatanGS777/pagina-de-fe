/*
 * Lo que la página nueva añade a la vieja. No hay texto propio: los cambios los aprobó el usuario el 18 de diciembre
 * de 2026, las siglas solo dan su nombre completo y el atlas pone cada hecho de la cronología en su ciudad.
 */

/** Cambios aprobados: rayas a comas o paréntesis (regla del sitio) y fecha del discurso de Bush en la ONU (1990). */
export const CAMBIOS: { antes: string; ahora: string }[] = [
  {
    antes:
      'Este ideal—inspirado por Kant en su Paz perpetua como una "federación de estados" para sustituir la anarquía del poder—dominó',
    ahora:
      'Este ideal, inspirado por Kant en su Paz perpetua como una "federación de estados" para sustituir la anarquía del poder, dominó',
  },
  {
    antes: 'la multipolaridad –con bloques regionales o grandes potencias emergentes (China, India, Rusia)– modela',
    ahora: 'la multipolaridad, con bloques regionales o grandes potencias emergentes (China, India, Rusia), modela',
  },
  {
    antes:
      'Otros foros cerrados –el Club Bilderberg, la Comisión Trilateral, el Council on Foreign Relations (CFR)– conectan',
    ahora:
      'Otros foros cerrados (el Club Bilderberg, la Comisión Trilateral, el Council on Foreign Relations [CFR]) conectan',
  },
  { antes: 'Bush padre convocó en 1991 a la ONU', ahora: 'Bush padre convocó en 1990 a la ONU' },
  { antes: 'al expulsar a Irak de Kuwait', ahora: 'ante la invasión de Kuwait' },
  {
    antes: 'convoca un "nuevo orden mundial" tras Guerra del Golfo',
    ahora: 'convoca un "nuevo orden mundial" ante la invasión de Kuwait',
  },
]

export function corregir(texto: string) {
  return CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto)
}

/** Nombre completo de cada sigla del texto; se abre al tocar la primera vez que aparece en cada sección. */
export const SIGLAS: Record<string, string> = {
  NOM: 'Nuevo orden mundial',
  SDN: 'Sociedad de Naciones',
  ONU: 'Organización de las Naciones Unidas',
  FMI: 'Fondo Monetario Internacional',
  BM: 'Banco Mundial',
  OMC: 'Organización Mundial del Comercio',
  OMS: 'Organización Mundial de la Salud',
  UE: 'Unión Europea',
  'EE. UU.': 'Estados Unidos',
  BRICS: 'Brasil, Rusia, India, China y Sudáfrica',
  G7: 'Grupo de los Siete',
  G20: 'Grupo de los Veinte',
  CFR: 'Council on Foreign Relations (Consejo de Relaciones Exteriores)',
  OTAN: 'Organización del Tratado del Atlántico Norte',
  ONG: 'Organización no gubernamental',
  IA: 'Inteligencia artificial',
  BRI: 'Belt and Road Initiative (Iniciativa de la Franja y la Ruta)',
  COVAX: 'Fondo de acceso mundial a las vacunas contra la COVID-19',
  CELAC: 'Comunidad de Estados Latinoamericanos y Caribeños',
  COP: 'Conferencia de las Partes de la Convención de las Naciones Unidas sobre el Cambio Climático',
  CIGI: 'Centre for International Governance Innovation (Centro para la Innovación en la Gobernanza Internacional)',
  RAND: 'RAND Corporation, centro de estudios de Estados Unidos',
}

export type Trozo = { tipo: 'texto' | 'sigla'; valor: string }

const LETRA = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9'
const PATRON = new RegExp(
  `(?<![${LETRA}])(${Object.keys(SIGLAS)
    .sort((a, b) => b.length - a.length)
    .map((s) => s.replace(/[.]/g, '\\.'))
    .join('|')})(?![${LETRA}])`,
  'g',
)

/** Parte un texto en trozos y marca las siglas que todavía no se han marcado en la sección («vistas»). */
export function partirEnSiglas(texto: string, vistas: Set<string>): Trozo[] {
  const trozos: Trozo[] = []
  let desde = 0
  for (const m of texto.matchAll(PATRON)) {
    if (vistas.has(m[1])) continue
    vistas.add(m[1])
    if (m.index! > desde) trozos.push({ tipo: 'texto', valor: texto.slice(desde, m.index) })
    trozos.push({ tipo: 'sigla', valor: m[1] })
    desde = m.index! + m[1].length
  }
  if (desde < texto.length) trozos.push({ tipo: 'texto', valor: texto.slice(desde) })
  return trozos
}

/**
 * El atlas: cada hecho de la cronología en su ciudad (coordenadas ya proyectadas al mapa) y la posición del sello,
 * apartada del punto cuando dos ciudades quedan muy juntas (Europa, Washington y Nueva York).
 */
export const LUGARES_CRONOLOGIA: { anio: string; ciudad: string; punto: [number, number]; sello: [number, number] }[] =
  [
    { anio: '1648', ciudad: 'Münster', punto: [595.2, 72.2], sello: [590, 28] },
    { anio: '1815', ciudad: 'Viena', punto: [633.5, 94.7], sello: [672, 62] },
    { anio: '1918', ciudad: 'Washington', punto: [223.6, 150.5], sello: [196, 205] },
    { anio: '1919', ciudad: 'Versalles', punto: [571.0, 91.2], sello: [528, 52] },
    { anio: '1945', ciudad: 'San Francisco', punto: [24.5, 157.4], sello: [60, 208] },
    { anio: '1990', ciudad: 'Nueva York', punto: [237.0, 139.7], sello: [262, 92] },
    { anio: '2001', ciudad: 'Nueva York', punto: [237.0, 139.7], sello: [312, 128] },
    { anio: '2020', ciudad: 'Ginebra', punto: [588.6, 106.8], sello: [622, 150] },
  ]

/** Los tres escenarios de las perspectivas futuras, en el orden de la página, para el dibujo del camino. */
export const ESCENARIOS = ['reforma', 'multipolaridad', 'nacionalismo']
