/* Texto copiado tal cual de page/Estudios Exegéticos/planes/plan-tematico.html. Único cambio, aprobado por el
 * usuario (2026-12-17): las 42 lecturas se numeran seguidas del 1 al 42 (la página vieja saltaba del día 24 al 33
 * y del 48 al 51). No se escribió ninguna lectura nueva. */

/** Números de día de la página vieja, en el mismo orden (solo para la prueba). */
export const DIAS_VIEJOS = [
  'Día 1',
  'Día 2',
  'Día 3',
  'Día 4',
  'Día 5',
  'Día 6',
  'Día 7',
  'Día 8',
  'Día 9',
  'Día 10',
  'Día 11',
  'Día 12',
  'Día 13',
  'Día 14',
  'Día 15',
  'Día 16',
  'Día 17',
  'Día 18',
  'Día 19',
  'Día 20',
  'Día 21',
  'Día 22',
  'Día 23',
  'Día 24',
  'Día 33',
  'Día 34',
  'Día 35',
  'Día 36',
  'Día 37',
  'Día 38',
  'Día 39',
  'Día 40',
  'Día 41',
  'Día 42',
  'Día 43',
  'Día 44',
  'Día 45',
  'Día 46',
  'Día 47',
  'Día 48',
  'Día 51',
  'Día 52',
]

export const PORTADA = {
  etiqueta: 'Proverbios 25:2',
  titulo: 'Plan temático: el gabinete de curiosidades',
  texto:
    'Explora la Palabra de Dios organizada por temas esenciales para tu crecimiento espiritual y aplicación práctica a la vida cotidiana.',
} as const

export const INTRO = {
  titulo: '¿Qué es un plan de lectura temático?',
  parrafos: [
    'A diferencia de los planes que siguen el orden del canon o la cronología histórica, el plan temático te permite explorar la Escritura organizada por asuntos esenciales de la vida cristiana: quién es Dios, la salvación, la oración, las relaciones, las pruebas, la iglesia, la misión y el crecimiento espiritual.',
    'Cada tema reúne pasajes de distintos libros de la Biblia que iluminan un mismo asunto desde ángulos complementarios, como abrir un cajón de un gabinete y encontrar piezas relacionadas reunidas para su estudio.',
  ],
  rasgos: [
    'Explora los temas en cualquier orden, según lo que necesites hoy',
    'Cada lectura incluye una nota breve sobre su relevancia para el tema',
    'Los temas más desarrollados incluyen versículos clave y preguntas de reflexión',
  ],
} as const

