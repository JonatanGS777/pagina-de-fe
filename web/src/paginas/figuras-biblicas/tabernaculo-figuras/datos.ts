// Datos del tabernáculo. Las estaciones son el texto de la página; el campamento (Números 2 y 3)
// y los nombres de las cubiertas (Éxodo 26) se añadieron en el rediseño.

export type IdEstacion =
  'puerta' | 'altar' | 'fuente' | 'tienda' | 'lugar-santo' | 'candelero' | 'mesa' | 'incienso' | 'velo' | 'arca'

export interface Estacion {
  id: IdEstacion
  titulo: string
  referencia: string
  descripcion: string
  lectura: string
  imagen: string
  alt: string
  lamina: string
  enlaces3d: { href: string; texto: string }[]
  /** Dónde se detiene el sacerdote en la vista lateral. */
  x: number
}

/** En el orden en que el sacerdote avanza: de la puerta del atrio al arca. */
export const ESTACIONES: Estacion[] = [
  {
    id: 'puerta',
    titulo: 'El atrio y su puerta',
    referencia: 'Éxodo 27:9–19; 38:9–20',
    descripcion:
      'El recinto medía 100 codos de largo por 50 de ancho y estaba cercado con cortinas de lino de 5 codos de alto. Al oriente, una cortina de 20 codos tejida en azul, púrpura, carmesí y lino fino formaba la única entrada, sostenida por cuatro columnas.',
    lectura:
      'La entrada única ayuda a contemplar la afirmación de Jesús: «Yo soy la puerta» y «nadie viene al Padre sino por mí». La relación es cristológica y temática; Éxodo no asigna un significado independiente a cada color o columna.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-court-gate-plate.webp',
    alt: 'Reconstrucción del atrio y la puerta oriental del tabernáculo',
    lamina: 'Atrio y acceso',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=puerta-atrio', texto: 'Ver la puerta en 3D' }],
    x: 150,
  },
  {
    id: 'altar',
    titulo: 'El altar del holocausto',
    referencia: 'Éxodo 27:1–8; Levítico 1; Hebreos 10:1–14',
    descripcion:
      'Era una estructura cuadrada de madera de acacia revestida de bronce, de 5 × 5 × 3 codos. Tenía cuernos en sus cuatro esquinas, un enrejado de bronce, argollas y varas para transportarlo. Allí se presentaban los sacrificios prescritos.',
    lectura:
      'Los sacrificios mostraban la gravedad del pecado y la necesidad de expiación. Hebreos contrasta esas ofrendas repetidas con la entrega única y suficiente de Cristo, que perfecciona para siempre a los santificados.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-altar-plate.webp',
    alt: 'Reconstrucción del altar de bronce del tabernáculo',
    lamina: 'Atrio',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=altar', texto: 'Ver el altar en 3D' }],
    x: 330,
  },
  {
    id: 'fuente',
    titulo: 'La fuente de bronce',
    referencia: 'Éxodo 30:17–21; 38:8',
    descripcion:
      'La fuente y su base eran de bronce y estaban situadas entre el altar y la entrada de la tienda. Aarón y sus hijos debían lavar allí sus manos y pies antes de ministrar. Éxodo no ofrece dimensiones ni una forma decorativa precisa.',
    lectura:
      'Su función expresa la necesidad de limpieza para el servicio. El Nuevo Testamento habla del lavamiento de la regeneración y de la purificación por la Palabra; esas conexiones son temáticas y no convierten la fuente en una descripción directa del bautismo.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-basin-plate.webp',
    alt: 'Reconstrucción de la fuente de bronce del tabernáculo',
    lamina: 'Atrio',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=fuente', texto: 'Ver la fuente en 3D' }],
    x: 560,
  },
  {
    id: 'tienda',
    titulo: 'La tienda y sus cubiertas',
    referencia: 'Éxodo 26:1–30; 36:8–34',
    descripcion:
      'La tienda combinaba cortinas interiores de lino con querubines, una cubierta de pelo de cabra, pieles de carnero teñidas de rojo y una cubierta exterior cuyo material exacto es discutido. Cuarenta y ocho tablas de acacia revestidas de oro descansaban sobre basas de plata.',
    lectura:
      'El tema central es la presencia de Dios en medio de su pueblo. Juan 1:14 afirma que el Verbo «habitó» entre nosotros usando el lenguaje de poner una tienda. No es necesario convertir cada cubierta o material en un símbolo independiente de Cristo.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-coverings-plate.webp',
    alt: 'Reconstrucción visual de la tienda y sus cubiertas',
    lamina: 'Estructura portátil',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=tienda', texto: 'Ver la tienda en 3D' }],
    x: 760,
  },
  {
    id: 'lugar-santo',
    titulo: 'El lugar santo',
    referencia: 'Éxodo 26:33–35; Hebreos 9:2, 6',
    descripcion:
      'La primera cámara de la tienda ocupaba 20 × 10 codos. Allí se situaban el candelero al sur, la mesa al norte y el altar del incienso delante del velo. Los sacerdotes entraban regularmente para cumplir su servicio.',
    lectura:
      'Hebreos usa la disposición del santuario para explicar que el acceso pleno todavía no se había manifestado bajo el primer pacto. La luz, el pan y el incienso preparan temas que el Nuevo Testamento desarrolla en Cristo y en la adoración de su pueblo.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-holy-place-plate.webp',
    alt: 'Reconstrucción orientativa del lugar santo del tabernáculo',
    lamina: 'Vista orientativa',
    enlaces3d: [
      { href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=lugar-santo', texto: 'Ver el lugar santo en 3D' },
    ],
    x: 860,
  },
  {
    id: 'candelero',
    titulo: 'El candelero de oro',
    referencia: 'Éxodo 25:31–40; Levítico 24:1–4',
    descripcion:
      'Fue labrado a martillo de un talento de oro puro. Una caña central y seis brazos sostenían siete lámparas, con copas semejantes a flores de almendro, cálices y flores integrados en una sola pieza.',
    lectura:
      'Jesús se presenta como la luz del mundo y Apocalipsis emplea candelabros para representar iglesias. Estas conexiones sostienen una lectura sobre testimonio y presencia, pero no asignan un significado oculto a cada copa, cáliz o brazo.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-lampstand-plate.webp',
    alt: 'Reconstrucción del candelero de oro de siete lámparas',
    lamina: 'Lugar santo',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=candelero', texto: 'Ver el candelero en 3D' }],
    x: 930,
  },
  {
    id: 'mesa',
    titulo: 'La mesa de los panes',
    referencia: 'Éxodo 25:23–30; Levítico 24:5–9',
    descripcion:
      'La mesa medía 2 × 1 × 1,5 codos y era de acacia revestida de oro. Tenía moldura, reborde, argollas y varas, además de utensilios de oro. Cada sábado se colocaban doce panes en dos grupos de seis delante del Señor.',
    lectura:
      'El pan expresa provisión, pacto y comunión delante de Dios. Jesús se presenta como el pan de vida que da vida al mundo. El número de panes corresponde a Israel; identificarlo directamente con los apóstoles sería una aplicación posterior.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-table-plate.webp',
    alt: 'Reconstrucción de la mesa con doce panes de la Presencia',
    lamina: 'Lugar santo',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=mesa', texto: 'Ver la mesa en 3D' }],
    x: 1010,
  },
  {
    id: 'incienso',
    titulo: 'El altar del incienso',
    referencia: 'Éxodo 30:1–10; Salmo 141:2; Apocalipsis 5:8; 8:3–4',
    descripcion:
      'Este altar de acacia revestida de oro medía 1 × 1 × 2 codos. Tenía cuernos, moldura, argollas y varas. Aarón quemaba incienso aromático cada mañana y cada tarde y, una vez al año, hacía expiación sobre sus cuernos.',
    lectura:
      'Los Salmos y Apocalipsis relacionan el incienso con las oraciones del pueblo de Dios. Hebreos presenta a Cristo intercediendo siempre por quienes se acercan a Dios por medio de él; oración e intercesión convergen sin confundirse.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-incense-altar-plate.webp',
    alt: 'Reconstrucción del altar de oro para el incienso',
    lamina: 'Lugar santo',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=incensario', texto: 'Ver el altar en 3D' }],
    x: 1110,
  },
  {
    id: 'velo',
    titulo: 'El velo',
    referencia: 'Éxodo 26:31–33; Mateo 27:50–51; Hebreos 10:19–22',
    descripcion:
      'La cortina de azul, púrpura, carmesí y lino fino llevaba querubines bordados. Colgaba de ganchos de oro sobre cuatro columnas de acacia revestidas de oro, asentadas en basas de plata, y separaba los dos espacios de la tienda.',
    lectura:
      'El velo hacía visible la separación del lugar santísimo. Su rasgadura al morir Jesús y la enseñanza de Hebreos anuncian un camino nuevo y vivo a la presencia de Dios por medio de la obra de Cristo.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-veil-plate.webp',
    alt: 'Reconstrucción del velo interior sostenido por cuatro columnas',
    lamina: 'Umbral interior',
    enlaces3d: [{ href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=velo', texto: 'Ver el velo en 3D' }],
    x: 1160,
  },
  {
    id: 'arca',
    titulo: 'El arca y el propiciatorio',
    referencia: 'Éxodo 25:10–22; 26:33–34; Levítico 16; Hebreos 9:3–5',
    descripcion:
      'El arca era un cofre de acacia revestido de oro, de 2,5 × 1,5 × 1,5 codos, con argollas y varas. El propiciatorio de oro puro llevaba dos querubines que extendían sus alas sobre la cubierta. Allí Dios prometió encontrarse con Moisés.',
    lectura:
      'El sumo sacerdote entraba una vez al año con sangre para hacer expiación. Hebreos dirige esa escena al ministerio definitivo de Cristo, y Romanos 3:25 emplea lenguaje de expiación relacionado con el lugar de misericordia.',
    imagen: '/page/Figuras Bíblicas/images/tabernacle-ark-plate.webp',
    alt: 'Reconstrucción del arca del pacto y el propiciatorio',
    lamina: 'Lugar santísimo',
    enlaces3d: [
      { href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=arca', texto: 'Ver el arca en 3D' },
      { href: '/page/Figuras Bíblicas/tabernaculo-3d.html?part=propiciatorio', texto: 'Ver el propiciatorio' },
    ],
    x: 1250,
  },
]

export interface Cubierta {
  nombre: string
  detalle: string
  referencia: string
  color: string
}

/** Las cuatro capas de la tienda, de adentro hacia afuera. */
export const CUBIERTAS: Cubierta[] = [
  {
    nombre: 'Cortinas de lino',
    detalle: 'Lino torcido, azul, púrpura y carmesí, con querubines',
    referencia: 'Éxodo 26:1',
    color: '#4a6fa5',
  },
  {
    nombre: 'Pelo de cabra',
    detalle: 'Once cortinas tejidas con pelo de cabra',
    referencia: 'Éxodo 26:7',
    color: '#3a3330',
  },
  {
    nombre: 'Pieles de carnero',
    detalle: 'Pieles de carnero teñidas de rojo',
    referencia: 'Éxodo 26:14',
    color: '#9c3b2e',
  },
  {
    nombre: 'Cubierta exterior',
    detalle: 'Su material exacto es discutido',
    referencia: 'Éxodo 26:14',
    color: '#b89f74',
  },
]

export type Lado = 'oriente' | 'sur' | 'occidente' | 'norte'

export interface Campamento {
  lado: Lado
  estandarte: string
  tribus: string[]
  referencia: string
}

/** Números 2: cuatro campamentos de tres tribus alrededor del tabernáculo. */
export const CAMPAMENTOS: Campamento[] = [
  { lado: 'oriente', estandarte: 'Judá', tribus: ['Judá', 'Isacar', 'Zabulón'], referencia: 'Números 2:3-9' },
  { lado: 'sur', estandarte: 'Rubén', tribus: ['Rubén', 'Simeón', 'Gad'], referencia: 'Números 2:10-16' },
  { lado: 'occidente', estandarte: 'Efraín', tribus: ['Efraín', 'Manasés', 'Benjamín'], referencia: 'Números 2:18-24' },
  { lado: 'norte', estandarte: 'Dan', tribus: ['Dan', 'Aser', 'Neftalí'], referencia: 'Números 2:25-31' },
]

/** Números 3: los levitas acampaban entre las tribus y el tabernáculo. */
export const LEVITAS: { lado: Lado; nombre: string; referencia: string }[] = [
  { lado: 'oriente', nombre: 'Moisés, Aarón y sus hijos', referencia: 'Números 3:38' },
  { lado: 'sur', nombre: 'Coatitas', referencia: 'Números 3:29' },
  { lado: 'occidente', nombre: 'Gersonitas', referencia: 'Números 3:23' },
  { lado: 'norte', nombre: 'Meraritas', referencia: 'Números 3:35' },
]

export interface Lectura {
  tema: string
  titulo: string
  texto: string
  referencia: string
}

export const LECTURAS: Lectura[] = [
  {
    tema: 'Modelo',
    titulo: 'Figura y sombra',
    texto:
      'El santuario terrenal fue levantado según un modelo mostrado a Moisés. Hebreos lo presenta como copia y sombra que orienta hacia el santuario verdadero y el ministerio superior de Cristo.',
    referencia: 'Éxodo 25:9, 40; Hebreos 8:1–5; 9:23–24',
  },
  {
    tema: 'Presencia',
    titulo: 'Dios con nosotros',
    texto:
      'El propósito del tabernáculo era la presencia de Dios en medio de Israel. Juan anuncia que el Verbo se hizo carne y puso su morada entre nosotros.',
    referencia: 'Éxodo 25:8; Juan 1:14',
  },
  {
    tema: 'Sacrificio',
    titulo: 'Una ofrenda suficiente',
    texto:
      'Los sacrificios repetidos no podían perfeccionar definitivamente la conciencia. Cristo entró una vez para siempre y obtuvo redención eterna mediante su propia sangre.',
    referencia: 'Hebreos 9:11–14; 10:10–14',
  },
  {
    tema: 'Sacerdocio',
    titulo: 'Acceso confiado',
    texto:
      'Jesús es el gran sumo sacerdote que atravesó los cielos. Por su sangre, los creyentes reciben libertad para acercarse al trono de la gracia y entrar por el camino nuevo y vivo.',
    referencia: 'Hebreos 4:14–16; 10:19–22',
  },
  {
    tema: 'Servicio',
    titulo: 'Luz, pan y oración',
    texto:
      'El mobiliario del lugar santo reúne temas que el Nuevo Testamento desarrolla: Cristo como luz y pan de vida, y el incienso como imagen de las oraciones del pueblo de Dios.',
    referencia: 'Juan 6:35; 8:12; Apocalipsis 5:8',
  },
  {
    tema: 'Consumación',
    titulo: 'La morada definitiva',
    texto:
      'La historia culmina cuando la morada de Dios está con la humanidad redimida. Ya no hay santuario separado: el Señor y el Cordero son su templo.',
    referencia: 'Apocalipsis 21:3, 22–23',
  },
]
