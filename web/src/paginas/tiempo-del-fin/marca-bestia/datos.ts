/*
 * Lo que la página nueva cambia de la vieja, aprobado por el usuario el 19 de diciembre de 2026: Marcos 13:35 y
 * Apocalipsis 13:18 en Reina-Valera 1960, la paráfrasis de Daniel 11:32 cambiada por el versículo de RVR1960, rayas a
 * comas, sin el sello «Expediente Cyborg 2050» ni la pista de las tarjetas, y el enlace al informe original.
 */
import type { Pasaje } from '../rvr1960'

export const CAMBIOS: { antes: string; ahora: string }[] = [
  { antes: '"Por tanto, velad, porque', ahora: '"Velad, pues, porque' },
  { antes: 'pues es número de hombre, y su número es', ahora: 'pues es número de hombre. Y su número es' },
  {
    antes: '"Vendrán a ti con halagos y te dirán: \'Esto mejorará tu vida\', pero es trampa para tu alma."',
    ahora:
      '"Con lisonjas seducirá a los violadores del pacto; mas el pueblo que conoce a su Dios se esforzará y actuará."',
  },
  { antes: 'Paráfrasis de Daniel 11:32', ahora: 'Daniel 11:32' },
  { antes: 'la marca"** — implementación', ahora: 'la marca"**, implementación' },
]

export function corregir(texto: string) {
  return CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto).replace(/^— /, '')
}

/** El informe del Departamento de Defensa en el archivo público DTIC (registro AD1083010). */
export const INFORME = 'https://apps.dtic.mil/sti/html/trecms/AD1083010/index.html'

/** Dónde señala cada tecnología en la lámina: figura (cabeza o mano) y posición en porcentaje. */
export const SENALES: Record<string, { figura: 'cabeza' | 'mano'; parte: string; x: number; y: number }> = {
  neural: { figura: 'cabeza', parte: 'Frente', x: 79, y: 27 },
  ocular: { figura: 'cabeza', parte: 'Ojo', x: 82, y: 43 },
  auditory: { figura: 'cabeza', parte: 'Oído', x: 39, y: 53 },
  muscular: { figura: 'mano', parte: 'Mano derecha', x: 52, y: 62 },
}

/** Cada cita se abre completa al tocarla. */
export const VERSICULOS: Record<string, Pasaje> = {
  'Apocalipsis 13:16-17': {
    cita: 'Apocalipsis 13:16-17',
    versos: [
      {
        n: 16,
        texto:
          'Y hacía que a todos, pequeños y grandes, ricos y pobres, libres y esclavos, se les pusiese una marca en la mano derecha, o en la frente;',
      },
      {
        n: 17,
        texto:
          'y que ninguno pudiese comprar ni vender, sino el que tuviese la marca o el nombre de la bestia, o el número de su nombre.',
      },
    ],
  },
  'Apocalipsis 13:18': {
    cita: 'Apocalipsis 13:18',
    versos: [
      {
        n: 18,
        texto:
          'Aquí hay sabiduría. El que tiene entendimiento, cuente el número de la bestia, pues es número de hombre. Y su número es seiscientos sesenta y seis.',
      },
    ],
  },
  'Apocalipsis 13:4': {
    cita: 'Apocalipsis 13:4',
    versos: [
      {
        n: 4,
        texto:
          'y adoraron al dragón que había dado autoridad a la bestia, y adoraron a la bestia, diciendo: ¿Quién como la bestia, y quién podrá luchar contra ella?',
      },
    ],
  },
  'Apocalipsis 13:5': {
    cita: 'Apocalipsis 13:5',
    versos: [
      {
        n: 5,
        texto:
          'También se le dio boca que hablaba grandes cosas y blasfemias; y se le dio autoridad para actuar cuarenta y dos meses.',
      },
    ],
  },
  'Apocalipsis 13:14': {
    cita: 'Apocalipsis 13:14',
    versos: [
      {
        n: 14,
        texto:
          'Y engaña a los moradores de la tierra con las señales que se le ha permitido hacer en presencia de la bestia, mandando a los moradores de la tierra que le hagan imagen a la bestia que tiene la herida de espada, y vivió.',
      },
    ],
  },
  'Apocalipsis 13:15': {
    cita: 'Apocalipsis 13:15',
    versos: [
      {
        n: 15,
        texto:
          'Y se le permitió infundir aliento a la imagen de la bestia, para que la imagen hablase e hiciese matar a todo el que no la adorase.',
      },
    ],
  },
  'Marcos 13:35-36': {
    cita: 'Marcos 13:35-36',
    versos: [
      {
        n: 35,
        texto:
          'Velad, pues, porque no sabéis cuándo vendrá el señor de la casa; si al anochecer, o a la medianoche, o al canto del gallo, o a la mañana;',
      },
      {
        n: 36,
        texto: 'para que cuando venga de repente, no os halle durmiendo.',
      },
    ],
  },
  'Daniel 11:32': {
    cita: 'Daniel 11:32',
    versos: [
      {
        n: 32,
        texto:
          'Con lisonjas seducirá a los violadores del pacto; mas el pueblo que conoce a su Dios se esforzará y actuará.',
      },
    ],
  },
}
