/*
 * Lo que la página nueva añade a la vieja, aprobado por el usuario el 18 de diciembre de 2026: rayas a comas o
 * paréntesis (no los rangos como 1861–1865), los tres versículos del anexo en Reina-Valera 1960, enlaces a las dos
 * referencias y los datos de la comparación de los registros. El artículo no cambia en nada más.
 */
import type { Pasaje } from '../rvr1960'

export const CAMBIOS: { antes: string; ahora: string }[] = [
  { antes: '**Mente Alternativa** — documento de estudio', ahora: '**Mente Alternativa**, documento de estudio' },
  {
    antes: 'Pepe Orsini — Italia · Henry Breakspear — Macao, China.',
    ahora: 'Pepe Orsini (Italia) · Henry Breakspear (Macao, China).',
  },
  {
    antes: 'El «papa negro» —superior general jesuita, «el presidente del mundo»— habla',
    ahora: 'El «papa negro» (superior general jesuita, «el presidente del mundo») habla',
  },
  { antes: '**Farnese** —de la nobleza negra— durante', ahora: '**Farnese**, de la nobleza negra, durante' },
  { antes: 'Loyola —y su propuesta— al papa', ahora: 'Loyola, y su propuesta, al papa' },
  { antes: 'pero no por muchos más.» — Fritz Springmeier', ahora: 'pero no por muchos más.» (Fritz Springmeier)' },
  { antes: 'Registro I — Springmeier, 1995', ahora: 'Registro I (Springmeier, 1995)' },
  {
    antes: 'Registro II — La «Nobleza Negra», Biblioteca Pléyades 2000',
    ahora: 'Registro II (La «Nobleza Negra», Biblioteca Pléyades 2000)',
  },
  { antes: 'Registro III — Biblioteca Pléyades, 2003', ahora: 'Registro III (Biblioteca Pléyades, 2003)' },
  {
    antes: 'cinco familias —**Medici, Cavendish (Kennedy), Krupp, Rothschild y Rockefeller**— y ninguna',
    ahora: 'cinco familias (**Medici, Cavendish [Kennedy], Krupp, Rothschild y Rockefeller**) y ninguna',
  },
  { antes: 'Anexo — perspectiva bíblica', ahora: 'Anexo (perspectiva bíblica)' },
  {
    antes: 'existieran —y la Escritura afirma que existe un sistema mundial en rebeldía contra Dios—, ningún',
    ahora: 'existieran (y la Escritura afirma que existe un sistema mundial en rebeldía contra Dios), ningún',
  },
  { antes: 'Cristo —no hombre alguno— será', ahora: 'Cristo, no hombre alguno, será' },
  {
    antes: 'Mente Alternativa — Orden mundial jesuita',
    ahora: 'Mente Alternativa, Orden mundial jesuita',
  },
  {
    antes: 'The Jesuit Vatican New World Order — Ptolemaic Papal Bloodlines',
    ahora: 'The Jesuit Vatican New World Order (Ptolemaic Papal Bloodlines)',
  },
]

/** Aplica los cambios; además quita la raya de las firmas («— Fritz Springmeier») y pasa «Casa de X — País» a coma. */
export function corregir(texto: string) {
  return CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto)
    .replace(/^— /, '')
    .replace(/^(Casa de [^—]+) — /, '$1, ')
}

/** «I — La investigación…» se muestra con el número aparte. */
export function partirTitulo(titulo: string) {
  const m = titulo.match(/^([IVX]+) — (.*)$/)
  return m ? { numero: m[1], texto: m[2] } : { numero: null, texto: titulo }
}

/** Los versículos del anexo en Reina-Valera 1960, con permiso del usuario. */
export const VERSICULOS_RVR1960: Record<string, string> = {
  'Daniel 2:21':
    'Él muda los tiempos y las edades; quita reyes, y pone reyes; da la sabiduría a los sabios, y la ciencia a los entendidos.',
  'Proverbios 21:1':
    'Como los repartimientos de las aguas, Así está el corazón del rey en la mano de Jehová; A todo lo que quiere lo inclina.',
  'Efesios 6:12':
    'Porque no tenemos lucha contra sangre y carne, sino contra principados, contra potestades, contra los gobernadores de las tinieblas de este siglo, contra huestes espirituales de maldad en las regiones celestes.',
}

/** Los versículos que el anexo nombra dentro del texto, para abrirlos al tocarlos. */
export const VERSICULOS_TOCABLES: Record<string, Pasaje> = {
  '1 Pedro 5:8': {
    cita: '1 Pedro 5:8',
    versos: [
      {
        n: 8,
        texto:
          'Sed sobrios, y velad; porque vuestro adversario el diablo, como león rugiente, anda alrededor buscando a quien devorar;',
      },
    ],
  },
  'Apocalipsis 11:15': {
    cita: 'Apocalipsis 11:15',
    versos: [
      {
        n: 15,
        texto:
          'El séptimo ángel tocó la trompeta, y hubo grandes voces en el cielo, que decían: Los reinos del mundo han venido a ser de nuestro Señor y de su Cristo; y él reinará por los siglos de los siglos.',
      },
    ],
  },
}

/** Las dos referencias: el artículo (hoy bloquea las visitas) y su copia del 15 de octubre de 2025. */
export const ENLACES_REFERENCIAS = [
  'https://www.mentealternativa.com/lineas-sangre-illuminati/',
  'https://web.archive.org/web/20251015185238/https://mentealternativa.com/lineas-sangre-illuminati/',
]

/** Las cinco familias que nombra la comparativa final del propio texto. */
export const NOMBRADAS_EN_LA_COMPARATIVA = ['Medici', 'Kennedy', 'Krupp', 'Rothschild', 'Rockefeller']

export const nombreDeFamilia = (e: string) => e.replace(/^Familia /, '')
