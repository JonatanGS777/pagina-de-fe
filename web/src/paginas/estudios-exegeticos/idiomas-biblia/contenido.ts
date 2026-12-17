/*
 * Texto de la página Los idiomas originales de la Biblia, copiado tal cual de la página original
 * (page/Estudios Exegéticos/idiomas-biblia.html), sin añadir ni cambiar nada. Se dejan fuera solo las
 * etiquetas del diseño viejo («Políglota de Alejandría», «Folio I, II, III»). Los enlaces de los cursos
 * van sin los parámetros de seguimiento de YouTube (si=…).
 */

export const PORTADA = {
  titulo: 'Los idiomas originales de la Biblia',
  texto:
    'Explorando el hebreo, el arameo y el griego para conocer la profundidad de la Palabra de Dios en sus textos originales.',
  boton: 'Descubrir los idiomas',
}

export const POR_QUE = {
  titulo: '¿Por qué estudiar los idiomas bíblicos?',
  texto:
    'El conocimiento de los idiomas originales nos permite apreciar las Escrituras con mayor profundidad y precisión.',
  parrafos: [
    'Los textos bíblicos fueron escritos originalmente en tres idiomas principales: hebreo, arameo y griego. Comprender estos idiomas es fundamental para una interpretación más precisa y profunda de las Escrituras, ya que cada uno tiene características únicas que aportan matices que a menudo se pierden en la traducción.',
    'El estudio de los idiomas originales nos permite:',
  ],
  lista: [
    'Captar matices lingüísticos que se pierden en la traducción',
    'Entender mejor el contexto histórico y cultural de los textos',
    'Resolver ambigüedades y aclarar pasajes difíciles',
    'Profundizar en el significado teológico de palabras clave',
    'Apreciar la belleza literaria y la estructura de los textos originales',
  ],
}

export const VERSICULOS = [
  {
    texto: '"La hierba se seca, la flor se marchita, pero la palabra del Dios nuestro permanece para siempre."',
    ref: 'Isaías 40:8',
  },
  {
    texto:
      '"Nunca se apartará de tu boca este libro de la ley, sino que de día y de noche meditarás en él, para que guardes y hagas conforme a todo lo que en él está escrito; porque entonces harás prosperar tu camino, y todo te saldrá bien."',
    ref: 'Josué 1:8',
  },
]

export const TRES = {
  titulo: 'Los tres idiomas bíblicos',
  texto: 'Cada uno de estos idiomas tiene características únicas que nos permiten comprender mejor el mensaje bíblico.',
}

export type Lengua = 'hebreo' | 'arameo' | 'griego'

export const LENGUAS: Lengua[] = ['hebreo', 'arameo', 'griego']

