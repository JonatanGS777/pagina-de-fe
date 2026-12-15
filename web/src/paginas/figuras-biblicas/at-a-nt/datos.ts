// Datos de «La Biblia: Antiguo y Nuevo Testamento».
// Libros, notas y línea de la revelación: el texto de la página. Los puentes entre
// testamentos son citas cruzadas clásicas añadidas en el rediseño.

export type Testamento = 'at' | 'nt'

export interface Libro {
  id: string
  nombre: string
  subtitulo: string
  descripcion: string
  testamento: Testamento
  categoria: string
  /** Posición en el canon, de 1 (Génesis) a 66 (Apocalipsis). */
  orden: number
}

export interface Categoria {
  nombre: string
  sub: string
  testamento: Testamento
  tono: string
}

export const CATEGORIAS: Categoria[] = [
  { nombre: 'El Pentateuco', sub: 'La ley · 5 libros', testamento: 'at', tono: '#6b4f3c' },
  { nombre: 'Libros históricos', sub: 'Conquista y monarquía · 12 libros', testamento: 'at', tono: '#7d5b45' },
  {
    nombre: 'Libros poéticos y sapienciales',
    sub: 'Sabiduría y adoración · 5 libros',
    testamento: 'at',
    tono: '#8f6a4c',
  },
  { nombre: 'Profetas mayores', sub: 'Voces de juicio y esperanza · 5 libros', testamento: 'at', tono: '#5d473a' },
  { nombre: 'Profetas menores', sub: 'Doce voces, un mensaje · 12 libros', testamento: 'at', tono: '#73584a' },
  { nombre: 'Los evangelios', sub: 'Cuatro retratos de Cristo · 4 libros', testamento: 'nt', tono: '#3a4a5f' },
  {
    nombre: 'Historia de la Iglesia primitiva',
    sub: 'El evangelio en marcha · 1 libro',
    testamento: 'nt',
    tono: '#4b6079',
  },
  { nombre: 'Epístolas de Pablo', sub: 'Doctrina para la iglesia · 13 libros', testamento: 'nt', tono: '#46586f' },
  { nombre: 'Epístola a los Hebreos', sub: 'La superioridad de Cristo · 1 libro', testamento: 'nt', tono: '#5c7691' },
  { nombre: 'Epístolas generales', sub: 'Cartas a la iglesia dispersa · 7 libros', testamento: 'nt', tono: '#41536a' },
  { nombre: 'Literatura apocalíptica', sub: 'La revelación final · 1 libro', testamento: 'nt', tono: '#2f3d50' },
]

