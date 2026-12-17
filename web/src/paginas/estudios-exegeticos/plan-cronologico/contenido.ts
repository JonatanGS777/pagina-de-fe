/* Texto copiado tal cual de page/Estudios Exegéticos/planes/plan-cronologico.html.
 * Las lecturas se repartieron en 365 días y se añadieron los capítulos que faltaban (bloques con `nueva`),
 * con la aprobación del usuario (2026-12-17). Generado con extraer_crono + contenido_crono. */

export const PORTADA = {
  etiqueta: 'Gálatas 4:4',
  titulo: 'Plan cronológico: el rollo del tiempo',
  texto:
    'Lee la Biblia en el orden en que ocurrieron realmente los eventos, brindándote una perspectiva histórica completa de la narrativa bíblica.',
} as const

export const INTRO = {
  titulo: '¿Qué es un plan de lectura cronológico?',
  parrafos: [
    'Un plan de lectura cronológico de la Biblia organiza las Escrituras no en el orden tradicional en que aparecen en la Biblia, sino según la secuencia temporal en que ocurrieron los eventos. Este enfoque proporciona una comprensión más clara de la narrativa bíblica como historia continua.',
    'Algunas características principales de nuestro plan cronológico:',
  ],
  rasgos: [
    'Integra los libros históricos con los profetas que vivieron en esas épocas',
    'Ordena los Salmos según los eventos históricos que los inspiraron',
    'Combina las narraciones paralelas de los libros de Reyes y Crónicas',
    'Entrelaza los cuatro Evangelios para obtener una sola narrativa cronológica de la vida de Jesús',
    'Ubica las epístolas en el contexto de Hechos, según cuándo fueron escritas',
  ],
  cierre:
    'Este método de lectura te permite comprender las conexiones entre profecías y acontecimientos históricos, ver el desarrollo progresivo de la revelación divina y experimentar el drama de la historia de la redención como una narrativa única y coherente.',
  beneficios: [
    {
      titulo: 'Contexto histórico',
      texto:
        'Comprende cómo se relacionan entre sí los diferentes eventos y personajes bíblicos al leerlos en su orden histórico real.',
    },
    {
      titulo: 'Profecías y cumplimiento',
      texto:
        'Ve cómo las profecías del Antiguo Testamento se relacionan directamente con su cumplimiento, a veces siglos después.',
    },
    {
      titulo: 'Coherencia narrativa',
      texto:
        'Experimenta la historia bíblica como una única narrativa coherente, revelando el plan redentor de Dios a través del tiempo.',
    },
  ],
} as const

export const PLAN = {
  titulo: 'Plan de lectura cronológico',
  subtitulo: 'Sigue este plan para leer la Biblia completa en un año, organizada en orden histórico.',
  encabezado: 'La historia de la redención',
  texto:
    'Lee aproximadamente 15–20 minutos diarios para completar la Biblia en un año, siguiendo la línea histórica real de los acontecimientos.',
} as const

