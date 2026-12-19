/*
 * Lo que la página nueva cambia de la vieja, aprobado por el usuario el 19 de diciembre de 2026: Apocalipsis 18:10 en
 * Reina-Valera 1960, dos datos puestos al día (el euro en 21 países desde que Bulgaria lo adoptó el 1 de enero de 2026;
 * el Banco Central Europeo apunta a una primera emisión del euro digital en 2029), rayas a comas y sin banderas emoji.
 */
import type { Pasaje } from '../rvr1960'

export const CAMBIOS: { antes: string; ahora: string }[] = [
  { antes: '"Estando lejos por el temor', ahora: '"Parándose lejos por el temor' },
  { antes: 'ninguno compra más sus mercaderías."', ahora: 'ninguno compra más sus mercaderías;"' },
  { antes: 'una moneda común utilizada por 20 países', ahora: 'una moneda común utilizada por 21 países' },
  { antes: 'Lanzamiento proyectado: 2025-2027', ahora: 'Lanzamiento proyectado: 2029' },
  { antes: 'Unión Europea — el prototipo', ahora: 'Unión Europea, el prototipo' },
  { antes: 'Euro digital — proyecto en desarrollo', ahora: 'Euro digital, proyecto en desarrollo' },
]

export function corregir(texto: string) {
  return CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto).replace(/^(\p{Regional_Indicator}{2})+/u, '')
}

/** Cada versículo se abre completo al tocar su cita. */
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
  'Apocalipsis 18:10-11': {
    cita: 'Apocalipsis 18:10-11',
    versos: [
      {
        n: 10,
        texto:
          'parándose lejos por el temor de su tormento, diciendo: ¡Ay, ay, de la gran ciudad de Babilonia, la ciudad fuerte; porque en una hora vino tu juicio!',
      },
      {
        n: 11,
        texto:
          'Y los mercaderes de la tierra lloran y hacen lamentación sobre ella, porque ninguno compra más sus mercaderías;',
      },
    ],
  },
  'Apocalipsis 18:23': {
    cita: 'Apocalipsis 18:23',
    versos: [
      {
        n: 23,
        texto:
          'Luz de lámpara no alumbrará más en ti, ni voz de esposo y de esposa se oirá más en ti; porque tus mercaderes eran los grandes de la tierra; pues por tus hechicerías fueron engañadas todas las naciones.',
      },
    ],
  },
}