export const IDIOMAS = [
  {
    imagen: '/images/hebreo-biblico-web.webp',
    alt: 'Hebreo bíblico',
    titulo: 'Hebreo bíblico',
    textos: [
      'El idioma principal del Antiguo Testamento, caracterizado por su profundidad simbólica y su estructura verbal dinámica que refleja acción y relación.',
      'Este idioma semítico es la clave para entender la visión del mundo israelita y las profundas conexiones teológicas del Antiguo Testamento.',
    ],
    boton: 'Explorar el hebreo',
    muestra: {
      cita: 'Génesis 1:1',
      texto: 'בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃',
      traduccion: 'En el principio creó Dios los cielos y la tierra.',
      referencia: 'Bereshit (Génesis) 1:1',
    },
    seccion: { titulo: 'El hebreo bíblico', texto: 'La lengua del Antiguo Testamento y del pueblo de Israel' },
  },
  {
    imagen: '/images/arameo-biblico-web.webp',
    alt: 'Arameo bíblico',
    titulo: 'Arameo bíblico',
    textos: [
      'Presente en partes de los libros de Daniel y Esdras, el arameo fue la lengua franca del Antiguo Oriente Próximo y el idioma cotidiano en tiempos de Jesús.',
      'Entender el arameo nos ayuda a comprender mejor el contexto cultural en el que vivió Jesús y las expresiones que utilizaba.',
    ],
    boton: 'Descubrir el arameo',
    muestra: {
      cita: 'Daniel 2:20',
      texto: 'עָנֵה דָנִיֵּאל וְאָמַר לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ מִן־עָלְמָא וְעַד־עָלְמָא דִּי חָכְמְתָא וּגְבוּרְתָא דִּי לֵהּ־הִיא',
      traduccion:
        'Daniel habló y dijo: Sea bendito el nombre de Dios por los siglos de los siglos, porque suyos son la sabiduría y el poder.',
      referencia: 'Daniel 2:20',
    },
    seccion: {
      titulo: 'El arameo bíblico',
      texto: 'El idioma de partes de Daniel y Esdras, y la lengua materna de Jesús',
    },
  },
  {
    imagen: '/images/griego-koine-web.webp',
    alt: 'Griego Koiné',
    titulo: 'Griego koiné',
    textos: [
      'El idioma del Nuevo Testamento, conocido como griego "común", fue la lengua internacional de comunicación en el mundo mediterráneo del siglo I.',
      'Su precisión y riqueza expresiva permitieron que el mensaje cristiano se transmitiera con claridad por todo el mundo antiguo.',
    ],
    boton: 'Estudiar el griego',
    muestra: {
      cita: 'Juan 1:1',
      texto: 'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.',
      traduccion: 'En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.',
      referencia: 'Juan 1:1',
    },
    seccion: { titulo: 'El griego koiné', texto: 'La lengua del Nuevo Testamento y del mundo helenístico' },
  },
]

export const HEBREO = {
  intro:
    'El hebreo bíblico es una lengua semítica caracterizada por su sistema de escritura consonántico y su rica estructura verbal. Algunas características importantes incluyen:',
  rasgos: [
    {
      titulo: 'Sistema consonántico',
      texto:
        'El hebreo original se escribía solo con consonantes. Las vocales se añadieron posteriormente mediante un sistema de signos diacríticos para facilitar la lectura.',
    },
    {
      titulo: 'Raíces triliterales',
      texto:
        'La mayoría de las palabras hebreas se derivan de raíces de tres consonantes, que tienen un significado básico modificado por patrones vocálicos, prefijos y sufijos.',
    },
    {
      titulo: 'Verbos dinámicos',
      texto:
        'El sistema verbal hebreo enfatiza la acción y el aspecto (completo o incompleto) más que el tiempo (pasado, presente o futuro), como ocurre en nuestras lenguas modernas.',
    },
    {
      titulo: 'Lenguaje visual',
      texto:
        'El hebreo es rico en imágenes concretas, metáforas y paralelismos, y refleja una visión del mundo más tangible y relacional que abstracta.',
    },
  ],
}

export const ARAMEO = {
  parrafos: [
    'El arameo es una lengua semítica estrechamente relacionada con el hebreo, que se convirtió en la lengua franca del Antiguo Oriente Próximo. En la Biblia, encontramos pasajes en arameo en:',
    'Jesús habló arameo como lengua materna, y algunas de sus palabras originales se conservan en los Evangelios:',
  ],
  lista: [
    'Daniel 2:4b–7:28',
    'Esdras 4:8–6:18; 7:12–26',
    'Jeremías 10:11',
    'Palabras y frases dispersas en el Nuevo Testamento',
  ],
  frases: [
    { frase: '"Talita cumi"', sentido: '"Niña, a ti te digo, levántate" (Marcos 5:41)' },
    {
      frase: '"Eloí, Eloí, ¿lama sabactani?"',
      sentido: '"Dios mío, Dios mío, ¿por qué me has desamparado?" (Marcos 15:34)',
    },
    { frase: '"Effatá"', sentido: '"Ábrete" (Marcos 7:34)' },
    { frase: '"Maranatha"', sentido: '"El Señor viene" o "Ven, Señor nuestro" (1 Corintios 16:22)' },
  ],
}

