/*
 * Texto de la página Diccionarios y comentarios bíblicos, copiado tal cual de la página original
 * (page/Estudios Exegéticos/diccionarios-comentarios.html), sin añadir ni cambiar nada, salvo:
 * - el título de Vine sin « — Vine» (pedido del usuario: sin guion largo; el autor ya va en su línea);
 * - el enlace de hebreo bíblico sin los parámetros de anuncios (utm, gclid).
 */

export type Idioma = 'hebreo' | 'arameo' | 'griego'

export const PORTADA = {
  titulo: 'Diccionarios y comentarios bíblicos',
  intro:
    'Explora una extensa colección de recursos exegéticos para profundizar en el estudio de las Sagradas Escrituras. Estos recursos te ayudarán a comprender mejor el contexto histórico, lingüístico y teológico de la Palabra de Dios.',
}

export const PESTANAS = ['Diccionarios bíblicos', 'Comentarios bíblicos', 'Por idioma original']

export const NOMBRE_IDIOMA: Record<Idioma, string> = { hebreo: 'Hebreo', griego: 'Griego', arameo: 'Arameo' }

export const GRUPOS: {
  id: string
  titulo: string
  intro: string
  recursos: { titulo: string; autor: string; texto: string; idiomas: Idioma[]; url: string }[]
}[] = [
  {
    id: 'diccionarios',
    titulo: 'Diccionarios bíblicos',
    intro: 'Recursos para la comprensión de términos, conceptos y nombres en las Escrituras',
    recursos: [
      {
        titulo: 'Diccionario expositivo de palabras del Antiguo y Nuevo Testamento',
        autor: 'W. E. Vine',
        texto:
          'Una obra clásica que expone el significado y uso de términos hebreos y griegos que se traducen a una misma palabra en español, permitiendo discernir matices importantes del texto original.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://ia600801.us.archive.org/0/items/TX12VIN/TX12-VIN.pdf',
      },
      {
        titulo: 'Diccionario Strong de palabras hebreas y griegas',
        autor: 'James Strong',
        texto:
          'Un sistema de referencia numérica que permite identificar cada palabra del texto original, ideal para quienes no conocen los idiomas bíblicos pero desean profundizar en su significado.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://dn790006.ca.archive.org/0/items/diccionario-strong-de-palabras-aty-nt/Diccionario_Strong_de_Palabras_ATyNT.pdf',
      },
      {
        titulo: 'Diccionario teológico del Nuevo Testamento',
        autor: 'Kittel y Friedrich',
        texto:
          'Una obra monumental que analiza el significado teológico de los términos griegos del Nuevo Testamento en su contexto histórico y cultural.',
        idiomas: ['griego'],
        url: 'https://www.elolivo.net/LIBROS/DiccionarioTeologicoDelNT-Compendio-Kittel.pdf',
      },
      {
        titulo: 'Nuevo diccionario bíblico ilustrado',
        autor: 'Samuel Vila y Santiago Escuain',
        texto:
          'Un recurso completo con definiciones, ilustraciones y mapas que ayudan a comprender la geografía, costumbres y términos bíblicos.',
        idiomas: ['hebreo', 'arameo', 'griego'],
        url: 'https://biblia.com/api/plugins/embeddedpreview?resourceName=LLS:NDBIL&layout=minimal&historybuttons=false&navigationbox=false&sharebutton=false',
      },
      {
        titulo: 'Diccionario bíblico arqueológico',
        autor: 'Charles F. Pfeiffer',
        texto:
          'Integra los descubrimientos arqueológicos con la exégesis bíblica, iluminando el contexto histórico y cultural de las Escrituras.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.elolivo.net/LIBROS/DiccionarioArqueologico-Pfeiffer.pdf',
      },
      {
        titulo: 'Diccionario bíblico Mundo Hispano',
        autor: 'J. D. Douglas y Merrill C. Tenney',
        texto:
          'Una obra adaptada al mundo hispanohablante que ofrece información detallada sobre personas, lugares y conceptos bíblicos.',
        idiomas: ['hebreo', 'arameo', 'griego'],
        url: 'https://static1.squarespace.com/static/5a0baf80d55b4191403a30b1/t/5a6a6a9c652dea69077dd79d/1516923570647/DICCIONARIO+BIBLICO+MUNDO+HISPANO.pdf',
      },
      {
        titulo: 'Diccionario de figuras de dicción en la Biblia',
        autor: 'E. W. Bullinger',
        texto:
          'Un recurso único que cataloga y explica las diversas figuras retóricas y literarias utilizadas en las Escrituras.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.elolivo.net/LIBROS/DiccionarioDeFigurasDeDiccion-Bullinger-Lacueva.pdf',
      },
      {
        titulo: 'Diccionario de hebreo bíblico',
        autor: 'Moisés Chávez',
        texto:
          'Una obra diseñada específicamente para estudiantes hispanohablantes que desean entender el significado de las palabras hebreas del Antiguo Testamento.',
        idiomas: ['hebreo'],
        url: 'https://www.elolivo.net/LIBROS/DiccionarioDeHebreoBiblico-MoisesChavez.pdf',
      },
      {
        titulo: 'Gran diccionario enciclopédico de la Biblia',
        autor: 'Alfonso Ropero (ed.)',
        texto:
          'Una obra completa y actualizada que reúne los más recientes descubrimientos arqueológicos y aportes de la investigación bíblica moderna.',
        idiomas: ['hebreo', 'arameo', 'griego'],
        url: 'https://religion.antropo.es/_libros/biblioteca/Gran-diccionario-enciclopedico-de-la-Biblia.pdf',
      },
      {
        titulo: 'Diccionario bíblico Wycliffe',
        autor: 'Charles F. Pfeiffer, Howard F. Vos y John Rea',
        texto:
          'Una obra de referencia que combina erudición bíblica con claridad de exposición, ideal para estudiantes y maestros de la Biblia.',
        idiomas: ['hebreo', 'arameo', 'griego'],
        url: 'https://semeandoestrelassite.wordpress.com/wp-content/uploads/2017/08/dicionc3a1rio-bc3adblico-wycliffe-charles-f-pfeiffer-howard-f.pdf',
      },
      {
        titulo: 'Diccionario de teología bíblica',
        autor: 'Xavier Léon-Dufour',
        texto:
          'Un análisis profundo de los principales temas teológicos de la Biblia, examinando su desarrollo a lo largo de la historia de la salvación.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.idyanunciad.net/DUFOUR/cartel_vocabulario.htm',
      },
      {
        titulo: 'Nuevo diccionario de la Biblia',
        autor: 'J. D. Douglas y N. Hillyer',
        texto:
          'Una obra actualizada con los más recientes descubrimientos arqueológicos y avances en los estudios bíblicos.',
        idiomas: ['hebreo', 'arameo', 'griego'],
        url: 'https://biblia.com/api/plugins/embeddedpreview?resourceName=LLS:14.0.19&layout=minimal&historybuttons=false&navigationbox=false&sharebutton=false',
      },
      {
        titulo: 'Diccionario bíblico',
        autor: 'Cimiento Estable',
        texto:
          'Un recurso práctico con definiciones claras de los términos bíblicos más importantes, accesible para todos los niveles de estudio.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://cimientoestable.org/files/Diccionario_Biblico.pdf',
      },
      {
        titulo: 'Diccionario bíblico Certeza',
        autor: 'F. F. Bruce y R. K. Harrison',
        texto:
          'Una referencia confiable que equilibra la erudición académica con la aplicación práctica para el cristiano contemporáneo.',
        idiomas: ['hebreo', 'arameo', 'griego'],
        url: 'https://archive.org/details/DiccionarioBiblicoCerteza',
      },
      {
        titulo: 'Diccionario enciclopédico de exégesis y teología bíblica',
        autor: 'Walter Kasper (ed.)',
        texto:
          'Una obra completa que ofrece información actualizada sobre métodos exegéticos, contextos históricos y conceptos teológicos fundamentales para el estudio bíblico.',
        idiomas: ['hebreo', 'arameo', 'griego'],
        url: 'https://www.scribd.com/document/397343355/02-Diccionario-Enciclopedico-de-Exegesis-y-Teologia-Biblica-Tomo-1-A-H-Walter-Kasper-pdf',
      },
    ],
  },
  {
    id: 'comentarios',
    titulo: 'Comentarios bíblicos',
    intro: 'Análisis exegéticos y hermenéuticos de los textos sagrados',
    recursos: [
      {
        titulo: 'Comentario bíblico Mundo Hispano',
        autor: 'Editorial Mundo Hispano',
        texto:
          'Una serie completa de comentarios escritos originalmente en español, pensados para el contexto latinoamericano con sólida base exegética.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.cristianos-jah.online/textos-libros/Levitico-Numeros-y-Deuteronomio-Tomo-3.pdf',
      },
      {
        titulo: 'Comentario bíblico Matthew Henry',
        autor: 'Matthew Henry',
        texto:
          'Un clásico de la literatura exegética que combina análisis textual con aplicaciones devocionales, escrito en el siglo XVIII pero aún vigente.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.bibliatodo.com/comentario-biblico/version/matthew-henry',
      },
      {
        titulo: 'Comentario al Nuevo Testamento',
        autor: 'William Barclay',
        texto:
          'Una serie de estudios detallados que iluminan el contexto histórico y cultural del Nuevo Testamento, accesibles para el lector común.',
        idiomas: ['griego'],
        url: 'https://biblia.com/api/plugins/embeddedpreview?resourceName=LLS:COMNTBARCLAY#',
      },
      {
        titulo: 'Comentario bíblico del Antiguo Testamento',
        autor: 'C. F. Keil y F. Delitzsch',
        texto:
          'Una obra monumental que profundiza en los aspectos lingüísticos, históricos y teológicos del Antiguo Testamento desde una perspectiva conservadora.',
        idiomas: ['hebreo', 'arameo'],
        url: 'https://escriturayverdad.cl/wp-content/uploads/2021/08/comentario-al-texto-hebreo.pdf',
      },
      {
        titulo: 'Comentario exegético del texto griego del NT',
        autor: 'Samuel Pérez Millos',
        texto:
          'Un análisis detallado del texto griego del Nuevo Testamento, versículo por versículo, con énfasis en la gramática y sintaxis original.',
        idiomas: ['griego'],
        url: 'https://archive-org.translate.goog/details/10.-samuel-perez-millos-comentario-exegetivo-al-texto-griego-del-nuevo-testamento-filipenses?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=tc',
      },
      {
        titulo: 'Comentario bíblico Beacon',
        autor: 'Tomo diez en uno',
        texto:
          'Un comentario que ofrece una interpretación wesleyana-arminiana de las Escrituras, con énfasis en la aplicación práctica y la santidad.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.scribd.com/doc/271359876/Comentario-Biblico-Beacon-Tomo-1',
      },
      {
        titulo: 'Comentario bíblico Continente Nuevo',
        autor: 'Varios autores',
        texto:
          'Un comentario escrito por autores latinoamericanos que aborda los textos bíblicos desde la perspectiva y realidad de América Latina.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.academia.edu/29694038/COMENTARIO_BIBLICO_DEL_CONTINENTE_NUEVO',
      },
      {
        titulo: 'Comentario exegético-práctico del NT',
        autor: 'Alfred E. Tuggy',
        texto:
          'Un comentario que combina el análisis exegético riguroso con aplicaciones prácticas para la vida cristiana y el ministerio.',
        idiomas: ['griego'],
        url: 'https://regresandoalabiblia.com/wp-content/uploads/2014/07/exegesis-del-nuevo-testamento-griego-por-willie-a-digital.pdf',
      },
      {
        titulo: 'Comentario del Antiguo Testamento Andamio',
        autor: 'Varios autores',
        texto:
          'Una serie de comentarios que buscan explicar el texto del Antiguo Testamento con rigor académico pero de manera accesible para lectores no especializados.',
        idiomas: ['hebreo'],
        url: 'https://www.scribd.com/document/633311220/14-Raymond-Brown-Comentario-Antiguo-Testamento-Andamio-Nehemias-pdf',
      },
      {
        titulo: 'Comentario MacArthur del Nuevo Testamento',
        autor: 'John MacArthur',
        texto:
          'Un comentario versículo por versículo que profundiza en el significado del texto desde una perspectiva conservadora y dispensacionalista.',
        idiomas: ['griego'],
        url: 'https://www.elolivo.net/LIBROS/Macarthur-Juan.pdf',
      },
      {
        titulo: 'Comentario al Nuevo Testamento',
        autor: 'William Hendriksen y Simon J. Kistemaker',
        texto:
          'Un comentario detallado del Nuevo Testamento desde una perspectiva reformada, con énfasis en la exégesis y la aplicación pastoral.',
        idiomas: ['griego'],
        url: 'https://fiet.opac.com.ar/pgmedia/PDFs/1-6570_D=%20kistemaker.%20Comentario%20del%20NT.%20Hechos.pdf',
      },
      {
        titulo: 'Comentario histórico-cultural de la Biblia',
        autor: 'Craig S. Keener',
        texto:
          'Un recurso que ilumina el contexto histórico y cultural del Nuevo Testamento, facilitando la comprensión de pasajes difíciles.',
        idiomas: ['griego'],
        url: 'https://archive.org/details/craig-s.-keener-comentario-del-contexto-cultural-de-la-biblia-nuevo-testamento',
      },
      {
        titulo: 'Comentario bíblico Carroll',
        autor: 'B. H. Carroll',
        texto:
          'Un comentario clásico bautista que aborda cada libro de la Biblia con profundidad teológica y aplicación pastoral.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.scribd.com/document/710813910/Comentario-Biblico-B-H-Carrol-B-H-Carroll',
      },
      {
        titulo: 'Comentario bíblico Moody',
        autor: 'Varios autores',
        texto:
          'Un comentario escrito por un equipo de eruditos evangélicos que combina la investigación académica con aplicaciones prácticas.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://www.scribd.com/document/391769861/COMENTARIO-BIBLICO-MOODY-N-T',
      },
      {
        titulo: 'Comentario bíblico de William McDonald: AT y NT',
        autor: 'William McDonald',
        texto:
          'Una serie de comentarios exegéticos que analizan cada libro de la Biblia con atención al significado original y su relevancia contemporánea.',
        idiomas: ['hebreo', 'griego'],
        url: 'https://ucis.us/PDF/Comentario-Biblico-de-William-McDonald-AT-NT.pdf',
      },
    ],
  },
]

