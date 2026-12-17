// Datos del templo: los nueve elementos (texto de la página) y su lugar en el plano.

export type IdElemento =
  'court-inner' | 'altar' | 'sea' | 'pillars' | 'hekal' | 'menorot' | 'table' | 'incense' | 'debir'

export interface Elemento {
  id: IdElemento
  titulo: string
  referencia: string
  descripcion: string
  lectura: string
  imagen: string
  alt: string
  /** Rótulo de la lámina: interior, exterior o atrios. */
  lamina: string
  enlace3d: string
  /** Dónde se para el caminante en el plano. */
  punto: [number, number]
}

/** En el orden en que se camina: del atrio al lugar santísimo. */
export const ELEMENTOS: Elemento[] = [
  {
    id: 'court-inner',
    titulo: 'El atrio',
    referencia: '1 Reyes 6:36; 7:12; 2 Crónicas 4:9',
    descripcion:
      'Los relatos distinguen un atrio interior, construido con tres hileras de piedra labrada y una de vigas de cedro, y un atrio grande alrededor del conjunto. Allí se encontraban el altar, el Mar de bronce y las fuentes. Sus dimensiones completas no se especifican para el templo de Salomón.',
    lectura:
      'El atrio sitúa el culto dentro de la vida pública del pueblo: reunión, sacrificio y oración. No existe una equivalencia bíblica explícita entre cada zona del atrio y una etapa espiritual, por lo que esa aplicación debe presentarse como meditación y no como interpretación obligatoria.',
    imagen: '/page/Figuras Bíblicas/images/atrio.webp',
    alt: 'Reconstrucción visual de los atrios del templo',
    lamina: 'Los atrios',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=court-inner',
    punto: [80, 140],
  },
  {
    id: 'altar',
    titulo: 'Altar de los holocaustos',
    referencia: '2 Crónicas 4:1; Hebreos 10:1–14',
    descripcion:
      'El altar de bronce medía 20 × 20 codos y 10 codos de alto. Crónicas no describe en este pasaje cuernos, rampa ni orientación; esos detalles del modelo son reconstrucciones comparativas y deben reconocerse como tales.',
    lectura:
      'El sistema sacrificial mostraba la gravedad del pecado y la necesidad de expiación. Hebreos contrasta sus ofrendas repetidas con el sacrificio único y suficiente de Cristo, sin exigir un significado separado para cada detalle arquitectónico.',
    imagen: '/page/Figuras Bíblicas/images/altar-holocaustos-plate.webp',
    alt: 'Reconstrucción visual del altar de los holocaustos',
    lamina: 'Exterior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=altar',
    punto: [170, 250],
  },
  {
    id: 'sea',
    titulo: 'El Mar de bronce',
    referencia: '1 Reyes 7:23–26; 2 Crónicas 4:2–6',
    descripcion:
      'La gran pila circular medía 10 codos de diámetro y 5 de alto. Descansaba sobre doce bueyes orientados hacia los cuatro puntos cardinales y servía para el lavamiento de los sacerdotes. Reyes y Crónicas conservan cifras distintas sobre su capacidad.',
    lectura:
      'Su función subraya la necesidad de limpieza para el servicio sacerdotal. Puede relacionarse temáticamente con la purificación que Dios concede, pero el texto no identifica expresamente los doce bueyes con las doce tribus ni convierte el Mar en una figura directa del bautismo.',
    imagen: '/page/Figuras Bíblicas/images/mar-bronce-plate.webp',
    alt: 'Reconstrucción visual del Mar de bronce',
    lamina: 'Exterior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=sea',
    punto: [205, 385],
  },
  {
    id: 'pillars',
    titulo: 'Columnas Jaquín y Boaz',
    referencia: '1 Reyes 7:15–22, 41–42; 2 Crónicas 3:15–17',
    descripcion:
      'Dos columnas de bronce se alzaban delante del pórtico. Sus capiteles incluían redes, cadenas, granadas y formas de lirio. La columna del sur fue llamada Jaquín (tradicionalmente, «Él establece») y la del norte, Boaz («En él hay fuerza»).',
    lectura:
      'Sus nombres permiten contemplar la estabilidad y la fuerza que proceden de Dios. La Escritura no las presenta como un código de «dos pilares de la fe»; esa formulación es una aplicación homilética posterior.',
    imagen: '/page/Figuras Bíblicas/images/columnas-plate.webp',
    alt: 'Columnas Jaquín y Boaz',
    lamina: 'Exterior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=pillars',
    punto: [258, 250],
  },
  {
    id: 'hekal',
    titulo: 'El lugar santo (Hekal)',
    referencia: '1 Reyes 6:17–18; 7:48–49; 2 Crónicas 4:7–8',
    descripcion:
      'La primera cámara interior tenía 40 codos de largo. Sus revestimientos de cedro estaban tallados con flores y frutos, y el interior fue cubierto de oro. Allí estaban el altar de oro, los candelabros y las mesas vinculadas al pan de la Presencia.',
    lectura:
      'La luz, el pan y el incienso forman temas que el Nuevo Testamento relaciona con Cristo y con la oración del pueblo de Dios. La conexión es temática; el texto no asigna automáticamente un significado independiente a cada medida o adorno.',
    imagen: '/page/Figuras Bíblicas/images/lugar-santo-plate.webp',
    alt: 'Reconstrucción visual del lugar santo del templo',
    lamina: 'Interior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=hekal',
    punto: [410, 250],
  },
  {
    id: 'menorot',
    titulo: 'Los diez candelabros de oro',
    referencia: '1 Reyes 7:49; 2 Crónicas 4:7, 20',
    descripcion:
      'Salomón hizo diez candelabros de oro y los colocó en el Hekal, cinco al sur y cinco al norte. Los relatos del templo no repiten para estas piezas la forma detallada de la menorá del tabernáculo; representarlas con siete brazos es una reconstrucción basada en continuidad cultual.',
    lectura:
      'La luz del santuario conduce temáticamente a Cristo, quien se presenta como la luz del mundo. La asociación automática de sus brazos con días, iglesias o «manifestaciones del Espíritu» no procede de los relatos de Reyes y Crónicas.',
    imagen: '/page/Figuras Bíblicas/images/menora-plate.webp',
    alt: 'Reconstrucción visual de los candelabros de oro',
    lamina: 'Interior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=menorot',
    punto: [380, 214],
  },
  {
    id: 'table',
    titulo: 'Mesas para el pan de la Presencia',
    referencia: '1 Reyes 7:48; 2 Crónicas 4:8, 19',
    descripcion:
      'Reyes menciona «la mesa» de oro sobre la cual estaba el pan de la Presencia, mientras Crónicas habla de diez mesas. Los relatos no atribuyen a las mesas del templo las dimensiones, argollas y varas especificadas para la mesa portátil del tabernáculo.',
    lectura:
      'El pan expresa la provisión y la comunión pactal de Dios con su pueblo. Juan 6 presenta a Cristo como el pan de vida; relacionar los panes con los apóstoles, en cambio, no es una conexión establecida por el texto.',
    imagen: '/page/Figuras Bíblicas/images/mesa-pan-plate.webp',
    alt: 'Reconstrucción visual de una mesa para el pan de la Presencia',
    lamina: 'Interior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=table',
    punto: [440, 272],
  },
  {
    id: 'incense',
    titulo: 'Altar del incienso',
    referencia: '1 Reyes 6:20–22; 7:48; Apocalipsis 5:8; 8:3–4',
    descripcion:
      'El altar asociado al Debir estaba revestido de oro y formaba parte del mobiliario interior. Reyes no proporciona para este altar las dimensiones, argollas ni varas del altar portátil descrito en Éxodo.',
    lectura:
      'Apocalipsis relaciona explícitamente el incienso con las oraciones de los santos. Hebreos presenta la intercesión permanente de Cristo; esa verdad debe distinguirse de afirmar que la oración, por sí sola, es el medio de acceso a Dios.',
    imagen: '/page/Figuras Bíblicas/images/altar-incienso-plate.jpg',
    alt: 'Reconstrucción visual del altar del incienso',
    lamina: 'Interior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=incense',
    punto: [498, 250],
  },
  {
    id: 'debir',
    titulo: 'El lugar santísimo (Debir)',
    referencia: '1 Reyes 6:16, 20–28; 2 Crónicas 3:8–14',
    descripcion:
      'La cámara interior medía 20 codos por lado. Contenía el arca del pacto y dos grandes querubines de madera revestida de oro. Una división de cedro y un velo separaban este espacio del Hekal.',
    lectura:
      'El acceso restringido expresaba la santidad divina. La rasgadura del velo en la muerte de Jesús y Hebreos 10:19–22 anuncian entrada confiada a Dios por medio de Cristo, nuestro sumo sacerdote.',
    imagen: '/page/Figuras Bíblicas/images/lugar-santisimo-plate.webp',
    alt: 'Reconstrucción visual del lugar santísimo del templo',
    lamina: 'Interior',
    enlace3d: '/page/Figuras Bíblicas/temple-3d.html?part=debir',
    punto: [560, 250],
  },
]

