/*
 * Lo que la página nueva añade a la vieja. No hay texto doctrinal propio: los versículos son Reina-Valera 1960
 * copiados de Bible Gateway (18 de diciembre de 2026), los cambios de texto los aprobó el usuario uno por uno
 * y el árbol usa los siglos y las ramas que la propia página describe.
 */
import type { Pasaje } from '../rvr1960'

export { DERECHOS_RVR1960 } from '../rvr1960'

/** Citas del texto que se abren al tocarlas; la clave es la cita tal como aparece en la página. */
export const VERSICULOS: Record<string, Pasaje> = {
  'Dn 12:1-3': {
    cita: 'Daniel 12:1-3',
    versos: [
      {
        n: 1,
        texto:
          'En aquel tiempo se levantará Miguel, el gran príncipe que está de parte de los hijos de tu pueblo; y será tiempo de angustia, cual nunca fue desde que hubo gente hasta entonces; pero en aquel tiempo será libertado tu pueblo, todos los que se hallen escritos en el libro.',
      },
      {
        n: 2,
        texto:
          'Y muchos de los que duermen en el polvo de la tierra serán despertados, unos para vida eterna, y otros para vergüenza y confusión perpetua.',
      },
      {
        n: 3,
        texto:
          'Los entendidos resplandecerán como el resplandor del firmamento; y los que enseñan la justicia a la multitud, como las estrellas a perpetua eternidad.',
      },
    ],
  },
  'Ap 20:1-6': {
    cita: 'Apocalipsis 20:1-6',
    versos: [
      { n: 1, texto: 'Vi a un ángel que descendía del cielo, con la llave del abismo, y una gran cadena en la mano.' },
      { n: 2, texto: 'Y prendió al dragón, la serpiente antigua, que es el diablo y Satanás, y lo ató por mil años;' },
      {
        n: 3,
        texto:
          'y lo arrojó al abismo, y lo encerró, y puso su sello sobre él, para que no engañase más a las naciones, hasta que fuesen cumplidos mil años; y después de esto debe ser desatado por un poco de tiempo.',
      },
      {
        n: 4,
        texto:
          'Y vi tronos, y se sentaron sobre ellos los que recibieron facultad de juzgar; y vi las almas de los decapitados por causa del testimonio de Jesús y por la palabra de Dios, los que no habían adorado a la bestia ni a su imagen, y que no recibieron la marca en sus frentes ni en sus manos; y vivieron y reinaron con Cristo mil años.',
      },
      {
        n: 5,
        texto:
          'Pero los otros muertos no volvieron a vivir hasta que se cumplieron mil años. Esta es la primera resurrección.',
      },
      {
        n: 6,
        texto:
          'Bienaventurado y santo el que tiene parte en la primera resurrección; la segunda muerte no tiene potestad sobre estos, sino que serán sacerdotes de Dios y de Cristo, y reinarán con él mil años.',
      },
    ],
  },
  'Ap 20:3': {
    cita: 'Apocalipsis 20:3',
    versos: [
      {
        n: 3,
        texto:
          'y lo arrojó al abismo, y lo encerró, y puso su sello sobre él, para que no engañase más a las naciones, hasta que fuesen cumplidos mil años; y después de esto debe ser desatado por un poco de tiempo.',
      },
    ],
  },
  'Romanos 8:19-22': {
    cita: 'Romanos 8:19-22',
    versos: [
      {
        n: 19,
        texto: 'Porque el anhelo ardiente de la creación es el aguardar la manifestación de los hijos de Dios.',
      },
      {
        n: 20,
        texto:
          'Porque la creación fue sujetada a vanidad, no por su propia voluntad, sino por causa del que la sujetó en esperanza;',
      },
      {
        n: 21,
        texto:
          'porque también la creación misma será libertada de la esclavitud de corrupción, a la libertad gloriosa de los hijos de Dios.',
      },
      {
        n: 22,
        texto: 'Porque sabemos que toda la creación gime a una, y a una está con dolores de parto hasta ahora;',
      },
    ],
  },
  'Hechos 1:11': {
    cita: 'Hechos 1:11',
    versos: [
      {
        n: 11,
        texto:
          'los cuales también les dijeron: Varones galileos, ¿por qué estáis mirando al cielo? Este mismo Jesús, que ha sido tomado de vosotros al cielo, así vendrá como le habéis visto ir al cielo.',
      },
    ],
  },
}