export const GRIEGO = {
  intro:
    'El griego koiné ("común") era el idioma internacional del mundo mediterráneo en el siglo I. Todo el Nuevo Testamento fue escrito en este idioma, que tiene características que lo hacen especialmente adecuado para expresar conceptos teológicos complejos:',
  rasgos: [
    {
      titulo: 'Precisión gramatical',
      texto:
        'El griego tiene un sistema muy preciso de tiempos verbales y casos nominales que permite expresar matices teológicos con gran exactitud.',
    },
    {
      titulo: 'Vocabulario amplio',
      texto:
        'Su rico vocabulario permitió a los escritores del Nuevo Testamento expresar conceptos teológicos complejos y abstractos con precisión.',
    },
    {
      titulo: 'Alcance universal',
      texto:
        'Como idioma internacional, el griego koiné permitió que el mensaje del evangelio se difundiera rápidamente por todo el mundo mediterráneo.',
    },
    {
      titulo: 'Influencia literaria',
      texto:
        'La estructura del griego koiné ha influido profundamente en el vocabulario teológico y filosófico occidental hasta nuestros días.',
    },
  ],
}

export const RECURSOS = {
  titulo: 'Recursos recomendados',
  texto: 'Herramientas y referencias esenciales para el estudio de los idiomas bíblicos',
  items: [
    {
      titulo: 'Biblia Todo',
      texto:
        'Portal completo con múltiples versiones bíblicas, herramientas de estudio, concordancias y recursos para profundizar en la Palabra de Dios.',
      url: 'https://www.bibliatodo.com/es',
      boton: 'Visitar sitio',
    },
    {
      titulo: 'Biblia Paralela',
      texto:
        'Compara versículos en diferentes versiones y lenguas originales lado a lado. Ideal para estudios comparativos y análisis de traducciones.',
      url: 'https://bibliaparalela.com/',
      boton: 'Comparar versiones',
    },
    {
      titulo: 'Léxico hebreo: YHWH',
      texto:
        'Análisis detallado del Tetragrámaton (YHWH), el nombre de Dios en hebreo. Incluye definiciones, concordancia y referencias bíblicas.',
      url: 'https://www.blueletterbible.org/lexicon/h3068/kjv/wlc/0-1/',
      boton: 'Explorar léxico',
    },
  ],
}

export const VIDEOS = {
  titulo: 'Cursos y videos recomendados',
  items: [
    {
      titulo: 'Hebreo bíblico para principiantes',
      texto:
        'Serie de lecciones para aprender el alfabeto, vocabulario básico y primeras estructuras gramaticales del hebreo bíblico.',
      lista: 'PLsYYt-OkIdlhDwTTfJ2AYV15GInYEFgcb',
      url: 'https://www.youtube.com/playlist?list=PLsYYt-OkIdlhDwTTfJ2AYV15GInYEFgcb',
      boton: 'Ver curso',
    },
    {
      titulo: 'Griego koiné: curso completo',
      texto:
        'Curso integral de griego del Nuevo Testamento. Aprende desde las bases hasta la traducción de pasajes completos.',
      lista: 'PLUzpOSlctlm9ucA8EzJ5KP3xdc3FyuJRD',
      url: 'https://www.youtube.com/playlist?list=PLUzpOSlctlm9ucA8EzJ5KP3xdc3FyuJRD',
      boton: 'Ver lista de reproducción',
    },
    {
      titulo: 'Arameo bíblico: fundamentos',
      texto:
        'Introducción al arameo bíblico, sus características y comparación con el hebreo. Incluye análisis de textos de Daniel y Esdras.',
      lista: 'PLSz8Nd4UjIs3B0S_5W-hTIVO_xP1hyG4w',
      url: 'https://www.youtube.com/playlist?list=PLSz8Nd4UjIs3B0S_5W-hTIVO_xP1hyG4w',
      boton: 'Ver lecciones',
    },
  ],
}
