/*
 * Lo que la página nueva añade a la vieja. No hay texto doctrinal propio: los versículos son Reina-Valera 1960
 * copiados de Bible Gateway (18 de diciembre de 2026) y la carta usa los títulos y los períodos de la propia página.
 */
import type { Pasaje } from '../rvr1960'

export { DERECHOS_RVR1960 } from '../rvr1960'

/** Citas del texto que se abren al tocarlas; la clave es la cita tal como aparece en la página. */
export const VERSICULOS: Record<string, Pasaje> = {
  'Apocalipsis 13:8': {
    cita: 'Apocalipsis 13:8',
    versos: [
      {
        n: 8,
        texto:
          'Y la adoraron todos los moradores de la tierra cuyos nombres no estaban escritos en el libro de la vida del Cordero que fue inmolado desde el principio del mundo.',
      },
    ],
  },
  'Romanos 9:22-23': {
    cita: 'Romanos 9:22-23',
    versos: [
      {
        n: 22,
        texto:
          '¿Y qué, si Dios, queriendo mostrar su ira y hacer notorio su poder, soportó con mucha paciencia los vasos de ira preparados para destrucción,',
      },
      {
        n: 23,
        texto:
          'y para hacer notorias las riquezas de su gloria, las mostró para con los vasos de misericordia que él preparó de antemano para gloria,',
      },
    ],
  },
  'Romanos 1:20': {
    cita: 'Romanos 1:20',
    versos: [
      {
        n: 20,
        texto:
          'Porque las cosas invisibles de él, su eterno poder y deidad, se hacen claramente visibles desde la creación del mundo, siendo entendidas por medio de las cosas hechas, de modo que no tienen excusa.',
      },
    ],
  },
  'Romanos 5:12': {
    cita: 'Romanos 5:12',
    versos: [
      {
        n: 12,
        texto:
          'Por tanto, como el pecado entró en el mundo por un hombre, y por el pecado la muerte, así la muerte pasó a todos los hombres, por cuanto todos pecaron.',
      },
    ],
  },
  'Génesis 3:15': {
    cita: 'Génesis 3:15',
    versos: [
      {
        n: 15,
        texto:
          'Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; esta te herirá en la cabeza, y tú le herirás en el calcañar.',
      },
    ],
  },
  'Génesis 12:1-3': {
    cita: 'Génesis 12:1-3',
    versos: [
      {
        n: 1,
        texto:
          'Pero Jehová había dicho a Abram: Vete de tu tierra y de tu parentela, y de la casa de tu padre, a la tierra que te mostraré.',
      },
      { n: 2, texto: 'Y haré de ti una nación grande, y te bendeciré, y engrandeceré tu nombre, y serás bendición.' },
      {
        n: 3,
        texto:
          'Bendeciré a los que te bendijeren, y a los que te maldijeren maldeciré; y serán benditas en ti todas las familias de la tierra.',
      },
    ],
  },
  'Romanos 3:20': {
    cita: 'Romanos 3:20',
    versos: [
      {
        n: 20,
        texto:
          'ya que por las obras de la ley ningún ser humano será justificado delante de él; porque por medio de la ley es el conocimiento del pecado.',
      },
    ],
  },
  'Isaías 53': {
    cita: 'Isaías 53',
    versos: [
      { n: 1, texto: '¿Quién ha creído a nuestro anuncio? ¿y sobre quién se ha manifestado el brazo de Jehová?' },
      {
        n: 2,
        texto:
          'Subirá cual renuevo delante de él, y como raíz de tierra seca; no hay parecer en él, ni hermosura; le veremos, mas sin atractivo para que le deseemos.',
      },
      {
        n: 3,
        texto:
          'Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto; y como que escondimos de él el rostro, fue menospreciado, y no lo estimamos.',
      },
      {
        n: 4,
        texto:
          'Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores; y nosotros le tuvimos por azotado, por herido de Dios y abatido.',
      },
      {
        n: 5,
        texto:
          'Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.',
      },
      {
        n: 6,
        texto:
          'Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino; mas Jehová cargó en él el pecado de todos nosotros.',
      },
      {
        n: 7,
        texto:
          'Angustiado él, y afligido, no abrió su boca; como cordero fue llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca.',
      },
      {
        n: 8,
        texto:
          'Por cárcel y por juicio fue quitado; y su generación, ¿quién la contará? Porque fue cortado de la tierra de los vivientes, y por la rebelión de mi pueblo fue herido.',
      },
      {
        n: 9,
        texto:
          'Y se dispuso con los impíos su sepultura, mas con los ricos fue en su muerte; aunque nunca hizo maldad, ni hubo engaño en su boca.',
      },
      {
        n: 10,
        texto:
          'Con todo eso, Jehová quiso quebrantarlo, sujetándole a padecimiento. Cuando haya puesto su vida en expiación por el pecado, verá linaje, vivirá por largos días, y la voluntad de Jehová será en su mano prosperada.',
      },
      {
        n: 11,
        texto:
          'Verá el fruto de la aflicción de su alma, y quedará satisfecho; por su conocimiento justificará mi siervo justo a muchos, y llevará las iniquidades de ellos.',
      },
      {
        n: 12,
        texto:
          'Por tanto, yo le daré parte con los grandes, y con los fuertes repartirá despojos; por cuanto derramó su vida hasta la muerte, y fue contado con los pecadores, habiendo él llevado el pecado de muchos, y orado por los transgresores.',
      },
    ],
  },
  'Juan 1:14': {
    cita: 'Juan 1:14',
    versos: [
      {
        n: 14,
        texto:
          'Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad.',
      },
    ],
  },
  'Romanos 3:26': {
    cita: 'Romanos 3:26',
    versos: [
      {
        n: 26,
        texto:
          'con la mira de manifestar en este tiempo su justicia, a fin de que él sea el justo, y el que justifica al que es de la fe de Jesús.',
      },
    ],
  },
  '1 Corintios 15:17': {
    cita: '1 Corintios 15:17',
    versos: [{ n: 17, texto: 'y si Cristo no resucitó, vuestra fe es vana; aún estáis en vuestros pecados.' }],
  },
  'Efesios 3:4-6': {
    cita: 'Efesios 3:4-6',
    versos: [
      { n: 4, texto: 'leyendo lo cual podéis entender cuál sea mi conocimiento en el misterio de Cristo,' },
      {
        n: 5,
        texto:
          'misterio que en otras generaciones no se dio a conocer a los hijos de los hombres, como ahora es revelado a sus santos apóstoles y profetas por el Espíritu:',
      },
      {
        n: 6,
        texto:
          'que los gentiles son coherederos y miembros del mismo cuerpo, y copartícipes de la promesa en Cristo Jesús por medio del evangelio,',
      },
    ],
  },
  'Mateo 28:19-20': {
    cita: 'Mateo 28:19-20',
    versos: [
      {
        n: 19,
        texto:
          'Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo;',
      },
      {
        n: 20,
        texto:
          'enseñándoles que guarden todas las cosas que os he mandado; y he aquí yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.',
      },
    ],
  },
  'Hechos 1:8': {
    cita: 'Hechos 1:8',
    versos: [
      {
        n: 8,
        texto:
          'pero recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos en Jerusalén, en toda Judea, en Samaria, y hasta lo último de la tierra.',
      },
    ],
  },
  'Filipenses 2:10-11': {
    cita: 'Filipenses 2:10-11',
    versos: [
      {
        n: 10,
        texto:
          'para que en el nombre de Jesús se doble toda rodilla de los que están en los cielos, y en la tierra, y debajo de la tierra;',
      },
      { n: 11, texto: 'y toda lengua confiese que Jesucristo es el Señor, para gloria de Dios Padre.' },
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
  'Apocalipsis 21:3': {
    cita: 'Apocalipsis 21:3',
    versos: [
      {
        n: 3,
        texto:
          'Y oí una gran voz del cielo que decía: He aquí el tabernáculo de Dios con los hombres, y él morará con ellos; y ellos serán su pueblo, y Dios mismo estará con ellos como su Dios.',
      },
    ],
  },
}

/**
 * Dos citas en recuadro no seguían la Reina-Valera 1960. Por decisión del usuario (18 de diciembre de 2026) se
 * muestran en RVR1960; «antes» guarda el texto viejo para que la prueba confirme que se cambió solo eso.
 */
export const CORRECCIONES_RVR1960: Record<string, { antes: string; ahora: string }> = {
  '1 Corintios 15:24,28': {
    antes:
      'Luego el fin, cuando entregue el reino al Dios y Padre, cuando haya suprimido todo dominio, toda autoridad y potencia. [...] Y cuando todas las cosas le estén sujetas, entonces también el Hijo mismo se sujetará al que le sujetó a él todas las cosas, para que Dios sea todo en todos.',
    ahora:
      'Luego el fin, cuando entregue el reino al Dios y Padre, cuando haya suprimido todo dominio, toda autoridad y potencia. [...] Pero luego que todas las cosas le estén sujetas, entonces también el Hijo mismo se sujetará al que le sujetó a él todas las cosas, para que Dios sea todo en todos.',
  },
  'Apocalipsis 21:1-3': {
    antes:
      'Y vi un cielo nuevo y una tierra nueva; porque el primer cielo y la primera tierra pasaron, y el mar ya no existía más. Y yo Juan vi la santa ciudad, la nueva Jerusalén, descender del cielo, de Dios, dispuesta como una esposa ataviada para su marido. Y oí una gran voz del cielo que decía: He aquí el tabernáculo de Dios con los hombres, y él morará con ellos; y ellos serán su pueblo, y Dios mismo estará con ellos como su Dios.',
    ahora:
      'Vi un cielo nuevo y una tierra nueva; porque el primer cielo y la primera tierra pasaron, y el mar ya no existía más. Y yo Juan vi la santa ciudad, la nueva Jerusalén, descender del cielo, de Dios, dispuesta como una esposa ataviada para su marido. Y oí una gran voz del cielo que decía: He aquí el tabernáculo de Dios con los hombres, y él morará con ellos; y ellos serán su pueblo, y Dios mismo estará con ellos como su Dios.',
  },
}

/**
 * La carta de las edades: una línea de 18 columnas. Las dos primeras son la eternidad antes de la creación;
 * luego cada dispensación ocupa dos columnas en el orden de la página (Inocencia, en el Edén, empieza en la
 * línea 3) y las dos últimas siguen al Reino. Cada fase se extiende sobre los períodos que su texto describe;
 * la encarnación es un punto, el centro de la historia según su propio texto.
 */
export const COLUMNAS_CARTA = 18
export const INICIO_DISPENSACIONES = 3

export type TramoFase = { id: string; desde: number; hasta: number } | { id: string; punto: number }

export const TRAMOS_FASES: TramoFase[] = [
  { id: 'fase-1', desde: 1, hasta: 3 },
  { id: 'fase-2', desde: 3, hasta: 5 },
  { id: 'fase-3', desde: 5, hasta: 13 },
  { id: 'fase-4', punto: 13 },
  { id: 'fase-5', desde: 13, hasta: 15 },
  { id: 'fase-6', desde: 15, hasta: 19 },
]