export const PERIODOS = [
  {
    id: 'creation',
    corto: 'Creación',
    fechas: '4000–1700 a. C.',
    titulo: 'Creación y patriarcas',
    texto:
      'El relato de los orígenes del mundo y la formación del pueblo de Dios a través de los patriarcas Abraham, Isaac y Jacob.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Durante este período se desarrollaron las primeras civilizaciones en Mesopotamia y Egipto. La cultura sumeria dio paso a imperios como el acadio, mientras los patriarcas vivían como nómadas entre estas potencias.',
        lecturas: [
          {
            inicio: 1,
            fin: 2,
            ref: 'Génesis 1–3',
            nota: 'La creación del mundo y la caída del hombre',
          },
          {
            inicio: 3,
            fin: 4,
            ref: 'Génesis 4–9',
            nota: 'Caín y Abel, genealogías, Noé y el diluvio',
          },
          {
            inicio: 5,
            fin: 8,
            ref: 'Job 1–14',
            nota: 'Las pruebas de Job y el comienzo del diálogo',
          },
          {
            inicio: 9,
            fin: 12,
            ref: 'Job 15–28',
            nota: 'Continuación del diálogo de Job con sus amigos',
          },
          {
            inicio: 13,
            fin: 16,
            ref: 'Job 29–42',
            nota: 'Discurso de Eliú y respuesta de Dios a Job',
          },
        ],
      },
      {
        titulo: 'El llamado de Abraham',
        texto:
          'Alrededor del año 2000 a. C., Dios llama a Abraham a salir de Ur de los caldeos para ir a la tierra prometida y establece con él un pacto que se convertiría en el fundamento de la historia de Israel.',
        lecturas: [
          {
            inicio: 17,
            fin: 18,
            ref: 'Génesis 10–15',
            nota: 'Torre de Babel, llamado de Abraham y pacto de Dios',
          },
          {
            inicio: 19,
            fin: 21,
            ref: 'Génesis 16–22',
            nota: 'Nacimiento de Ismael e Isaac, destrucción de Sodoma',
          },
          {
            inicio: 22,
            fin: 24,
            ref: 'Génesis 23–31',
            nota: 'Abraham e Isaac, Jacob y Esaú',
          },
          {
            inicio: 25,
            fin: 26,
            ref: 'Génesis 32–37',
            nota: 'Jacob lucha con Dios, reconciliación con Esaú, José',
          },
          {
            inicio: 27,
            fin: 29,
            ref: 'Génesis 38–45',
            nota: 'José en Egipto, sus hermanos viajan a Egipto',
          },
          {
            inicio: 30,
            fin: 31,
            ref: 'Génesis 46–50',
            nota: 'Jacob y familia viajan a Egipto, bendiciones y muerte de Jacob',
          },
        ],
      },
    ],
  },
  {
    id: 'exodus',
    corto: 'Éxodo',
    fechas: '1446–1406 a. C.',
    titulo: 'Éxodo y conquista',
    texto:
      'La liberación de Israel de la esclavitud egipcia, la entrega de la Ley en el Sinaí, y la conquista de la Tierra Prometida bajo Josué.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Durante el Nuevo Reino de Egipto (1550–1070 a. C.), especialmente durante la dinastía XVIII, Israel estuvo en cautiverio. El éxodo ocurrió en un tiempo de debilidad egipcia, posiblemente durante el reinado de Amenhotep II o Tutmosis III.',
        lecturas: [
          {
            inicio: 32,
            fin: 34,
            ref: 'Éxodo 1–8',
            nota: 'Esclavitud en Egipto, nacimiento de Moisés, plagas',
          },
          {
            inicio: 35,
            fin: 37,
            ref: 'Éxodo 9–15',
            nota: 'Plagas finales, Pascua, cruce del Mar Rojo',
          },
          {
            inicio: 38,
            fin: 40,
            ref: 'Éxodo 16–24',
            nota: 'Maná, agua de la roca, los Diez Mandamientos',
          },
        ],
      },
      {
        titulo: 'El pacto sinaítico',
        texto:
          'Aproximadamente en el año 1446 a. C., Dios establece su pacto con Israel en el monte Sinaí, entrega los Diez Mandamientos y la Ley, y establece a Israel como nación sacerdotal.',
        lecturas: [
          {
            inicio: 41,
            fin: 43,
            ref: 'Éxodo 25–31',
            nota: 'Instrucciones para el Tabernáculo y el sacerdocio',
          },
          {
            inicio: 44,
            fin: 46,
            ref: 'Éxodo 32–40',
            nota: 'Becerro de oro, nuevas tablas, construcción del Tabernáculo',
          },
          {
            inicio: 47,
            fin: 51,
            ref: 'Levítico 1–16',
            nota: 'Leyes de sacrificios, consagración de sacerdotes, leyes de pureza',
          },
          {
            inicio: 52,
            fin: 54,
            ref: 'Levítico 17–27',
            nota: 'Código de santidad, fiestas, leyes adicionales',
          },
          {
            inicio: 55,
            fin: 59,
            ref: 'Números 1–16',
            nota: 'Censo, ordenanzas, rebeliones en el desierto',
          },
          {
            inicio: 60,
            fin: 65,
            ref: 'Números 17–36',
            nota: 'Vara de Aarón, agua de la roca, serpiente de bronce, Balaam',
          },
          {
            inicio: 66,
            fin: 70,
            ref: 'Deuteronomio 1–18',
            nota: 'Repaso de la historia, renovación del pacto',
          },
          {
            inicio: 71,
            fin: 75,
            ref: 'Deuteronomio 19–34',
            nota: 'Leyes adicionales, bendiciones y maldiciones, muerte de Moisés',
          },
        ],
      },
      {
        titulo: 'La conquista de Canaán',
        texto:
          'Entre los años 1406 y 1375 a. C., Josué lideró la conquista militar de la Tierra Prometida y cumplió la promesa hecha a Abraham siglos antes.',
        lecturas: [
          {
            inicio: 76,
            fin: 78,
            ref: 'Josué 1–12',
            nota: 'Cruce del Jordán, caída de Jericó, conquistas militares',
          },
          {
            inicio: 79,
            fin: 81,
            ref: 'Josué 13–24',
            nota: 'División de la tierra, ciudades de refugio, pacto en Siquem',
          },
          {
            inicio: 82,
            fin: 84,
            ref: 'Jueces 1–12',
            nota: 'Ciclos de apostasía e idolatría, Débora, Gedeón, Jefté',
          },
          {
            inicio: 85,
            fin: 88,
            ref: 'Jueces 13–21, Rut 1–4',
            nota: 'Sansón, guerra civil, historia de Rut y Booz',
          },
        ],
      },
    ],
  },
  {
    id: 'united-kingdom',
    corto: 'Reino unido',
    fechas: '1050–931 a. C.',
    titulo: 'Reino unido',
    texto:
      'El establecimiento de la monarquía israelita bajo Saúl, David y Salomón, época de expansión territorial y prosperidad nacional.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Durante este período, tanto Egipto como Asiria estaban experimentando un declive temporal en su poder, creando un vacío que permitió a Israel establecerse como reino regional y expandir sus fronteras bajo David y Salomón.',
        lecturas: [
          {
            inicio: 89,
            fin: 92,
            ref: '1 Samuel 1–15',
            nota: 'Samuel, arca del pacto, petición de un rey, Saúl',
          },
          {
            inicio: 93,
            fin: 97,
            ref: '1 Samuel 16–31',
            nota: 'Unción de David, David y Goliat, persecución, muerte de Saúl',
          },
        ],
      },
      {
        titulo: 'El pacto davídico',
        texto:
          'Alrededor del año 1000 a. C., Dios establece un pacto con David y promete que su dinastía permanecería para siempre, con lo que sienta las bases para la expectativa mesiánica.',
        lecturas: [
          {
            inicio: 98,
            fin: 101,
            ref: '2 Samuel 1–12, Salmo 51',
            nota: 'Reinado de David, Jerusalén como capital, pecado con Betsabé',
          },
          {
            inicio: 102,
            fin: 106,
            ref: '2 Samuel 13–24, Salmos 1–10',
            nota: 'Problemas familiares de David, rebeliones, salmos',
          },
          {
            inicio: 107,
            fin: 109,
            ref: '1 Crónicas 1–9',
            nota: 'Genealogías desde Adán hasta los que volvieron del exilio',
            nueva: true,
          },
          {
            inicio: 110,
            fin: 112,
            ref: '1 Crónicas 10–21',
            nota: 'Muerte de Saúl, reinado de David, el arca llega a Jerusalén, el censo',
            nueva: true,
          },
          {
            inicio: 113,
            fin: 117,
            ref: 'Salmos 11–41',
            nota: 'Colección davídica de salmos',
          },
          {
            inicio: 118,
            fin: 119,
            ref: 'Salmos 42–50',
            nota: 'Salmos de los hijos de Coré y de Asaf',
            nueva: true,
          },
          {
            inicio: 120,
            fin: 122,
            ref: 'Salmos 52–72',
            nota: 'Salmos de David en tiempos de prueba; oración por el rey (Salmo 72)',
            nueva: true,
          },
          {
            inicio: 123,
            fin: 125,
            ref: '1 Crónicas 22–29',
            nota: 'David prepara la construcción del templo y organiza a sacerdotes y levitas',
            nueva: true,
          },
          {
            inicio: 126,
            fin: 129,
            ref: '1 Reyes 1–8, 2 Crónicas 1–6',
            nota: 'Ascensión de Salomón, construcción del templo',
          },
          {
            inicio: 130,
            fin: 133,
            ref: 'Proverbios 1–15',
            nota: 'Sabiduría de Salomón, primera colección',
          },
          {
            inicio: 134,
            fin: 138,
            ref: 'Proverbios 16–31',
            nota: 'Segunda colección de proverbios salomónicos',
          },
          {
            inicio: 139,
            fin: 141,
            ref: 'Eclesiastés 1–12',
            nota: 'Reflexiones de Salomón sobre la vida',
          },
          {
            inicio: 142,
            fin: 144,
            ref: 'Cantares 1–8',
            nota: 'Poema de amor atribuido a Salomón',
          },
          {
            inicio: 145,
            fin: 146,
            ref: '1 Reyes 9–11, 2 Crónicas 7–9',
            nota: 'Riqueza de Salomón, declive y apostasía',
          },
        ],
      },
    ],
  },
  {
    id: 'divided-kingdom',
    corto: 'Reino dividido',
    fechas: '931–722 a. C.',
    titulo: 'Reino dividido',
    texto:
      'Tras la muerte de Salomón, Israel se divide en dos reinos: Israel (norte) y Judá (sur). Período marcado por idolatría, reformas religiosas y el ministerio de numerosos profetas.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Durante este período, Asiria se convirtió en la potencia dominante en Oriente Medio y finalmente conquistó el reino del norte (Israel) en el año 722 a. C. El reino egipcio estaba fragmentado y débil, mientras que Babilonia apenas comenzaba su ascenso.',
        lecturas: [
          {
            inicio: 147,
            fin: 148,
            ref: '1 Reyes 12–16',
            nota: 'División del reino, Jeroboam, Roboam, reyes de Judá e Israel',
          },
          {
            inicio: 149,
            fin: 151,
            ref: '2 Crónicas 10–20',
            nota: 'División del reino; reyes de Judá, de Roboam a Josafat',
            nueva: true,
          },
          {
            inicio: 152,
            fin: 154,
            ref: '1 Reyes 17–22, 2 Reyes 1–2',
            nota: 'Ministerio de Elías contra el baalismo',
          },
          {
            inicio: 155,
            fin: 157,
            ref: '2 Reyes 3–11',
            nota: 'Ministerio de Eliseo, reyes de Israel y Judá',
          },
          {
            inicio: 158,
            fin: 159,
            ref: 'Joel 1–3',
            nota: 'El día del Señor y la promesa del Espíritu',
            nueva: true,
          },
        ],
      },
      {
        titulo: 'Ministerio de los profetas',
        texto:
          'Entre los años 850 y 722 a. C., los profetas Elías, Eliseo, Amós, Oseas y otros llamaron a Israel al arrepentimiento, denunciaron la injusticia social y la idolatría, y advirtieron sobre el juicio inminente.',
        lecturas: [
          {
            inicio: 160,
            fin: 161,
            ref: 'Jonás 1–4',
            nota: 'Misión de Jonás a Nínive (Asiria)',
          },
          {
            inicio: 162,
            fin: 164,
            ref: 'Amós 1–9',
            nota: 'Profecías contra Israel y sus vecinos',
          },
          {
            inicio: 165,
            fin: 168,
            ref: 'Oseas 1–14',
            nota: 'El amor de Dios por Israel infiel',
          },
          {
            inicio: 169,
            fin: 171,
            ref: 'Miqueas 1–7',
            nota: 'Juicio contra Samaria y Jerusalén, promesas futuras',
          },
          {
            inicio: 172,
            fin: 174,
            ref: 'Isaías 1–12',
            nota: 'Visión y llamado, juicio y esperanza para Judá',
          },
          {
            inicio: 175,
            fin: 177,
            ref: 'Salmos 73–89',
            nota: 'Salmos de Asaf y de los hijos de Coré; el pacto con David (Salmo 89)',
            nueva: true,
          },
          {
            inicio: 178,
            fin: 179,
            ref: '2 Reyes 12–17',
            nota: 'Últimos reyes de Israel y caída de Samaria en el año 722 a. C.',
          },
          {
            inicio: 180,
            fin: 182,
            ref: '2 Crónicas 21–28',
            nota: 'Reyes de Judá, de Joram a Acaz',
            nueva: true,
          },
        ],
      },
    ],
  },
  {
    id: 'exile',
    corto: 'Exilio',
    fechas: '722–538 a. C.',
    titulo: 'Exilio y regreso',
    texto:
      'La caída de Israel ante Asiria (722 a. C.) y la de Judá ante Babilonia (586 a. C.), seguidas por el retorno de los exiliados bajo el Imperio persa y la reconstrucción de Jerusalén.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Este período fue testigo del auge y la caída de varios imperios: Asiria fue derrocada por Babilonia, que, a su vez, fue conquistada por Persia bajo Ciro el Grande, quien permitió a los judíos regresar a su tierra en el año 538 a. C.',
        lecturas: [],
      },
      {
        titulo: 'La caída de Jerusalén',
        texto:
          'En el año 586 a. C., Nabucodonosor destruyó Jerusalén y el templo de Salomón, llevó al pueblo de Judá al exilio en Babilonia y cumplió las advertencias proféticas.',
        lecturas: [
          {
            inicio: 183,
            fin: 186,
            ref: 'Isaías 13–27',
            nota: 'Oráculos contra las naciones, apocalipsis de Isaías',
          },
          {
            inicio: 187,
            fin: 189,
            ref: 'Isaías 28–39',
            nota: 'Advertencias a Jerusalén, amenaza asiria',
          },
          {
            inicio: 190,
            fin: 191,
            ref: '2 Reyes 18–21',
            nota: 'Ezequías, invasión asiria, Manasés',
          },
          {
            inicio: 192,
            fin: 193,
            ref: '2 Crónicas 29–32',
            nota: 'Reforma de Ezequías y liberación de Jerusalén frente a Senaquerib',
            nueva: true,
          },
          {
            inicio: 194,
            fin: 195,
            ref: 'Nahúm 1–3, Sofonías 1–3',
            nota: 'Profecías contra Nínive, el Día del Señor',
          },
          {
            inicio: 196,
            fin: 201,
            ref: 'Jeremías 1–20',
            nota: 'Llamado de Jeremías, advertencias a Judá',
          },
          {
            inicio: 202,
            fin: 203,
            ref: '2 Reyes 22–25',
            nota: 'Reforma de Josías, caída de Jerusalén',
          },
          {
            inicio: 204,
            fin: 205,
            ref: '2 Crónicas 33–36',
            nota: 'Manasés, la reforma de Josías y la caída de Jerusalén',
            nueva: true,
          },
          {
            inicio: 206,
            fin: 211,
            ref: 'Jeremías 21–39',
            nota: 'Profecías durante el asedio, caída de Jerusalén',
          },
          {
            inicio: 212,
            fin: 213,
            ref: 'Lamentaciones 1–5',
            nota: 'Lamento por la destrucción de Jerusalén',
          },
          {
            inicio: 214,
            fin: 216,
            ref: 'Salmos 90–106',
            nota: 'Oración de Moisés (Salmo 90) y salmos que proclaman que Dios reina',
            nueva: true,
          },
          {
            inicio: 217,
            fin: 218,
            ref: 'Habacuc 1–3, Abdías',
            nota: 'El problema del mal, juicio sobre Edom',
          },
          {
            inicio: 219,
            fin: 225,
            ref: 'Ezequiel 1–24',
            nota: 'Visiones y profecías en el exilio',
          },
          {
            inicio: 226,
            fin: 232,
            ref: 'Ezequiel 25–48',
            nota: 'Profecías contra las naciones, visión del templo',
          },
          {
            inicio: 233,
            fin: 235,
            ref: 'Daniel 1–12',
            nota: 'Daniel en Babilonia, visiones apocalípticas',
          },
          {
            inicio: 236,
            fin: 240,
            ref: 'Isaías 40–55',
            nota: 'Consuelo para los exiliados, el Siervo sufriente',
          },
          {
            inicio: 241,
            fin: 243,
            ref: 'Isaías 56–66',
            nota: 'Los nuevos cielos y nueva tierra, restauración',
          },
          {
            inicio: 244,
            fin: 247,
            ref: 'Jeremías 40–52',
            nota: 'Remanente en Judá y Egipto, profecías finales',
          },
        ],
      },
      {
        titulo: 'El decreto de Ciro',
        texto:
          'En el año 538 a. C., Ciro el Grande de Persia emitió un decreto que permitió a los judíos regresar a Jerusalén y reconstruir el templo, con lo que se cumplieron las profecías de Isaías 44–45.',
        lecturas: [
          {
            inicio: 248,
            fin: 249,
            ref: 'Esdras 1–6',
            nota: 'Primer retorno, reconstrucción del templo',
          },
          {
            inicio: 250,
            fin: 254,
            ref: 'Hageo 1–2, Zacarías 1–14',
            nota: 'Exhortaciones para reconstruir el templo, visiones',
          },
          {
            inicio: 255,
            fin: 257,
            ref: 'Ester 1–10',
            nota: 'Los judíos en el imperio persa',
          },
          {
            inicio: 258,
            fin: 260,
            ref: 'Esdras 7–10, Nehemías 1–7',
            nota: 'Segundo retorno, reconstrucción de Jerusalén',
          },
          {
            inicio: 261,
            fin: 263,
            ref: 'Nehemías 8–13, Malaquías 1–4',
            nota: 'Renovación del pacto, abusos corregidos, últimas profecías',
          },
          {
            inicio: 264,
            fin: 270,
            ref: 'Salmos 107–150',
            nota: 'Salmos de alabanza, cantos de ascenso y el Salmo 119',
            nueva: true,
          },
        ],
      },
    ],
  },
  {
    id: 'intertestamental',
    corto: 'Intertestamental',
    fechas: '400–5 a. C.',
    titulo: 'Período intertestamentario',
    texto:
      'Los cuatrocientos años de "silencio profético" entre Malaquías y Juan el Bautista, período de dominación persa, griega y romana.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Durante estos siglos, el control de Judea pasó de los persas a los griegos bajo Alejandro Magno, y luego a los ptolomeos de Egipto y a los seléucidas de Siria. Tras la revuelta macabea, se estableció un breve período de independencia judía antes de la conquista romana en el año 63 a. C.',
        lecturas: [],
      },
      {
        titulo: 'La revuelta macabea',
        texto:
          'Entre los años 167 y 160 a. C., los judíos bajo Judas Macabeo se rebelaron contra la helenización forzada y la profanación del templo por Antíoco IV Epífanes, y recuperaron la independencia judía por primera vez desde el año 586 a. C.',
        lecturas: [
          {
            inicio: 271,
            fin: 271,
            ref: 'Período de silencio profético: sin lecturas bíblicas específicas',
            nota: 'Recomendación: lectura de libros apócrifos o deuterocanónicos, como 1–2 Macabeos, para conocer el contexto histórico',
          },
        ],
      },
    ],
  },
  {
    id: 'christ',
    corto: 'Cristo',
    fechas: '5 a. C.–33 d. C.',
    titulo: 'Vida de Cristo',
    texto:
      'El nacimiento, ministerio, muerte y resurrección de Jesús, el cumplimiento de las profecías mesiánicas y el establecimiento del nuevo pacto.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Judea estaba bajo dominio romano, gobernada primero por Herodes el Grande y luego por sus hijos y procuradores romanos como Poncio Pilato. Era un tiempo de tensión política y expectativas mesiánicas entre los judíos.',
        lecturas: [
          {
            inicio: 272,
            fin: 275,
            ref: 'Mateo 1–9, Lucas 1–4',
            nota: 'Nacimiento de Jesús, infancia, bautismo, tentaciones',
          },
          {
            inicio: 276,
            fin: 278,
            ref: 'Juan 1–4, Mateo 10–12',
            nota: 'El Verbo eterno, primeros milagros, llamado de discípulos',
          },
          {
            inicio: 279,
            fin: 280,
            ref: 'Mateo 5–7, 13–14',
            nota: 'Sermón del monte, parábolas del reino',
          },
          {
            inicio: 281,
            fin: 282,
            ref: 'Marcos 1–6',
            nota: 'Ministerio en Galilea, milagros, parábolas',
          },
          {
            inicio: 283,
            fin: 284,
            ref: 'Lucas 5–9',
            nota: 'Llamamiento de los discípulos, sanidades, envío de los doce, transfiguración',
            nueva: true,
          },
          {
            inicio: 285,
            fin: 286,
            ref: 'Mateo 15–18',
            nota: 'La mujer cananea, la confesión de Pedro, la transfiguración, el perdón',
            nueva: true,
          },
          {
            inicio: 287,
            fin: 289,
            ref: 'Marcos 7–10, Lucas 10–13',
            nota: 'Ministerio itinerante, enseñanzas, viaje a Jerusalén',
          },
        ],
      },
      {
        titulo: 'La crucifixión y resurrección',
        texto:
          'Aproximadamente entre los años 30 y 33 d. C., Jesús fue crucificado bajo Poncio Pilato y resucitó al tercer día. Este acontecimiento central del cristianismo establece el nuevo pacto anunciado por los profetas.',
        lecturas: [
          {
            inicio: 290,
            fin: 292,
            ref: 'Juan 5–11',
            nota: 'Discursos en Jerusalén, controversias, Lázaro',
          },
          {
            inicio: 293,
            fin: 295,
            ref: 'Lucas 14–21',
            nota: 'Parábolas del banquete, la oveja perdida y el hijo pródigo; entrada en Jerusalén',
            nueva: true,
          },
          {
            inicio: 296,
            fin: 298,
            ref: 'Mateo 19–25',
            nota: 'Enseñanzas finales, entrada triunfal, discurso escatológico',
          },
          {
            inicio: 299,
            fin: 300,
            ref: 'Marcos 11–13',
            nota: 'Entrada en Jerusalén, purificación del templo, discurso del monte de los Olivos',
            nueva: true,
          },
          {
            inicio: 301,
            fin: 302,
            ref: 'Mateo 26–28, Marcos 14–16',
            nota: 'Última cena, arresto, juicio, crucifixión, resurrección',
          },
          {
            inicio: 303,
            fin: 306,
            ref: 'Lucas 22–24, Juan 12–21',
            nota: 'Crucifixión, resurrección desde otras perspectivas',
          },
        ],
      },
    ],
  },
  {
    id: 'early-church',
    corto: 'Iglesia primitiva',
    fechas: '33–100 d. C.',
    titulo: 'Iglesia primitiva',
    texto:
      'El nacimiento de la iglesia en Pentecostés, su expansión desde Jerusalén hasta Roma, y los viajes misioneros del apóstol Pablo.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Durante el primer siglo, el Imperio romano, bajo emperadores como Tiberio, Claudio y Nerón, controlaba el mundo mediterráneo. La destrucción del templo de Jerusalén en el año 70 d. C. marcó un punto de inflexión tanto para el judaísmo como para el cristianismo naciente.',
        lecturas: [
          {
            inicio: 307,
            fin: 309,
            ref: 'Hechos 1–8',
            nota: 'Pentecostés, iglesia primitiva, persecución, Felipe',
          },
          {
            inicio: 310,
            fin: 311,
            ref: 'Hechos 9–14',
            nota: 'Conversión de Pablo, ministerio de Pedro, primer viaje misionero',
          },
          {
            inicio: 312,
            fin: 314,
            ref: 'Santiago, Gálatas',
            nota: 'Fe y obras, libertad en Cristo',
          },
          {
            inicio: 315,
            fin: 318,
            ref: 'Hechos 15–19, 1–2 Tesalonicenses',
            nota: 'Concilio de Jerusalén, segundo viaje misionero',
          },
          {
            inicio: 319,
            fin: 327,
            ref: '1–2 Corintios',
            nota: 'Problemas en la iglesia de Corinto',
          },
          {
            inicio: 328,
            fin: 332,
            ref: 'Romanos',
            nota: 'Exposición sistemática del evangelio',
          },
          {
            inicio: 333,
            fin: 335,
            ref: 'Hechos 20–28',
            nota: 'Tercer viaje misionero, arresto de Pablo, viaje a Roma',
          },
        ],
      },
    ],
  },
  {
    id: 'epistles',
    corto: 'Epístolas',
    fechas: '49–90 d. C.',
    titulo: 'Epístolas apostólicas',
    texto:
      'Las cartas de Pablo, Pedro, Juan y otros apóstoles que establecen la teología y práctica cristianas para la iglesia temprana y para todas las generaciones.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Las epístolas fueron escritas durante el período de expansión de la iglesia por todo el Imperio romano, a menudo en respuesta a desafíos específicos: herejías emergentes, persecución externa y cuestiones prácticas de la vida cristiana en un contexto pagano.',
        lecturas: [
          {
            inicio: 336,
            fin: 337,
            ref: 'Efesios',
            nota: 'Unidad, gracia, la armadura de Dios',
          },
          {
            inicio: 338,
            fin: 339,
            ref: 'Filipenses, Filemón',
            nota: 'Gozo en el sufrimiento, reconciliación',
          },
          {
            inicio: 340,
            fin: 341,
            ref: 'Colosenses',
            nota: 'Supremacía de Cristo, herejía emergente',
          },
          {
            inicio: 342,
            fin: 344,
            ref: '1 Timoteo, Tito',
            nota: 'Instrucciones para líderes de iglesia',
          },
          {
            inicio: 345,
            fin: 346,
            ref: '2 Timoteo',
            nota: 'Última carta de Pablo, perseverancia',
          },
          {
            inicio: 347,
            fin: 349,
            ref: 'Hebreos 1–8',
            nota: 'Superioridad de Cristo, nuevo pacto',
          },
          {
            inicio: 350,
            fin: 351,
            ref: 'Hebreos 9–13',
            nota: 'Sacrificio perfecto, fe, perseverancia',
          },
          {
            inicio: 352,
            fin: 354,
            ref: '1–2 Pedro',
            nota: 'Sufrimiento cristiano, falsos maestros',
          },
          {
            inicio: 355,
            fin: 357,
            ref: '1–3 Juan, Judas',
            nota: 'Amor, discernimiento, advertencias',
          },
        ],
      },
    ],
  },
  {
    id: 'revelation',
    corto: 'Apocalipsis',
    fechas: '95 d. C.',
    titulo: 'Apocalipsis y final',
    texto:
      'Las visiones apocalípticas de Juan que revelan el triunfo final de Cristo, el juicio divino y la nueva creación.',
    grupos: [
      {
        titulo: 'Contexto histórico',
        texto:
          'Escrito durante el reinado del emperador Domiciano (81–96 d. C.), un período de creciente persecución contra los cristianos que se negaban a participar en el culto imperial. Juan, exiliado en la isla de Patmos, recibe estas visiones como aliento para las iglesias que sufren.',
        lecturas: [],
      },
      {
        titulo: 'La nueva Jerusalén',
        texto:
          'La culminación de la historia bíblica revela el propósito final de Dios: una nueva creación donde Dios habitará con su pueblo por la eternidad, cumpliendo todas las promesas del pacto desde Génesis hasta Apocalipsis.',
        lecturas: [
          {
            inicio: 358,
            fin: 360,
            ref: 'Apocalipsis 1–7',
            nota: 'Visión de Cristo glorificado, cartas a las siete iglesias, visión del trono',
          },
          {
            inicio: 361,
            fin: 362,
            ref: 'Apocalipsis 8–14',
            nota: 'Trompetas, los dos testigos, la mujer y el dragón',
          },
          {
            inicio: 363,
            fin: 365,
            ref: 'Apocalipsis 15–22',
            nota: 'Copas, caída de Babilonia, bodas del Cordero, nueva Jerusalén',
          },
        ],
      },
    ],
  },
] as const