export const LIBROS: Libro[] = [
  {
    id: 'genesis',
    nombre: 'Génesis',
    subtitulo: 'El libro de los orígenes',
    descripcion: 'Narra la creación, el origen del pecado, los patriarcas y el inicio del pueblo de Israel.',
    testamento: 'at',
    categoria: 'El Pentateuco',
    orden: 1,
  },
  {
    id: 'exodo',
    nombre: 'Éxodo',
    subtitulo: 'La liberación de Egipto',
    descripcion:
      'Relata la liberación de Israel de la esclavitud egipcia, el establecimiento de la ley y la construcción del tabernáculo.',
    testamento: 'at',
    categoria: 'El Pentateuco',
    orden: 2,
  },
  {
    id: 'levitico',
    nombre: 'Levítico',
    subtitulo: 'El libro del sacerdocio',
    descripcion:
      'Contiene las leyes ceremoniales, los sacrificios y las responsabilidades sacerdotales para acercarse a Dios.',
    testamento: 'at',
    categoria: 'El Pentateuco',
    orden: 3,
  },
  {
    id: 'numeros',
    nombre: 'Números',
    subtitulo: 'El libro del desierto',
    descripcion: 'Describe los 40 años de peregrinación de Israel en el desierto y las experiencias de la comunidad.',
    testamento: 'at',
    categoria: 'El Pentateuco',
    orden: 4,
  },
  {
    id: 'deuteronomio',
    nombre: 'Deuteronomio',
    subtitulo: 'La segunda ley',
    descripcion:
      'Recapitula la ley para la nueva generación antes de entrar a la tierra prometida, enfatizando la obediencia.',
    testamento: 'at',
    categoria: 'El Pentateuco',
    orden: 5,
  },
  {
    id: 'josue',
    nombre: 'Josué',
    subtitulo: 'La conquista de Canaán',
    descripcion: 'Narra la conquista de la tierra prometida bajo el liderazgo de Josué, sucesor de Moisés.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 6,
  },
  {
    id: 'jueces',
    nombre: 'Jueces',
    subtitulo: 'Ciclos de apostasía',
    descripcion: 'Relata el período de los jueces, marcado por ciclos de apostasía, opresión, clamor y liberación.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 7,
  },
  {
    id: 'rut',
    nombre: 'Rut',
    subtitulo: 'La redención moabita',
    descripcion:
      'Historia de redención de una mujer extranjera que se convierte en antepasado del rey David y de Cristo.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 8,
  },
  {
    id: '1-samuel',
    nombre: '1 Samuel',
    subtitulo: 'Transición a la monarquía',
    descripcion: 'Narra la transición de los jueces a la monarquía bajo Samuel, Saúl y los inicios de David.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 9,
  },
  {
    id: '2-samuel',
    nombre: '2 Samuel',
    subtitulo: 'El reinado de David',
    descripcion: 'Relata el reinado del rey David, sus victorias, pecados y el establecimiento del pacto davídico.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 10,
  },
  {
    id: '1-reyes',
    nombre: '1 Reyes',
    subtitulo: 'Salomón y la división',
    descripcion: 'Narra el reinado de Salomón, la construcción del templo y la división del reino.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 11,
  },
  {
    id: '2-reyes',
    nombre: '2 Reyes',
    subtitulo: 'Caída de los reinos',
    descripcion: 'Relata la historia de los reinos divididos hasta el exilio de Israel y Judá.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 12,
  },
  {
    id: '1-cronicas',
    nombre: '1 Crónicas',
    subtitulo: 'Historia de David',
    descripcion:
      'Registra la genealogía desde Adán y la historia del reinado de David desde una perspectiva sacerdotal.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 13,
  },
  {
    id: '2-cronicas',
    nombre: '2 Crónicas',
    subtitulo: 'Historia de Judá',
    descripcion:
      'Relata la historia de los reyes de Judá desde Salomón hasta el exilio, enfatizando aspectos espirituales.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 14,
  },
  {
    id: 'esdras',
    nombre: 'Esdras',
    subtitulo: 'El retorno del exilio',
    descripcion: 'Narra el regreso de los judíos del exilio babilónico y la reconstrucción del templo.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 15,
  },
  {
    id: 'nehemias',
    nombre: 'Nehemías',
    subtitulo: 'La reconstrucción',
    descripcion: 'Relata la reconstrucción de los muros de Jerusalén y la renovación del pacto bajo Nehemías.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 16,
  },
  {
    id: 'ester',
    nombre: 'Ester',
    subtitulo: 'Providencia divina',
    descripcion: 'Narra cómo Dios usó a Ester para salvar a los judíos de la aniquilación en el Imperio persa.',
    testamento: 'at',
    categoria: 'Libros históricos',
    orden: 17,
  },
  {
    id: 'job',
    nombre: 'Job',
    subtitulo: 'El problema del sufrimiento',
    descripcion: 'Aborda el problema del sufrimiento del justo y la soberanía de Dios.',
    testamento: 'at',
    categoria: 'Libros poéticos y sapienciales',
    orden: 18,
  },
  {
    id: 'salmos',
    nombre: 'Salmos',
    subtitulo: 'El himnario de Israel',
    descripcion: 'Colección de cantos, oraciones y poemas que expresan toda la gama de emociones humanas ante Dios.',
    testamento: 'at',
    categoria: 'Libros poéticos y sapienciales',
    orden: 19,
  },
  {
    id: 'proverbios',
    nombre: 'Proverbios',
    subtitulo: 'Sabiduría práctica',
    descripcion: 'Colección de dichos sabios que enseñan cómo vivir con prudencia y temor de Dios.',
    testamento: 'at',
    categoria: 'Libros poéticos y sapienciales',
    orden: 20,
  },
  {
    id: 'eclesiastes',
    nombre: 'Eclesiastés',
    subtitulo: 'La vanidad de la vida',
    descripcion: 'Reflexiona sobre la fugacidad de la vida y la búsqueda de significado bajo el sol.',
    testamento: 'at',
    categoria: 'Libros poéticos y sapienciales',
    orden: 21,
  },
  {
    id: 'cantares',
    nombre: 'Cantares',
    subtitulo: 'El amor divino',
    descripcion: 'Poema de amor que celebra el matrimonio y simboliza la relación entre Dios y su pueblo.',
    testamento: 'at',
    categoria: 'Libros poéticos y sapienciales',
    orden: 22,
  },
  {
    id: 'isaias',
    nombre: 'Isaías',
    subtitulo: 'El evangelio del AT',
    descripcion:
      'Profecías sobre el juicio de Israel y las naciones, pero también sobre la venida del Mesías y su reino.',
    testamento: 'at',
    categoria: 'Profetas mayores',
    orden: 23,
  },
  {
    id: 'jeremias',
    nombre: 'Jeremías',
    subtitulo: 'El profeta llorón',
    descripcion: 'Advierte sobre el juicio inminente de Judá por Babilonia, pero también anuncia un nuevo pacto.',
    testamento: 'at',
    categoria: 'Profetas mayores',
    orden: 24,
  },
  {
    id: 'lamentaciones',
    nombre: 'Lamentaciones',
    subtitulo: 'Llanto por Jerusalén',
    descripcion: 'Poemas que lamentan la destrucción de Jerusalén, reconociendo la justicia de Dios en el juicio.',
    testamento: 'at',
    categoria: 'Profetas mayores',
    orden: 25,
  },
  {
    id: 'ezequiel',
    nombre: 'Ezequiel',
    subtitulo: 'Visiones y restauración',
    descripcion: 'Profetiza desde el exilio, con visiones dramáticas sobre el juicio y la restauración futura.',
    testamento: 'at',
    categoria: 'Profetas mayores',
    orden: 26,
  },
  {
    id: 'daniel',
    nombre: 'Daniel',
    subtitulo: 'Profecía apocalíptica',
    descripcion: 'Visiones proféticas sobre los reinos mundiales y el establecimiento final del reino de Dios.',
    testamento: 'at',
    categoria: 'Profetas mayores',
    orden: 27,
  },
  {
    id: 'oseas',
    nombre: 'Oseas',
    subtitulo: 'Amor redentor',
    descripcion: 'Usa la relación matrimonial para ilustrar el amor fiel de Dios y la infidelidad de Israel.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 28,
  },
  {
    id: 'joel',
    nombre: 'Joel',
    subtitulo: 'El día del Señor',
    descripcion:
      'Llama al arrepentimiento ante una plaga de langostas y profetiza sobre el derramamiento del Espíritu.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 29,
  },
  {
    id: 'amos',
    nombre: 'Amós',
    subtitulo: 'Justicia social',
    descripcion: 'Denuncia la injusticia social y la hipocresía religiosa de Israel en tiempos de prosperidad.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 30,
  },
  {
    id: 'abdias',
    nombre: 'Abdías',
    subtitulo: 'Juicio a Edom',
    descripcion: 'Es el libro más corto del AT y profetiza el juicio de Edom por su hostilidad hacia Israel.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 31,
  },
  {
    id: 'jonas',
    nombre: 'Jonás',
    subtitulo: 'Misión a Nínive',
    descripcion:
      'Narra la historia del profeta que huye de su misión a Nínive, mostrando la misericordia de Dios para todas las naciones.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 32,
  },
  {
    id: 'miqueas',
    nombre: 'Miqueas',
    subtitulo: 'Justicia y misericordia',
    descripcion: 'Alterna mensajes de juicio y esperanza, incluyendo la profecía del nacimiento del Mesías en Belén.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 33,
  },
  {
    id: 'nahum',
    nombre: 'Nahúm',
    subtitulo: 'Caída de Nínive',
    descripcion: 'Profetiza la destrucción de Nínive como juicio divino por su crueldad y arrogancia.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 34,
  },
  {
    id: 'habacuc',
    nombre: 'Habacuc',
    subtitulo: 'Fe en tiempos difíciles',
    descripcion:
      'Dialoga con Dios sobre el problema del mal y concluye con una afirmación de fe en tiempos de adversidad.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 35,
  },
  {
    id: 'sofonias',
    nombre: 'Sofonías',
    subtitulo: 'El día de la ira',
    descripcion: 'Profetiza el juicio del “día del Señor”, pero también la restauración del remanente fiel.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 36,
  },
  {
    id: 'hageo',
    nombre: 'Hageo',
    subtitulo: 'Reconstrucción del templo',
    descripcion:
      'Exhorta a los judíos que regresaron del exilio a reconstruir el templo, prometiendo bendiciones futuras.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 37,
  },
  {
    id: 'zacarias',
    nombre: 'Zacarías',
    subtitulo: 'Visiones y Mesías',
    descripcion:
      'Contiene visiones simbólicas y claras profecías mesiánicas sobre la primera y segunda venida de Cristo.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 38,
  },
  {
    id: 'malaquias',
    nombre: 'Malaquías',
    subtitulo: 'Último profeta del AT',
    descripcion: 'Denuncia la infidelidad espiritual de Israel y anuncia la venida del precursor y del Mesías.',
    testamento: 'at',
    categoria: 'Profetas menores',
    orden: 39,
  },
  {
    id: 'mateo',
    nombre: 'Mateo',
    subtitulo: 'Jesús, el Rey Mesiánico',
    descripcion: 'Presenta a Jesús como el Rey de los judíos, el Mesías prometido que cumple las profecías del AT.',
    testamento: 'nt',
    categoria: 'Los evangelios',
    orden: 40,
  },
  {
    id: 'marcos',
    nombre: 'Marcos',
    subtitulo: 'Jesús, el Siervo',
    descripcion: 'Retrata a Jesús como el Siervo sufriente, enfocándose en sus acciones más que en sus discursos.',
    testamento: 'nt',
    categoria: 'Los evangelios',
    orden: 41,
  },
  {
    id: 'lucas',
    nombre: 'Lucas',
    subtitulo: 'Jesús, el Hijo del Hombre',
    descripcion:
      'Muestra a Jesús como el Hijo del Hombre perfecto, destacando su humanidad y compasión por los marginados.',
    testamento: 'nt',
    categoria: 'Los evangelios',
    orden: 42,
  },
  {
    id: 'juan',
    nombre: 'Juan',
    subtitulo: 'Jesús, el Hijo de Dios',
    descripcion: 'Enfatiza la deidad de Cristo, sus siete señales milagrosas y sus declaraciones “Yo soy”.',
    testamento: 'nt',
    categoria: 'Los evangelios',
    orden: 43,
  },
  {
    id: 'hechos',
    nombre: 'Hechos',
    subtitulo: 'La iglesia primitiva',
    descripcion:
      'Narra el nacimiento de la iglesia, la obra del Espíritu Santo y la expansión del evangelio desde Jerusalén.',
    testamento: 'nt',
    categoria: 'Historia de la Iglesia primitiva',
    orden: 44,
  },
  {
    id: 'romanos',
    nombre: 'Romanos',
    subtitulo: 'La justificación por fe',
    descripcion: 'Presentación sistemática del evangelio, la justificación por fe y la vida cristiana en el Espíritu.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 45,
  },
  {
    id: '1-corintios',
    nombre: '1 Corintios',
    subtitulo: 'Problemas en la iglesia',
    descripcion:
      'Aborda problemas prácticos y doctrinales en la iglesia, incluyendo divisiones, inmoralidad y dones espirituales.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 46,
  },
  {
    id: '2-corintios',
    nombre: '2 Corintios',
    subtitulo: 'Ministerio reconciliador',
    descripcion: 'Defiende el ministerio apostólico de Pablo y enseña sobre el ministerio de reconciliación.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 47,
  },
  {
    id: 'galatas',
    nombre: 'Gálatas',
    subtitulo: 'La libertad cristiana',
    descripcion:
      'Defiende el evangelio de la gracia contra el legalismo, afirmando la libertad en Cristo y la vida en el Espíritu.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 48,
  },
  {
    id: 'efesios',
    nombre: 'Efesios',
    subtitulo: 'La iglesia de Cristo',
    descripcion:
      'Revela el propósito eterno de Dios para la iglesia, la unidad de los creyentes y la batalla espiritual.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 49,
  },
  {
    id: 'filipenses',
    nombre: 'Filipenses',
    subtitulo: 'Gozo en Cristo',
    descripcion: 'Escrita desde la prisión, exhorta al gozo en Cristo y a tener la misma actitud humilde de Jesús.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 50,
  },
  {
    id: 'colosenses',
    nombre: 'Colosenses',
    subtitulo: 'La supremacía de Cristo',
    descripcion: 'Afirma la deidad y supremacía de Cristo contra falsas enseñanzas que lo minimizaban.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 51,
  },
  {
    id: '1-tesalonicenses',
    nombre: '1 Tesalonicenses',
    subtitulo: 'La venida del Señor',
    descripcion: 'Exhorta a la santidad y enseña sobre la segunda venida de Cristo y el rapto de la iglesia.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 52,
  },
  {
    id: '2-tesalonicenses',
    nombre: '2 Tesalonicenses',
    subtitulo: 'El día del Señor',
    descripcion:
      'Corrige malentendidos sobre la segunda venida y advierte sobre el hombre de pecado que aparecerá antes.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 53,
  },
  {
    id: '1-timoteo',
    nombre: '1 Timoteo',
    subtitulo: 'Orden en la iglesia',
    descripcion:
      'Instruye a Timoteo sobre el liderazgo, la adoración y cómo enfrentar las falsas enseñanzas en la iglesia.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 54,
  },
  {
    id: '2-timoteo',
    nombre: '2 Timoteo',
    subtitulo: 'Fidelidad ministerial',
    descripcion:
      'La última carta de Pablo, exhorta a Timoteo a permanecer fiel al evangelio frente a la apostasía y persecución.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 55,
  },
  {
    id: 'tito',
    nombre: 'Tito',
    subtitulo: 'Orden y buenas obras',
    descripcion:
      'Instruye a Tito sobre cómo organizar la iglesia en Creta y promover la sana doctrina y las buenas obras.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 56,
  },
  {
    id: 'filemon',
    nombre: 'Filemón',
    subtitulo: 'Reconciliación cristiana',
    descripcion: 'Carta personal que pide a Filemón que reciba a su esclavo fugitivo Onésimo como hermano en Cristo.',
    testamento: 'nt',
    categoria: 'Epístolas de Pablo',
    orden: 57,
  },
  {
    id: 'hebreos',
    nombre: 'Hebreos',
    subtitulo: 'La superioridad de Cristo',
    descripcion:
      'Demuestra la superioridad de Cristo sobre los ángeles, Moisés, el sacerdocio aarónico y el sistema del AT.',
    testamento: 'nt',
    categoria: 'Epístola a los Hebreos',
    orden: 58,
  },
  {
    id: 'santiago',
    nombre: 'Santiago',
    subtitulo: 'Fe y obras',
    descripcion: 'Enseña que la fe verdadera produce buenas obras, abordando aspectos prácticos de la vida cristiana.',
    testamento: 'nt',
    categoria: 'Epístolas generales',
    orden: 59,
  },
  {
    id: '1-pedro',
    nombre: '1 Pedro',
    subtitulo: 'Sufrimiento cristiano',
    descripcion:
      'Exhorta a los creyentes perseguidos a perseverar en la fe, siguiendo el ejemplo de Cristo en el sufrimiento.',
    testamento: 'nt',
    categoria: 'Epístolas generales',
    orden: 60,
  },
  {
    id: '2-pedro',
    nombre: '2 Pedro',
    subtitulo: 'Contra los falsos maestros',
    descripcion: 'Advierte contra los falsos maestros y exhorta al crecimiento espiritual y conocimiento de Cristo.',
    testamento: 'nt',
    categoria: 'Epístolas generales',
    orden: 61,
  },
  {
    id: '1-juan',
    nombre: '1 Juan',
    subtitulo: 'Comunión con Dios',
    descripcion: 'Enfatiza el amor, la luz y la vida que caracterizan la comunión con Dios y con los hermanos.',
    testamento: 'nt',
    categoria: 'Epístolas generales',
    orden: 62,
  },
  {
    id: '2-juan',
    nombre: '2 Juan',
    subtitulo: 'Verdad y amor',
    descripcion: 'Breve carta que exhorta a andar en verdad y amor, y a rechazar a los falsos maestros.',
    testamento: 'nt',
    categoria: 'Epístolas generales',
    orden: 63,
  },
  {
    id: '3-juan',
    nombre: '3 Juan',
    subtitulo: 'Hospitalidad cristiana',
    descripcion:
      'Elogia a Gayo por su hospitalidad hacia los ministros itinerantes y advierte contra el autoritarismo de Diótrefes.',
    testamento: 'nt',
    categoria: 'Epístolas generales',
    orden: 64,
  },
  {
    id: 'judas',
    nombre: 'Judas',
    subtitulo: 'Contra la apostasía',
    descripcion:
      'Exhorta a contender por la fe contra los falsos maestros que promueven la inmoralidad y niegan a Cristo.',
    testamento: 'nt',
    categoria: 'Epístolas generales',
    orden: 65,
  },
  {
    id: 'apocalipsis',
    nombre: 'Apocalipsis',
    subtitulo: 'La revelación final',
    descripcion: 'Revela la consumación del plan de Dios, el juicio final y el establecimiento del reino eterno.',
    testamento: 'nt',
    categoria: 'Literatura apocalíptica',
    orden: 66,
  },
]

