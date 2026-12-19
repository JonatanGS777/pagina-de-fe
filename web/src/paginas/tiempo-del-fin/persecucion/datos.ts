/*
 * Lo que la página nueva cambia de la vieja, aprobado por el usuario el 19 de diciembre de 2026: Juan 15:18, Juan 16:33
 * y Hebreos 13:3 en Reina-Valera 1960, y rayas a comas. Además, los versículos que se abren al tocarlos.
 */
import type { Pasaje } from '../rvr1960'
import CIFRAS from './cifras.json'

export const CAMBIOS: { antes: string; ahora: string }[] = [
  {
    antes:
      'Si el mundo os odia, sabed que a mí me ha odiado antes que a vosotros... En el mundo tendréis aflicción, pero confiad',
    ahora:
      'Si el mundo os aborrece, sabed que a mí me ha aborrecido antes que a vosotros... En el mundo tendréis aflicción; pero confiad',
  },
  { antes: 'Jesús — Juan 15:18 y 16:33', ahora: 'Jesús, Juan 15:18 y 16:33' },
  {
    antes:
      '"Acuérdense de los presos, como si ustedes estuvieran presos con ellos, y de los maltratados, como si ustedes mismos sufrieran" — Hebreos 13:3',
    ahora:
      '"Acordaos de los presos, como si estuvierais presos juntamente con ellos; y de los maltratados, como que también vosotros mismos estáis en el cuerpo" (Hebreos 13:3)',
  },
]

export function corregir(texto: string) {
  return CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto)
}

/** Las citas que se abren completas al tocarlas. */
export const VERSICULOS: Record<string, Pasaje> = {
  'Juan 15:18': {
    cita: 'Juan 15:18',
    versos: [
      {
        n: 18,
        texto: 'Si el mundo os aborrece, sabed que a mí me ha aborrecido antes que a vosotros.',
      },
    ],
  },
  'Juan 16:33': {
    cita: 'Juan 16:33',
    versos: [
      {
        n: 33,
        texto:
          'Estas cosas os he hablado para que en mí tengáis paz. En el mundo tendréis aflicción; pero confiad, yo he vencido al mundo.',
      },
    ],
  },
  'Apocalipsis 2:10': {
    cita: 'Apocalipsis 2:10',
    versos: [
      {
        n: 10,
        texto:
          'No temas en nada lo que vas a padecer. He aquí, el diablo echará a algunos de vosotros en la cárcel, para que seáis probados, y tendréis tribulación por diez días. Sé fiel hasta la muerte, y yo te daré la corona de la vida.',
      },
    ],
  },
  'Hebreos 13:3': {
    cita: 'Hebreos 13:3',
    versos: [
      {
        n: 3,
        texto:
          'Acordaos de los presos, como si estuvierais presos juntamente con ellos; y de los maltratados, como que también vosotros mismos estáis en el cuerpo.',
      },
    ],
  },
}

/** Las regiones de la página y su clave en el mapa. */
export const CLAVE_REGION: Record<string, 'oriente' | 'asia' | 'africa' | 'america'> = {
  'Oriente Medio': 'oriente',
  Asia: 'asia',
  África: 'africa',
  'América Latina': 'america',
}

/** Escribe un número a la española: punto de miles y coma decimal. */
export function numero(n: number) {
  const [entero, decimal] = String(n).split('.')
  const conMiles = entero.length > 3 ? entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : entero
  return decimal ? `${conMiles},${decimal}` : conMiles
}

/*
 * Cifras al día de la Lista Mundial de la Persecución (Open Doors), aprobadas por el usuario el 19 de diciembre de 2026.
 * Salen de cifras.json, que escribe scripts/cifras-persecucion.py; cada año basta con correr el script, revisar el
 * cambio y subirlo. Lo que no tiene versión nueva en Open Doors (regiones, causas, crecimiento) queda como estaba.
 */
export { CIFRAS }

type CifraPortada = { numero: string; etiqueta: string; nota: string }
type Grafica = { tipo: string; etiquetas: string[]; series: { nombre: string | null; valores: number[] }[] }

const miles = (n: number) => Math.round(n / 1000)

/** Las 4 cifras de la portada, en el mismo orden: perseguidos, asesinados, iglesias atacadas y desplazados. */
export function portadaAlDia(cifras: CifraPortada[]): CifraPortada[] {
  const nota = `(Lista Mundial ${CIFRAS.lista})`
  const [perseguidos, asesinados, iglesias, desplazados] = cifras
  return [
    { ...perseguidos, numero: `${CIFRAS.perseguidosMillones} millones` },
    { ...asesinados, numero: numero(CIFRAS.asesinados), nota },
    { ...iglesias, numero: numero(CIFRAS.iglesiasAtacadas), nota },
    { ...desplazados, numero: numero(CIFRAS.desplazados), nota: `(${miles(CIFRAS.desplazados)} mil personas)` },
  ]
}

/** Las dos gráficas que Open Doors actualiza cada año; las demás se devuelven sin cambios. */
export function graficaAlDia(id: string, g: Grafica): Grafica {
  if (id === 'persecutionStats')
    return {
      ...g,
      series: [
        {
          nombre: `Lista ${CIFRAS.lista}`,
          valores: [CIFRAS.asesinados, CIFRAS.iglesiasAtacadas, CIFRAS.detenidos, miles(CIFRAS.desplazados)],
        },
      ],
    }
  if (id === 'cpcChart') {
    const orden = [...g.etiquetas].sort(
      (a, b) =>
        CIFRAS.puntajes[b as keyof typeof CIFRAS.puntajes].puntaje -
          CIFRAS.puntajes[a as keyof typeof CIFRAS.puntajes].puntaje ||
        CIFRAS.puntajes[a as keyof typeof CIFRAS.puntajes].puesto -
          CIFRAS.puntajes[b as keyof typeof CIFRAS.puntajes].puesto,
    )
    return {
      ...g,
      etiquetas: orden,
      series: [
        {
          nombre: `Puntaje en la Lista Mundial ${CIFRAS.lista} (Open Doors)`,
          valores: orden.map((p) => CIFRAS.puntajes[p as keyof typeof CIFRAS.puntajes].puntaje),
        },
      ],
    }
  }
  return g
}

/** El año del título «Estadísticas críticas 2024» y el dato de Nigeria siguen a la lista más reciente. */
export function textoAlDia(texto: string) {
  return texto
    .replace('Estadísticas críticas 2024', `Estadísticas críticas ${CIFRAS.lista}`)
    .replace(
      'con más de 5.000 cristianos asesinados en 2022 por grupos extremistas islámicos',
      `con ${numero(CIFRAS.asesinadosNigeria)} cristianos asesinados según la Lista Mundial ${CIFRAS.lista} por grupos extremistas islámicos`,
    )
}