export const TEMAS = [
  {
    id: 'dios',
    corto: 'Dios',
    titulo: 'La naturaleza de Dios',
    descripcion: 'Descubre quién es Dios a través de sus atributos y su carácter revelados en la Escritura.',
    grupos: [
      {
        titulo: 'La santidad de Dios',
        lecturas: [
          {
            dia: 1,
            ref: 'Éxodo 15:11, Levítico 19:1–2',
            nota: 'La separación y pureza absoluta de Dios',
          },
          {
            dia: 2,
            ref: 'Isaías 6:1–8',
            nota: 'La visión de Isaías del Dios tres veces santo',
          },
          {
            dia: 3,
            ref: '1 Pedro 1:13–16',
            nota: 'El llamado a ser santos como Dios es santo',
          },
          {
            dia: 4,
            ref: 'Apocalipsis 4:1–11',
            nota: 'La adoración celestial al Dios santo',
          },
        ],
      },
      {
        titulo: 'El amor de Dios',
        lecturas: [
          {
            dia: 5,
            ref: 'Deuteronomio 7:7–9',
            nota: 'El amor de Dios por su pueblo escogido',
          },
          {
            dia: 6,
            ref: 'Salmo 103:1–14',
            nota: 'La compasión y misericordia divinas',
          },
          {
            dia: 7,
            ref: 'Juan 3:16–21',
            nota: 'El amor de Dios manifestado en la entrega de su Hijo',
          },
          {
            dia: 8,
            ref: '1 Juan 4:7–21',
            nota: 'Dios es amor',
          },
        ],
      },
      {
        titulo: 'Los atributos de Dios',
        lecturas: [
          {
            dia: 9,
            ref: 'Salmo 139:1–18',
            nota: 'La omnisciencia y omnipresencia de Dios',
          },
          {
            dia: 10,
            ref: 'Job 42:1–6, Jeremías 32:17–27',
            nota: 'La omnipotencia de Dios',
          },
          {
            dia: 11,
            ref: 'Isaías 40:12–31',
            nota: 'La incomparabilidad y soberanía de Dios',
          },
          {
            dia: 12,
            ref: 'Romanos 11:33–36, 1 Timoteo 1:17',
            nota: 'La sabiduría y gloria eternas de Dios',
          },
        ],
      },
    ],
    versiculos: {
      titulo: 'Versículos clave sobre la naturaleza de Dios',
      lista: [
        {
          texto: '"Santo, santo, santo es el Señor Todopoderoso; toda la tierra está llena de su gloria."',
          cita: 'Isaías 6:3',
        },
        {
          texto:
            '"Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree no se pierda, mas tenga vida eterna."',
          cita: 'Juan 3:16',
        },
        {
          texto: '"El que no ama no conoce a Dios, porque Dios es amor."',
          cita: '1 Juan 4:8',
        },
      ],
    },
    preguntas: [
      '¿Cómo la santidad de Dios desafía mi concepto de pecado y pureza?',
      '¿De qué maneras concretas he experimentado el amor incondicional de Dios?',
      '¿Cómo afecta mi vida diaria el saber que Dios es omnisciente y omnipresente?',
      '¿Qué atributo de Dios necesito recordar más en este momento de mi vida?',
    ],
    recursos: [
      {
        titulo: 'La santidad de Dios',
        texto: 'Por R. C. Sproul: un estudio clásico sobre la santidad divina y su significado para nuestra vida.',
      },
      {
        titulo: 'Conociendo a Dios',
        texto: 'Serie de videos basada en la obra de J. I. Packer que explora los atributos de Dios.',
      },
    ],
  },
  {
    id: 'salvation',
    corto: 'Salvación',
    titulo: 'Salvación y gracia',
    descripcion:
      'El plan redentor de Dios para la humanidad a través de Jesucristo, desde la caída hasta la restauración final',
    grupos: [
      {
        titulo: 'La necesidad de salvación',
        lecturas: [
          {
            dia: 13,
            ref: 'Génesis 3:1–24',
            nota: 'La caída y sus consecuencias',
          },
          {
            dia: 14,
            ref: 'Salmo 51:1–12, Isaías 59:1–15',
            nota: 'La realidad del pecado y la separación de Dios',
          },
          {
            dia: 15,
            ref: 'Romanos 3:9–26',
            nota: 'Todos han pecado y están destituidos de la gloria de Dios',
          },
          {
            dia: 16,
            ref: 'Romanos 6:15–23',
            nota: 'La esclavitud del pecado y la libertad en Cristo',
          },
        ],
      },
      {
        titulo: 'La obra de Cristo',
        lecturas: [
          {
            dia: 17,
            ref: 'Isaías 53:1–12',
            nota: 'El Siervo sufriente profetizado',
          },
          {
            dia: 18,
            ref: 'Juan 1:1–18, Filipenses 2:5–11',
            nota: 'La encarnación de Cristo',
          },
          {
            dia: 19,
            ref: 'Mateo 27:27–54, Hebreos 9:11–28',
            nota: 'La crucifixión y su significado',
          },
          {
            dia: 20,
            ref: '1 Corintios 15:1–28',
            nota: 'La resurrección de Cristo y su victoria',
          },
        ],
      },
      {
        titulo: 'La gracia y la justificación',
        lecturas: [
          {
            dia: 21,
            ref: 'Romanos 4:1–25',
            nota: 'Justificación por fe, el ejemplo de Abraham',
          },
          {
            dia: 22,
            ref: 'Romanos 5:1–21',
            nota: 'Paz con Dios, justificados por su gracia',
          },
          {
            dia: 23,
            ref: 'Efesios 2:1–10',
            nota: 'Salvos por gracia mediante la fe',
          },
          {
            dia: 24,
            ref: 'Tito 2:11–3:8',
            nota: 'La gracia que instruye y renueva',
          },
        ],
      },
    ],
    versiculos: {
      titulo: 'Versículos clave sobre la salvación',
      lista: [
        {
          texto:
            '"Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios; no por obras, para que nadie se gloríe."',
          cita: 'Efesios 2:8–9',
        },
        {
          texto:
            '"Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados."',
          cita: 'Isaías 53:5',
        },
        {
          texto:
            '"De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas."',
          cita: '2 Corintios 5:17',
        },
      ],
    },
    preguntas: [
      '¿Cómo ha transformado mi vida la gracia de Dios?',
      '¿Qué significa para mí personalmente que Cristo murió en mi lugar?',
      '¿Estoy viviendo en la libertad que Cristo ganó para mí?',
      '¿Cómo puedo comunicar mejor el mensaje de salvación a otros?',
    ],
    recursos: [],
  },
  {
    id: 'prayer',
    corto: 'Oración',
    titulo: 'Oración',
    descripcion: 'Comunicación con Dios: patrones, ejemplos y enseñanzas sobre la oración eficaz.',
    grupos: [
      {
        titulo: 'Enseñanzas sobre la oración',
        lecturas: [
          {
            dia: 25,
            ref: 'Mateo 6:5–15',
            nota: 'El padrenuestro y las enseñanzas de Jesús',
          },
          {
            dia: 26,
            ref: 'Lucas 11:1–13',
            nota: 'Pedir, buscar y llamar con persistencia',
          },
          {
            dia: 27,
            ref: 'Filipenses 4:4–9',
            nota: 'Oración como antídoto para la ansiedad',
          },
          {
            dia: 28,
            ref: 'Santiago 5:13–18',
            nota: 'La oración eficaz del justo',
          },
        ],
      },
      {
        titulo: 'Ejemplos de oración',
        lecturas: [
          {
            dia: 29,
            ref: '1 Reyes 8:22–53',
            nota: 'Oración de Salomón en la dedicación del templo',
          },
          {
            dia: 30,
            ref: 'Daniel 9:1–19',
            nota: 'Oración de confesión de Daniel',
          },
          {
            dia: 31,
            ref: 'Juan 17:1–26',
            nota: 'Oración sacerdotal de Jesús',
          },
          {
            dia: 32,
            ref: 'Hechos 4:23–31',
            nota: 'Oración de la iglesia primitiva',
          },
        ],
      },
    ],
    versiculos: {
      titulo: 'Versículos clave sobre la oración',
      lista: [
        {
          texto: '"Orad sin cesar."',
          cita: '1 Tesalonicenses 5:17',
        },
        {
          texto:
            '"Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias."',
          cita: 'Filipenses 4:6',
        },
        {
          texto: '"La oración eficaz del justo puede mucho."',
          cita: 'Santiago 5:16',
        },
      ],
    },
    preguntas: [],
    recursos: [],
  },
  {
    id: 'relationships',
    corto: 'Relaciones',
    titulo: 'Relaciones',
    descripcion: 'Principios bíblicos para relaciones familiares, matrimonio, amistad y comunidad',
    grupos: [
      {
        titulo: 'Amor y matrimonio',
        lecturas: [
          {
            dia: 33,
            ref: 'Génesis 2:18–25',
            nota: 'El diseño original del matrimonio',
          },
          {
            dia: 34,
            ref: 'Efesios 5:21–33',
            nota: 'Cristo y la iglesia, modelo para el matrimonio',
          },
        ],
      },
    ],
    versiculos: null,
    preguntas: [],
    recursos: [],
  },
  {
    id: 'trials',
    corto: 'Pruebas',
    titulo: 'Pruebas y sufrimiento',
    descripcion: 'Cómo enfrentar el sufrimiento, las pruebas y las dificultades con fe',
    grupos: [
      {
        titulo: 'Propósito de las pruebas',
        lecturas: [
          {
            dia: 35,
            ref: 'Santiago 1:2–18',
            nota: 'Las pruebas producen perfección y madurez',
          },
          {
            dia: 36,
            ref: 'Romanos 5:1–5',
            nota: 'La tribulación produce carácter',
          },
        ],
      },
    ],
    versiculos: null,
    preguntas: [],
    recursos: [],
  },
  {
    id: 'church',
    corto: 'Iglesia',
    titulo: 'La iglesia',
    descripcion: 'El cuerpo de Cristo, su naturaleza, propósito y misión en el mundo',
    grupos: [
      {
        titulo: 'Unidad y dones',
        lecturas: [
          {
            dia: 37,
            ref: '1 Corintios 12:1–31',
            nota: 'Diversos dones, un mismo Espíritu',
          },
          {
            dia: 38,
            ref: 'Efesios 4:1–16',
            nota: 'Unidad y madurez en el cuerpo de Cristo',
          },
        ],
      },
    ],
    versiculos: null,
    preguntas: [],
    recursos: [],
  },
  {
    id: 'mission',
    corto: 'Misión',
    titulo: 'Misión',
    descripcion: 'El propósito de Dios para que su pueblo extienda su reino y comparta el evangelio.',
    grupos: [
      {
        titulo: 'La gran comisión',
        lecturas: [
          {
            dia: 39,
            ref: 'Mateo 28:16–20',
            nota: 'Hacer discípulos de todas las naciones',
          },
          {
            dia: 40,
            ref: 'Hechos 1:6–8',
            nota: 'Ser testigos hasta lo último de la tierra',
          },
        ],
      },
    ],
    versiculos: null,
    preguntas: [],
    recursos: [],
  },
  {
    id: 'growth',
    corto: 'Crecimiento',
    titulo: 'Crecimiento espiritual',
    descripcion: 'El proceso continuo de maduración en la vida cristiana',
    grupos: [
      {
        titulo: 'Crecimiento y perseverancia',
        lecturas: [
          {
            dia: 41,
            ref: 'Filipenses 3:7–14',
            nota: 'Prosiguiendo a la meta del supremo llamamiento',
          },
          {
            dia: 42,
            ref: 'Hebreos 12:1–13',
            nota: 'Corriendo con paciencia la carrera',
          },
        ],
      },
    ],
    versiculos: null,
    preguntas: [],
    recursos: [],
  },
] as const

export const CIERRE = {
  volver: 'Volver a los planes de lectura',
  titulo: '¿Listo para profundizar por temas?',
  texto:
    'Este plan te permite enfocarte en los temas que más te interesan o en los que necesitas crecer. Comienza hoy mismo y descubre nuevas perspectivas en pasajes que tal vez ya conocías.',
  otros: 'Explorar otros planes',
  comenzar: 'Comenzar ahora',
} as const