export const NOTAS: Record<
  Testamento,
  { lema: string; titulo: string; texto: string; aspectos: string[]; conexiones: { titulo: string; puntos: string[] } }
> = {
  at: {
    lema: 'La corriente de la piedra',
    titulo: 'El Antiguo Testamento',
    texto:
      '39 libros escritos principalmente en hebreo y arameo, que abarcan cerca de 4000 años de historia y anticipan la venida del Mesías a través de tipos y profecías.',
    aspectos: [
      'Contiene 39 libros escritos principalmente en hebreo y arameo',
      'Abarca aproximadamente 4000 años de historia',
      'Registra la creación, la caída, el diluvio, el éxodo y el establecimiento de Israel',
      'Contiene la ley, los profetas y los escritos según la tradición judía',
      'Anticipa la venida del Mesías a través de tipos y profecías',
      'Revela el carácter de Dios y su plan redentor',
    ],
    conexiones: {
      titulo: 'Conexiones con el NT',
      puntos: [
        'El AT contiene más de 300 profecías cumplidas en Cristo',
        'Establece el sistema sacrificial que prefigura la obra de Cristo',
        'Las festividades judías son tipos de la obra redentora de Cristo',
        'El tabernáculo y el templo simbolizan la presencia de Dios entre su pueblo',
        'Las figuras del AT (como Adán, Melquisedec, David) apuntan a Cristo',
        'Presenta la necesidad de un nuevo pacto que se cumple en el NT',
      ],
    },
  },
  nt: {
    lema: 'La corriente del cielo',
    titulo: 'El Nuevo Testamento',
    texto:
      '27 libros escritos en griego koiné que narran la vida de Cristo, el nacimiento de la iglesia y el cumplimiento de las promesas del Antiguo Testamento.',
    aspectos: [
      'Contiene 27 libros escritos en griego koiné en el primer siglo',
      'Narra la vida, muerte y resurrección de Jesucristo',
      'Registra el nacimiento y expansión de la iglesia primitiva',
      'Incluye las cartas apostólicas con enseñanza doctrinal y práctica',
      'Culmina con la revelación profética del libro de Apocalipsis',
      'Revela el cumplimiento del plan redentor anunciado en el AT',
    ],
    conexiones: {
      titulo: 'Conexiones con el AT',
      puntos: [
        'Cristo cumple más de 300 profecías mesiánicas del AT',
        'Su sacrificio da cumplimiento al sistema sacrificial levítico',
        'Es el Cordero pascual y el sumo sacerdote según Melquisedec',
        'La iglesia es el templo del Espíritu que sucede al templo físico',
        'Los apóstoles interpretan el AT a la luz de la persona de Cristo',
        'El nuevo pacto profetizado por Jeremías se establece en su sangre',
      ],
    },
  },
}