/**
 * Cambios aprobados por el usuario el 18 de diciembre de 2026. Cada «antes» aparece una sola vez en el texto viejo
 * y se reemplaza al mostrarlo. Las rayas pasan a comas o paréntesis (regla del sitio); los nombres se corrigieron
 * después de buscar fuentes para cada uno.
 */
export const CAMBIOS: { antes: string; ahora: string }[] = [
  {
    antes: 'La escatología —la doctrina de los "últimos tiempos"— ha sido',
    ahora: 'La escatología, la doctrina de los "últimos tiempos", ha sido',
  },
  {
    antes: 'La globalización –desde la creación de la ONU hasta la expansión de las redes digitales– ha encajado',
    ahora: 'La globalización, desde la creación de la ONU hasta la expansión de las redes digitales, ha encajado',
  },
  {
    antes: 'los desafíos actuales –secularización, pluralismo religioso, crisis globales– exigen',
    ahora: 'los desafíos actuales (secularización, pluralismo religioso, crisis globales) exigen',
  },
  { antes: '(Calvino, Edwards, Hodge', ahora: '(Edwards, Hodge' },
  { antes: '(p. ej., J. Owen, Th. Ice, J. C. Ryle)', ahora: '(p. ej., J. Mede, Th. Goodwin, J. C. Ryle)' },
  { antes: 'Jonathan Edwards; Charles H. Spurgeon (en parte); teólogos', ahora: 'Jonathan Edwards; teólogos' },
  { antes: 'Claude B. Boyd;', ahora: 'George E. Ladd; Charles H. Spurgeon;' },
  { antes: 'Charles Ryrie; C. J. Ryrie;', ahora: 'Charles Ryrie;' },
  { antes: 'Hal Lindsey; William Peterson; Richard Mayhue', ahora: 'Hal Lindsey; Richard Mayhue' },
  { antes: 'John Sailhamer', ahora: 'Robert L. Saucy' },
]

export function corregir(texto: string) {
  return CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto)
}

/** Nombres de las etapas de la historia, en el orden de la página (sustituyen las etiquetas del diseño viejo). */
export const ETAPAS = ['Agustín y la Reforma', 'Siglo XVII', 'Siglo XIX', 'Siglo XX', 'Hoy']

/**
 * El árbol: cinco columnas (una por rama) y cinco niveles de abajo arriba: raíz (Agustín, siglo V), Reforma
 * (siglo XVI), siglo XVII, siglo XIX y siglo XX. Según la historia de la página, el amilenialismo sigue el tronco;
 * el postmilenialismo y el premilenialismo histórico se abren en el siglo XVII; el dispensacionalismo clásico en
 * el XIX y el progresivo sale de él en el XX.
 */
export const NIVELES = ['Agustín, siglo V', 'Reforma, siglo XVI', 'Siglo XVII', 'Siglo XIX', 'Siglo XX']

export const RAMAS_ARBOL: { id: string; columna: number; nace: number; de: 'tronco' | string }[] = [
  { id: 'corrientes-premilenialismo', columna: 1, nace: 2, de: 'tronco' },
  { id: 'corrientes-postmilenialismo', columna: 2, nace: 2, de: 'tronco' },
  { id: 'corrientes-amilenialismo', columna: 3, nace: 0, de: 'tronco' },
  { id: 'corrientes-dispensacionalismo', columna: 4, nace: 3, de: 'tronco' },
  { id: 'corrientes-dispensacionalismo-progresivo', columna: 5, nace: 4, de: 'corrientes-dispensacionalismo' },
]
