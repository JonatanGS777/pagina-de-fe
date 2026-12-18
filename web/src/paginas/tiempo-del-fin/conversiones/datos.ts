/*
 * Lo que la página nueva cambia de la vieja, aprobado por el usuario el 18 de diciembre de 2026: Joel 2:28 de la sección
 * de la profecía en Reina-Valera 1960, «Zakariam» corregido a «Zakaria», las rayas a comas y las banderas emoji fuera
 * (el mapa ya dice dónde está cada país). Además, los versículos que se abren al tocarlos.
 */
import type { Pasaje } from '../rvr1960'

export const CAMBIOS: { antes: string; ahora: string }[] = [
  { antes: 'Y acontecerá que después de esto, derramaré', ahora: 'Y después de esto derramaré' },
  { antes: 'padre Peter (Butros) Zakariam', ahora: 'padre Peter (Butros) Zakaria' },
]

export function corregir(texto: string) {
  return CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto)
}

/** «🇮🇷 Irán — crecimiento explosivo» se muestra como nombre y nota, sin la bandera ni la raya. */
export function partirPais(texto: string) {
  const [nombre, nota] = texto.replace(/^\p{Regional_Indicator}{2}\s*/u, '').split(' — ')
  return { nombre, nota }
}

/** «"…el mar." - Habacuc 2:14» separado en texto y cita. */
export function partirCierre(texto: string) {
  const [verso, cita] = texto.split(' - ')
  return { texto: verso.replace(/^"|"$/g, ''), cita }
}

/**
 * Las cifras suben desde cero al aparecer. Se lee el número escrito a la española (punto de miles, coma decimal);
 * lo que no es un número simple, como «1:7», se muestra tal cual.
 */
export function partirCifra(numero: string) {
  const m = numero.match(/^(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d+))?(.*)$/)
  if (!m || m[3].startsWith(':')) return null
  return { valor: Number(m[1].replace(/\./g, '') + '.' + (m[2] ?? '0')), decimales: m[2]?.length ?? 0, resto: m[3] }
}

export function escribirCifra(valor: number, decimales: number) {
  const [entero, decimal] = valor.toFixed(decimales).split('.')
  const conMiles = entero.length > 3 ? entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : entero
  return decimal ? `${conMiles},${decimal}` : conMiles
}

/** Los versículos que el texto nombra, para abrirlos al tocarlos (Zacarías 10:1 completo, porque se cita a medias). */
export const VERSICULOS: Record<string, Pasaje> = {
  'Joel 2:28-32': {
    cita: 'Joel 2:28-32',
    versos: [
      {
        n: 28,
        texto:
          'Y después de esto derramaré mi Espíritu sobre toda carne, y profetizarán vuestros hijos y vuestras hijas; vuestros ancianos soñarán sueños, y vuestros jóvenes verán visiones.',
      },
      {
        n: 29,
        texto: 'Y también sobre los siervos y sobre las siervas derramaré mi Espíritu en aquellos días.',
      },
      {
        n: 30,
        texto: 'Y daré prodigios en el cielo y en la tierra, sangre, y fuego, y columnas de humo.',
      },
      {
        n: 31,
        texto:
          'El sol se convertirá en tinieblas, y la luna en sangre, antes que venga el día grande y espantoso de Jehová.',
      },
      {
        n: 32,
        texto:
          'Y todo aquel que invocare el nombre de Jehová será salvo; porque en el monte de Sion y en Jerusalén habrá salvación, como ha dicho Jehová, y entre el remanente al cual él habrá llamado.',
      },
    ],
  },
  'Zacarías 10:1': {
    cita: 'Zacarías 10:1',
    versos: [
      {
        n: 1,
        texto:
          'Pedid a Jehová lluvia en la estación tardía. Jehová hará relámpagos, y os dará lluvia abundante, y hierba verde en el campo a cada uno.',
      },
    ],
  },
}