export interface Puente {
  figura: string
  at: { libro: string; cita: string }
  nt: { libro: string; cita: string }
  nota: string
}

/** Figuras del Antiguo Testamento y su cumplimiento citado en el Nuevo. */
export const PUENTES: Puente[] = [
  {
    figura: 'El primer y el último Adán',
    at: { libro: 'genesis', cita: 'Génesis 2:7' },
    nt: { libro: '1-corintios', cita: '1 Corintios 15:45' },
    nota: 'Adán, el primer hombre, recibió aliento de vida; Cristo, el postrer Adán, es espíritu vivificante.',
  },
  {
    figura: 'La simiente de la mujer',
    at: { libro: 'genesis', cita: 'Génesis 3:15' },
    nt: { libro: 'galatas', cita: 'Gálatas 4:4' },
    nota: 'La promesa de la simiente que heriría a la serpiente se cumple en el Hijo nacido de mujer.',
  },
  {
    figura: 'Melquisedec, rey y sacerdote',
    at: { libro: 'genesis', cita: 'Génesis 14:18' },
    nt: { libro: 'hebreos', cita: 'Hebreos 7:1-3' },
    nota: 'El rey de Salem que sale con pan y vino prefigura el sacerdocio eterno de Cristo.',
  },
  {
    figura: 'Isaac en el monte',
    at: { libro: 'genesis', cita: 'Génesis 22:2' },
    nt: { libro: 'hebreos', cita: 'Hebreos 11:17-19' },
    nota: 'El hijo amado ofrecido en el monte anuncia al Hijo entregado y recibido de entre los muertos.',
  },
  {
    figura: 'El cordero pascual',
    at: { libro: 'exodo', cita: 'Éxodo 12:5-7' },
    nt: { libro: '1-corintios', cita: '1 Corintios 5:7' },
    nota: 'La sangre del cordero sin defecto en los dinteles apunta a Cristo, nuestra pascua.',
  },
  {
    figura: 'El maná del cielo',
    at: { libro: 'exodo', cita: 'Éxodo 16:15' },
    nt: { libro: 'juan', cita: 'Juan 6:32-35' },
    nota: 'El pan que caía en el desierto anticipa a Jesús, el pan de vida.',
  },
  {
    figura: 'La roca que dio agua',
    at: { libro: 'exodo', cita: 'Éxodo 17:6' },
    nt: { libro: '1-corintios', cita: '1 Corintios 10:4' },
    nota: 'La roca golpeada que sació a Israel era figura de Cristo.',
  },
  {
    figura: 'El día de la expiación',
    at: { libro: 'levitico', cita: 'Levítico 16:15' },
    nt: { libro: 'hebreos', cita: 'Hebreos 9:11-12' },
    nota: 'El sumo sacerdote entraba con sangre ajena una vez al año; Cristo entró una vez para siempre con su propia sangre.',
  },
  {
    figura: 'La serpiente de bronce',
    at: { libro: 'numeros', cita: 'Números 21:8-9' },
    nt: { libro: 'juan', cita: 'Juan 3:14-15' },
    nota: 'Quien miraba la serpiente levantada vivía; así es levantado el Hijo del Hombre.',
  },
  {
    figura: 'Un profeta como Moisés',
    at: { libro: 'deuteronomio', cita: 'Deuteronomio 18:15' },
    nt: { libro: 'hechos', cita: 'Hechos 3:22' },
    nota: 'Pedro presenta a Jesús como el profeta anunciado por Moisés.',
  },
  {
    figura: 'El trono de David',
    at: { libro: '2-samuel', cita: '2 Samuel 7:12-13' },
    nt: { libro: 'lucas', cita: 'Lucas 1:32-33' },
    nota: 'La casa y el reino eterno prometidos a David se cumplen en el Hijo anunciado a María.',
  },
  {
    figura: 'Manos y pies traspasados',
    at: { libro: 'salmos', cita: 'Salmos 22:16-18' },
    nt: { libro: 'juan', cita: 'Juan 19:23-24' },
    nota: 'El salmo del justo afligido describe el reparto de los vestidos al pie de la cruz.',
  },
  {
    figura: 'El siervo sufriente',
    at: { libro: 'isaias', cita: 'Isaías 53:7' },
    nt: { libro: 'hechos', cita: 'Hechos 8:32-35' },
    nota: 'Felipe anuncia a Jesús al eunuco a partir de este pasaje de Isaías.',
  },
  {
    figura: 'El nuevo pacto',
    at: { libro: 'jeremias', cita: 'Jeremías 31:31' },
    nt: { libro: 'hebreos', cita: 'Hebreos 8:8-12' },
    nota: 'El pacto escrito en el corazón, prometido por Jeremías, es el pacto de Cristo.',
  },
  {
    figura: 'El Hijo del Hombre',
    at: { libro: 'daniel', cita: 'Daniel 7:13' },
    nt: { libro: 'marcos', cita: 'Marcos 14:62' },
    nota: 'Jesús se aplica ante el concilio la visión de Daniel del Hijo del Hombre en las nubes.',
  },
  {
    figura: 'El Espíritu derramado',
    at: { libro: 'joel', cita: 'Joel 2:28' },
    nt: { libro: 'hechos', cita: 'Hechos 2:16-17' },
    nota: 'En Pentecostés, Pedro explica lo sucedido con la profecía de Joel.',
  },
  {
    figura: 'La señal de Jonás',
    at: { libro: 'jonas', cita: 'Jonás 1:17' },
    nt: { libro: 'mateo', cita: 'Mateo 12:40' },
    nota: 'Los tres días de Jonás en el pez anuncian los tres días del Hijo del Hombre en la tierra.',
  },
  {
    figura: 'Belén de Judá',
    at: { libro: 'miqueas', cita: 'Miqueas 5:2' },
    nt: { libro: 'mateo', cita: 'Mateo 2:6' },
    nota: 'Los escribas citan a Miqueas para señalar dónde nacería el Cristo.',
  },
  {
    figura: 'El rey sobre un asno',
    at: { libro: 'zacarias', cita: 'Zacarías 9:9' },
    nt: { libro: 'mateo', cita: 'Mateo 21:5' },
    nota: 'Jesús entra en Jerusalén tal como anunció Zacarías.',
  },
]