export type Enfoque = 'debir' | 'todo' | 'velo' | 'conjunto' | 'hekal' | 'luz'

export interface Lectura {
  tema: string
  titulo: string
  texto: string
  referencia: string
  /** Qué se ilumina en el plano al leerla. */
  enfoque: Enfoque
}

export const LECTURAS: Lectura[] = [
  {
    tema: 'Presencia',
    titulo: 'Dios habita con su pueblo',
    texto:
      'El templo estaba asociado al nombre del Señor, aunque Salomón confesó que los cielos no pueden contenerlo. La historia bíblica culmina con la morada de Dios entre los redimidos.',
    referencia: '1 Reyes 8:27–30; Apocalipsis 21:3',
    enfoque: 'debir',
  },
  {
    tema: 'Cristo',
    titulo: 'Jesús, el verdadero templo',
    texto:
      'Jesús identifica el templo con su propio cuerpo. En su muerte y resurrección, la presencia y el encuentro con Dios se concentran definitivamente en él.',
    referencia: 'Juan 2:19–22',
    enfoque: 'todo',
  },
  {
    tema: 'Acceso',
    titulo: 'Un camino abierto',
    texto:
      'El velo marcaba separación. Su rasgadura y la enseñanza de Hebreos anuncian acceso confiado al Padre por la sangre y el sacerdocio de Cristo.',
    referencia: 'Mateo 27:50–51; Hebreos 10:19–22',
    enfoque: 'velo',
  },
  {
    tema: 'Iglesia',
    titulo: 'Una casa espiritual',
    texto:
      'Los creyentes, unidos a Cristo, son edificados como morada de Dios por el Espíritu. La santidad y la unidad pertenecen a la identidad del pueblo entero.',
    referencia: '1 Corintios 3:16–17; Efesios 2:19–22',
    enfoque: 'conjunto',
  },
  {
    tema: 'Vida',
    titulo: 'El cuerpo como templo',
    texto:
      'La presencia del Espíritu alcanza la vida corporal del creyente. Por eso la fe cristiana llama a glorificar a Dios también con el cuerpo.',
    referencia: '1 Corintios 6:19–20',
    enfoque: 'hekal',
  },
  {
    tema: 'Consumación',
    titulo: 'Una ciudad sin santuario',
    texto:
      'La nueva Jerusalén no necesita un edificio sagrado: el Señor Dios Todopoderoso y el Cordero son su templo, y su gloria lo llena todo.',
    referencia: 'Apocalipsis 21:22–23',
    enfoque: 'luz',
  },
]

/** El codo medía entre 45 y 50 cm. */
export function enMetros(codos: number) {
  const [a, b] = [codos * 0.45, codos * 0.5]
  const f = (n: number) => new Intl.NumberFormat('es', { maximumFractionDigits: 1 }).format(n)
  return a === b ? `${f(a)} m` : `${f(a)} a ${f(b)} m`
}
