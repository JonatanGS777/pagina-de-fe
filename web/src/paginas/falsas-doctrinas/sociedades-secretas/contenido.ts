/*
 * Texto de la página Sociedades secretas, copiado tal cual de la página original
 * (page/Falsas Doctrinas/sociedades-secretas.html), sin añadir ni cambiar nada.
 * Lo único nuevo son las fechas de cada sociedad como números (desde, hasta),
 * sacadas de su propio texto, para dibujar la línea del tiempo.
 */

export interface Sociedad {
  id: string
  nombre: string
  /** Año en que la línea la coloca; para un siglo, su comienzo. */
  desde: number
  /** Fin del tramo: disolución (Illuminati) o fin del siglo (rosacruces). */
  hasta: number | null
  /** Cómo se muestra la fecha. */
  fecha: string
  parrafos: string[]
}

export interface Versiculo {
  texto: string
  cita: string
}

export interface Referencia {
  titulo: string
  texto: string
  url: string
  enlace: string
}

export const TITULO = 'Sociedades secretas'
export const INTRODUCCION =
  'Las sociedades secretas han existido a lo largo de la historia, operando en las sombras de la civilización y despertando curiosidad, temor y fascinación. Este expediente reúne las organizaciones más conocidas, sus símbolos, rituales y supuestas influencias, siempre a la luz del principio bíblico: "todo lo que está oculto saldrá a la luz" (Lucas 8:17).'

export const LUCAS: Versiculo = {
  texto:
    '"No hay nada encubierto que no haya de ser manifestado; ni oculto, que no haya de saberse. Por tanto, todo lo que habéis dicho en tinieblas, a la luz se oirá; y lo que habéis hablado al oído en los aposentos, se proclamará en las azoteas."',
  cita: 'Lucas 12:2-3',
}

export const QUE_SON = {
  titulo: '¿Qué son las sociedades secretas?',
  parrafos: [
    'Las sociedades secretas son organizaciones que operan con un alto grado de secretismo, cuyos miembros juran mantener confidencialidad sobre actividades, rituales y conocimientos internos. Históricamente, estas organizaciones han atraído a personas influyentes en política, finanzas, ciencia y cultura.',
    'Muchas sociedades secretas tienen estructuras jerárquicas, con diferentes niveles de iniciación donde cada nivel superior revela más secretos de la organización. Los miembros generalmente comparten ideologías, objetivos o conocimientos esotéricos que son ocultados al público en general.',
  ],
}

export const SUJETOS_TITULO = 'Sujetos de investigación'