export const NOTAS = {
  titulo: 'Notas para un estudio efectivo',
  items: [
    {
      titulo: 'Contextualización histórica',
      texto:
        'Mientras lees, considera los eventos mundiales que ocurrían al mismo tiempo. Nuestra línea de tiempo incluye referencias a eventos históricos principales para ayudarte a ubicar las narraciones bíblicas en el contexto de la historia mundial.',
    },
    {
      titulo: 'Conexiones proféticas',
      texto:
        'Presta especial atención a las profecías y su cumplimiento cuando las lees en orden cronológico. Este plan te permite ver profecías y su cumplimiento casi lado a lado, revelando la fidelidad de Dios a su palabra.',
    },
    {
      titulo: 'Narrativas paralelas',
      texto:
        'En algunos casos (como en los Evangelios), este plan combina narrativas paralelas para mostrarte diferentes perspectivas del mismo evento. Observa las diferencias sutiles y los énfasis únicos de cada autor.',
    },
    {
      titulo: 'Progresión de la revelación',
      texto:
        'A medida que avances en la lectura, nota cómo Dios revela progresivamente su plan a través del tiempo. La cronología te ayuda a ver este desarrollo más claramente que la lectura tradicional.',
    },
  ],
} as const

export const CIERRE = {
  titulo: '¿Listo para comenzar tu viaje cronológico?',
  texto:
    'Comprométete hoy a leer la Biblia en orden histórico y descubre una nueva perspectiva de la narrativa bíblica. Puedes comenzar en cualquier momento: lo importante es la constancia diaria.',
  boton: 'Explorar otros planes',
  volver: 'Volver a planes de lectura',
} as const