export interface Momento {
  testamento: Testamento
  fecha: string
  titulo: string
  descripcion: string
}

export const RIO: Momento[] = [
  {
    testamento: 'at',
    fecha: 'Creación · 4000 a. C. aprox.',
    titulo: 'Génesis: los orígenes',
    descripcion:
      'Dios crea el mundo y al ser humano. Tras la caída, promete un Redentor (Gn 3:15) que aplastaría la cabeza de la serpiente.',
  },
  {
    testamento: 'at',
    fecha: '2000 a. C. aprox.',
    titulo: 'El pacto abrahámico',
    descripcion:
      'Dios establece un pacto con Abraham, prometiendo bendecir a todas las naciones a través de su descendencia (Gn 12:1-3).',
  },
  {
    testamento: 'at',
    fecha: '1446 a. C. aprox.',
    titulo: 'El éxodo y la ley',
    descripcion:
      'Dios libera a Israel de Egipto y entrega la ley a Moisés, estableciendo un sistema que prefigura la obra de Cristo.',
  },
  {
    testamento: 'at',
    fecha: '1000 a. C. aprox.',
    titulo: 'El pacto davídico',
    descripcion: 'Dios promete a David que su descendiente reinaría eternamente (2 Sam 7:12-16), apuntando al Mesías.',
  },
  {
    testamento: 'at',
    fecha: '750–400 a. C.',
    titulo: 'Era de los profetas',
    descripcion:
      'Los profetas anuncian el juicio sobre Israel pero también la futura venida del Mesías y el nuevo pacto.',
  },
  {
    testamento: 'nt',
    fecha: '4 a. C.–30 d. C.',
    titulo: 'Jesús: la Palabra encarnada',
    descripcion:
      'El Hijo de Dios viene al mundo, cumpliendo las profecías del AT a través de su vida, muerte y resurrección.',
  },
  {
    testamento: 'nt',
    fecha: '30–100 d. C.',
    titulo: 'La iglesia primitiva',
    descripcion: 'El evangelio se extiende por todo el mundo romano a través de los apóstoles, formándose la iglesia.',
  },
  {
    testamento: 'nt',
    fecha: '95 d. C. aprox.',
    titulo: 'Apocalipsis: la revelación final',
    descripcion:
      'Juan recibe la revelación final que muestra el triunfo definitivo de Cristo y el establecimiento de su reino eterno.',
  },
]