export const SOCIEDADES: Sociedad[] = [
  {
    id: 'illuminati',
    nombre: 'Illuminati',
    desde: 1776,
    hasta: 1787,
    fecha: '1776',
    parrafos: [
      'Fundada en 1776 por Adam Weishaupt en Baviera, esta organización se creó inicialmente para oponerse a la superstición, el oscurantismo religioso y la influencia de la Iglesia en la vida pública. Aunque fue oficialmente disuelta en 1787, muchos teóricos de la conspiración creen que continúa operando en secreto, controlando gobiernos y finanzas mundiales.',
      'Se han convertido en un símbolo central en teorías que sugieren la existencia de un "nuevo orden mundial" controlado por élites globales.',
    ],
  },
  {
    id: 'francmasoneria',
    nombre: 'Francmasonería',
    desde: 1717,
    hasta: null,
    fecha: '1717',
    parrafos: [
      'Una de las sociedades fraternales más antiguas y grandes del mundo, con orígenes que se remontan a los gremios medievales de constructores. La masonería moderna surgió en 1717 con la fundación de la Gran Logia de Londres.',
      'Aunque se describe a sí misma como una fraternidad dedicada al mejoramiento personal y valores morales, sus rituales secretos y simbolismo han generado numerosas teorías sobre su verdadera naturaleza e influencia en acontecimientos históricos.',
    ],
  },
  {
    id: 'skull-and-bones',
    nombre: 'Skull and Bones',
    desde: 1832,
    hasta: null,
    fecha: '1832',
    parrafos: [
      'Sociedad secreta fundada en 1832 en la Universidad de Yale. Solo admite 15 nuevos miembros cada año entre los estudiantes más destacados. Muchos de sus miembros han alcanzado posiciones de gran influencia, incluyendo presidentes de Estados Unidos como George W. Bush y su padre George H.W. Bush.',
      'Sus rituales, que supuestamente incluyen elementos macabros y juramentos de lealtad, han sido objeto de especulación durante décadas.',
    ],
  },
  {
    id: 'priorato-de-sion',
    nombre: 'El Priorato de Sión',
    desde: 1099,
    hasta: null,
    fecha: '1099',
    parrafos: [
      'Popularizada por el libro "El Código Da Vinci", esta supuesta sociedad secreta habría sido fundada en 1099 con el objetivo de preservar la línea sanguínea de Jesucristo y María Magdalena. Aunque documentos históricos mencionan su existencia, muchos historiadores consideran que estos registros son falsificaciones creadas en el siglo XX.',
    ],
  },
  {
    id: 'rosacruces',
    nombre: 'Los rosacruces',
    desde: 1600,
    hasta: 1700,
    fecha: 'siglo XVII',
    parrafos: [
      'Orden mística que surgió en Europa en el siglo XVII, aunque sus seguidores afirman que sus orígenes se remontan al antiguo Egipto. Se centran en el estudio de verdades esotéricas, alquimia, misticismo y filosofías herméticas.',
      'Su símbolo es una rosa sobre una cruz, que representa la unión entre lo material y lo espiritual.',
    ],
  },
  {
    id: 'bilderberg',
    nombre: 'Grupo Bilderberg',
    desde: 1954,
    hasta: null,
    fecha: '1954',
    parrafos: [
      'Una conferencia anual fundada en 1954 que reúne aproximadamente a 150 líderes políticos, empresariales y académicos de Europa y Norteamérica. Aunque no es una sociedad secreta tradicional, sus reuniones a puerta cerrada y la ausencia de comunicados oficiales detallados han alimentado teorías sobre su influencia en políticas globales.',
    ],
  },
]

export const INFLUENCIA = {
  titulo: 'Patrones de influencia',
  intro:
    'Las sociedades secretas se asocian frecuentemente con teorías de conspiración que sugieren su control sobre gobiernos, economías mundiales, medios de comunicación y eventos históricos significativos. Algunas teorías proponen que estas organizaciones trabajan conjuntamente para establecer un gobierno mundial único o "nuevo orden mundial".',
  antesDeLaLista: 'Entre las supuestas influencias atribuidas a estas organizaciones están:',
  lista: [
    'Control de sistemas bancarios y monetarios internacionales',
    'Manipulación de elecciones y gobiernos',
    'Orquestación de conflictos armados para beneficio económico',
    'Ocultamiento de conocimientos avanzados y tecnologías',
    'Infiltración en instituciones religiosas, educativas y culturales',
  ],
  nota: 'Es importante notar que muchas de estas teorías carecen de evidencia sustancial y son rechazadas por la mayoría de historiadores y académicos.',
}

export const SIMBOLOGIA = {
  titulo: 'Simbología y ritual',
  intro:
    'El simbolismo juega un papel crucial en las sociedades secretas, sirviendo como medio de comunicación, identificación entre miembros y transmisión de conocimientos esotéricos. Símbolos catalogados en este expediente:',
  simbolos: [
    'El ojo que todo lo ve',
    'Compás y escuadra masónicos',
    'Rosa y cruz rosacruz',
    'Calavera y huesos cruzados',
    'Pirámides y obeliscos',
    'El búho (Bohemian Grove)',
    'Pentagramas y hexagramas',
  ],
  rituales:
    'Los rituales suelen incluir ceremonias de iniciación, juramentos de secretismo y la transmisión gradual de conocimientos reservados solo para miembros según su rango en la organización.',
}