export const VER_DETALLES = 'Ver detalles'

export const ORIGINALES = {
  titulo: 'Recursos por idioma original',
  intro: 'Herramientas especializadas para el estudio de los textos en sus idiomas originales',
  idiomas: [
    {
      titulo: 'Hebreo bíblico',
      texto:
        'Recursos para el estudio del idioma original del Antiguo Testamento, incluyendo gramáticas, léxicos y herramientas de análisis morfológico.',
      url: 'https://lp.israelbiblicalstudies.com/lp-iibs-biblical-hebrew-bib_hebrew-you-know-es.html',
      enlace: 'Ver recursos',
    },
    {
      titulo: 'Arameo bíblico',
      texto:
        'Herramientas para comprender las secciones arameas de Daniel y Esdras, así como referencias arameas en el Nuevo Testamento.',
      url: 'https://israelbiblicalstudies.com/es/biblical-languages/biblical-aramaic/',
      enlace: 'Ver recursos',
    },
    {
      titulo: 'Griego koiné',
      texto:
        'Recursos especializados para el estudio del griego del Nuevo Testamento, desde niveles básicos hasta avanzados de análisis lingüístico.',
      url: 'https://israelbiblicalstudies.com/es/biblical-languages/biblical-greek-part-1/',
      enlace: 'Ver recursos',
    },
  ],
}

export const VERSICULO = {
  texto:
    '“Así será mi palabra que sale de mi boca; no volverá a mí vacía, sino que hará lo que yo quiero, y será prosperada en aquello para que la envié.”',
  cita: 'Isaías 55:11',
}