export const ENLACES = [
  {
    href: '/page/Figuras Bíblicas/templo-figuras.html',
    titulo: 'Templo y sus figuras',
    descripcion:
      'El tabernáculo y el templo son tipos poderosos de Cristo y de la iglesia, revelando la presencia de Dios entre su pueblo.',
  },
  {
    href: '/page/Figuras Bíblicas/temple-3d.html',
    titulo: 'Templo en 3D',
    descripcion:
      'Modelo tridimensional interactivo del templo de Salomón para explorar su estructura y simbolismo en detalle.',
  },
  {
    href: '/page/Figuras Bíblicas/nombres-simbologia.html',
    titulo: 'Nombres y simbología',
    descripcion:
      'Los nombres en la Biblia contienen profundos significados simbólicos que revelan aspectos del carácter y propósito divino.',
  },
  {
    href: '/page/Figuras Bíblicas/sacrificios-figuras.html',
    titulo: 'Sacrificios y figuras',
    descripcion:
      'El sistema sacrificial del AT prefigura el sacrificio perfecto de Cristo en la cruz, revelando aspectos de su obra expiatoria.',
  },
  {
    href: '/page/Figuras Bíblicas/figuras-cristo.html',
    titulo: 'Figuras de Cristo',
    descripcion:
      'Personajes, objetos y eventos del AT que prefiguran a Cristo, revelando diferentes aspectos de su persona y ministerio.',
  },
  {
    href: '/page/Figuras Bíblicas/tipologia-cantares.html',
    titulo: 'Tipología de Cantares',
    descripcion:
      'El Cantar de los Cantares como poema nupcial que simboliza la relación de amor entre Cristo y su iglesia.',
  },
  {
    href: '/page/Figuras Bíblicas/imagen-de-fe.html',
    titulo: 'Galería bíblica',
    descripcion:
      'Galería de 125 ilustraciones originales que recorre las escenas más reconocidas de la Biblia, de Génesis a Apocalipsis.',
  },
]

export const libro = (id: string) => LIBROS.find((l) => l.id === id)

export const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/** Puentes en los que participa un libro. */
export const puentesDe = (id: string) => PUENTES.filter((p) => p.at.libro === id || p.nt.libro === id)