export const BIBLICA = {
  titulo: 'Perspectiva bíblica',
  intro:
    'Desde una perspectiva cristiana, es importante analizar el fenómeno de las sociedades secretas a la luz de las Escrituras. La Biblia enfatiza conceptos como la transparencia, la luz y la verdad que contrastan con el secretismo y el ocultismo.',
  antesDeLaLista: 'Algunos pasajes bíblicos relevantes:',
  versiculos: [
    { texto: 'Yo no he hablado en secreto, en un lugar oscuro de la tierra', cita: 'Isaías 45:19' },
    { texto: 'No os unáis en yugo desigual con los incrédulos', cita: '2 Corintios 6:14' },
    { texto: 'Todo aquel que hace lo malo, aborrece la luz y no viene a la luz', cita: 'Juan 3:20' },
    { texto: 'Examinadlo todo; retened lo bueno', cita: '1 Tesalonicenses 5:21' },
  ] as Versiculo[],
  cierre:
    'Como creyentes, estamos llamados a discernir y evaluar todas las cosas a la luz de las Escrituras, recordando que nuestra lealtad suprema debe ser a Cristo por encima de cualquier juramento o afiliación terrenal.',
}

export const NOTA = {
  titulo: 'Nota del archivista',
  texto:
    'La información presentada en este expediente tiene fines educativos e informativos. No respaldamos ni rechazamos las teorías presentadas y reconocemos que muchas afirmaciones sobre sociedades secretas son objeto de debate entre historiadores y académicos. Invitamos a los lectores a formar sus propias conclusiones basadas en una investigación personal y pensamiento crítico, siempre con un fundamento sólido en la Palabra de Dios.',
}

export const REFERENCIAS = {
  titulo: 'Referencias externas',
  nota: 'Recursos citados en este expediente para quienes deseen profundizar. Su inclusión no implica respaldo a su contenido, pues provienen de portales de teorías de conspiración y no han sido verificados académicamente.',
  lista: [
    {
      titulo: 'Mente Alternativa',
      texto:
        'Portal dedicado a temas de conspiración, sociedades secretas y conocimiento alternativo. Ofrece artículos, investigaciones y documentación sobre diversas teorías.',
      url: 'https://www.mentealternativa.com',
      enlace: 'Visitar sitio',
    },
    {
      titulo: 'Nuevo Desorden Mundial',
      texto:
        'Sitio web que explora teorías sobre el nuevo orden mundial, élites globales y su supuesta influencia en acontecimientos mundiales.',
      url: 'https://nuevodesordenmundial.com/home',
      enlace: 'Visitar sitio',
    },
    {
      titulo: 'Líneas de sangre Illuminati',
      texto:
        'Artículo que examina las teorías sobre las supuestas 13 líneas de sangre que conformarían la élite Illuminati y su influencia en la historia.',
      url: 'https://www.mentealternativa.com/lineas-sangre-illuminati/',
      enlace: 'Leer artículo',
    },
    {
      titulo: 'Deep State Mapping Project',
      texto:
        'Proyecto que busca "mapear" las conexiones entre élites, corporaciones, organizaciones y eventos históricos a través de diagramas visuales.',
      url: 'https://deepstatemappingproject.com/',
      enlace: 'Explorar mapas',
    },
    {
      titulo: 'The Babylon Matrix',
      texto:
        'Wiki sobre teorías de conspiración que incluye información sobre la supuesta "nobleza negra" y su relación con acontecimientos como el 11-S.',
      url: 'https://www.thebabylonmatrix.com/index.php?title=911:Black_nobility',
      enlace: 'Visitar wiki',
    },
    {
      titulo: 'Biblioteca Pléyades',
      texto:
        'Menú general de Biblioteca Pléyades, categoría "Sociopolítica": índice de artículos sobre élites globales, sociedades secretas, nuevo orden mundial y teorías de control mundial.',
      url: 'https://www.bibliotecapleyades.net/esp_tema.htm#Sociopolitics',
      enlace: 'Visitar portal',
    },
  ] as Referencia[],
}
