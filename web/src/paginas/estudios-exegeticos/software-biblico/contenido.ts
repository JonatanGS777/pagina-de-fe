/*
 * Texto de la página Software bíblico, copiado tal cual de la página original
 * (page/Estudios Exegéticos/software-biblico.html), sin añadir ni cambiar nada.
 */

export const PORTADA = {
  cita: 'Efesios 6:17 · Hebreos 4:12',
  titulo: 'Software bíblico: la espada del Espíritu',
  texto:
    'Descubre las herramientas digitales más potentes para el estudio profundo de la Palabra de Dios en los idiomas originales y traducciones.',
}

export const SECCIONES = [
  {
    titulo: 'Herramientas del proyecto SWORD',
    texto:
      'El Proyecto SWORD ofrece un conjunto de software libre para el estudio bíblico avanzado que permite acceder a múltiples traducciones, comentarios y recursos.',
  },
  {
    titulo: 'Guía de instalación',
    texto: 'Sigue estos pasos para instalar y configurar las herramientas SWORD en tu dispositivo',
  },
  {
    titulo: 'Comparación de aplicaciones',
    texto: 'Encuentra la herramienta SWORD que mejor se adapte a tus necesidades de estudio',
  },
  {
    titulo: 'Características principales',
    texto: 'Descubre las funcionalidades que hacen de las herramientas SWORD opciones ideales para el estudio bíblico',
  },
  { titulo: 'Módulos por idioma', texto: 'SWORD ofrece recursos en los idiomas originales de las Escrituras' },
  {
    titulo: 'Recursos adicionales',
    texto: 'Enlaces y materiales complementarios para aprovechar al máximo las herramientas SWORD',
  },
  { titulo: 'Preguntas frecuentes', texto: 'Respuestas a las dudas más comunes sobre las herramientas SWORD' },
]

export const APLICACIONES = [
  {
    nombre: 'Xiphos',
    sub: 'Para Windows y Linux',
    rasgos: [
      'Interfaz gráfica avanzada e intuitiva',
      'Búsquedas exhaustivas en múltiples traducciones',
      'Comparación de versículos lado a lado',
      'Visualización de comentarios y diccionarios',
      'Integración de mapas bíblicos',
    ],
    url: 'http://xiphos.org/',
    boton: 'Descargar',
  },
  {
    nombre: 'BibleTime',
    sub: 'Multiplataforma',
    rasgos: [
      'Disponible para Windows, Mac y Linux',
      'Interfaz personalizable',
      'Estudio por libro, capítulo y versículo',
      'Sistema de marcado y anotaciones',
      'Gestión avanzada de módulos',
    ],
    url: 'https://bibletime.info/',
    boton: 'Descargar',
  },
  {
    nombre: 'AndBible',
    sub: 'Para Android',
    rasgos: [
      'Aplicación móvil completa para estudio bíblico',
      'Lectura completa sin conexión',
      'Textos en hebreo y griego con análisis',
      'Sincronización de notas y marcadores',
      'Lectura diaria programable',
    ],
    url: 'https://play.google.com/store/apps/details?id=net.bible.android.activity',
    boton: 'Descargar',
  },
]

export const VERSICULO = {
  texto: '"Lámpara es a mis pies tu palabra, y lumbrera a mi camino."',
  cita: 'Salmos 119:105',
}

export const PASOS: { titulo: string; texto: string; codigo?: string }[] = [
  {
    titulo: 'Descargar el software',
    texto:
      'Selecciona el programa que mejor se adapte a tus necesidades desde los enlaces oficiales que proporcionamos arriba.',
  },
  {
    titulo: 'Instalar la aplicación',
    texto:
      'Ejecuta el instalador y sigue las instrucciones en pantalla. En sistemas Linux, puedes usar los repositorios oficiales:',
    codigo: 'sudo apt install bibletime',
  },
  {
    titulo: 'Instalar módulos',
    texto:
      'Abre la aplicación y ve a la sección de administración de módulos para descargar Biblias, comentarios y diccionarios.',
  },
  {
    titulo: 'Configurar el entorno',
    texto:
      'Personaliza la interfaz, establece tus traducciones preferidas y configura las herramientas de estudio según tus necesidades.',
  },
]

export const TABLA = {
  encabezado: ['Característica', 'Xiphos', 'BibleTime', 'AndBible'],
  filas: [
    ['Plataformas', 'Windows, Linux', 'Windows, Mac, Linux', 'Android'],
    ['Soporte de textos originales', 'Completo', 'Completo', 'Completo'],
    ['Análisis morfológico', 'Avanzado', 'Avanzado', 'Básico'],
    ['Notas personales', 'Sí', 'Sí', 'Sí'],
    ['Mapas bíblicos', 'Incluidos', 'Descargables', 'Básicos'],
    ['Uso sin conexión', 'Completo', 'Completo', 'Completo'],
    ['Interfaz personalizable', 'Moderada', 'Alta', 'Básica'],
    ['Requisitos del sistema', 'Moderados', 'Bajos', 'Muy bajos'],
  ],
}

export const CARACTERISTICAS = [
  {
    titulo: 'Estudio de idiomas originales',
    texto:
      'Accede a los textos bíblicos en hebreo, arameo y griego con herramientas morfológicas y léxicas que permiten un análisis profundo del texto original.',
  },
  {
    titulo: 'Búsquedas avanzadas',
    texto:
      'Realiza búsquedas por palabra, frase, Strong, raíz lingüística y más, con opciones para refinar los resultados según tus necesidades de estudio.',
  },
  {
    titulo: 'Biblioteca de recursos',
    texto:
      'Accede a una amplia colección de comentarios, diccionarios, léxicos y herramientas de referencia para enriquecer tu estudio bíblico.',
  },
  {
    titulo: 'Comparación de versiones',
    texto:
      'Visualiza múltiples traducciones simultáneamente para obtener una comprensión más completa del texto bíblico y sus matices.',
  },
]

export const PESTANAS_IDIOMA = ['Hebreo', 'Arameo', 'Griego']

export const MODULOS = [
  {
    titulo: 'Recursos en hebreo',
    intro: 'El hebreo es el idioma principal del Antiguo Testamento. Con las herramientas SWORD, puedes:',
    items: [
      { t: 'Texto masorético', d: 'Accede al texto hebreo con puntuación y acentos.' },
      { t: 'Concordancia Strong', d: 'Consulta el significado de cada palabra hebrea.' },
      { t: 'Análisis morfológico', d: 'Estudia las formas verbales, sustantivos y construcciones.' },
      { t: 'Léxicos especializados', d: 'BDB, HALOT y más recursos para profundizar.' },
      { t: 'Audio de pronunciación', d: 'Aprende a pronunciar correctamente el texto bíblico.' },
    ],
    cierre:
      'Los módulos hebreos te permiten estudiar desde el Génesis hasta Malaquías en el idioma original, con herramientas que facilitan la comprensión incluso si no tienes un conocimiento avanzado del idioma.',
  },
  {
    titulo: 'Recursos en arameo',
    intro:
      'El arameo aparece en secciones del Antiguo Testamento, principalmente en Daniel y Esdras. Las herramientas incluyen:',
    items: [
      { t: 'Textos arameos', d: 'Fragmentos bíblicos en su idioma original.' },
      { t: 'Concordancia', d: 'Referencias cruzadas para palabras arameas.' },
      { t: 'Traducciones interlineales', d: 'Texto arameo con traducción paralela.' },
      { t: 'Recursos targúmicos', d: 'Acceso a traducciones antiguas arameas.' },
    ],
    cierre:
      'Aunque el arameo ocupa una porción menor de las Escrituras, estos recursos te permiten estudiar importantes pasajes proféticos y históricos en su idioma original.',
  },
  {
    titulo: 'Recursos en griego',
    intro: 'El griego koiné es el idioma del Nuevo Testamento. Las herramientas SWORD ofrecen:',
    items: [
      { t: 'Texto griego', d: 'diferentes ediciones críticas (NA28, SBL, texto bizantino, etc.).' },
      { t: 'Análisis gramatical', d: 'Declensiones, conjugaciones y sintaxis detallada.' },
      { t: 'Léxicos completos', d: 'BDAG, Louw-Nida, Thayer y otros recursos.' },
      { t: 'Diagramas sintácticos', d: 'Visualización de la estructura de las oraciones.' },
      { t: 'Análisis discursivo', d: 'Herramientas para estudiar la retórica del texto.' },
    ],
    cierre:
      'Los módulos griegos te permiten profundizar en el estudio del Nuevo Testamento, facilitando el acceso a herramientas que normalmente solo estarían disponibles para eruditos académicos.',
  },
]

export const RECURSOS = [
  {
    titulo: 'CrossWire Bible Society',
    tipo: 'Sitio oficial',
    texto: 'Organización matriz detrás del Proyecto SWORD. Ofrece documentación completa, módulos y soporte.',
    url: 'https://www.crosswire.org/',
    boton: 'Visitar sitio',
  },
  {
    titulo: 'Módulos adicionales',
    tipo: 'Repositorio',
    texto:
      'Colección de módulos bíblicos, comentarios, diccionarios y más recursos para instalar en tus aplicaciones SWORD.',
    url: 'https://www.crosswire.org/sword/modules/index.jsp',
    boton: 'Explorar módulos',
  },
  {
    titulo: 'Tutoriales en video',
    tipo: 'Canal de YouTube',
    texto:
      'Colección de videos instructivos sobre cómo instalar, configurar y utilizar eficazmente las distintas aplicaciones SWORD.',
    url: 'https://www.youtube.com/user/CrosswireBibleSociety',
    boton: 'Ver tutoriales',
  },
]

export const PREGUNTAS = [
  {
    p: '¿Es gratuito el software SWORD?',
    r: 'Sí, todas las herramientas principales del Proyecto SWORD son de código abierto y gratuitas. Esto incluye Xiphos, BibleTime, AndBible y otras. La filosofía del proyecto es hacer que el estudio bíblico profundo sea accesible para todos, independientemente de los recursos económicos.',
  },
  {
    p: '¿Necesito conexión a internet para usar estas aplicaciones?',
    r: 'Solo se necesita conexión a internet para la descarga inicial de la aplicación y de los módulos que desees utilizar. Una vez instaladas, todas las herramientas SWORD funcionan completamente sin conexión, lo que las hace ideales para lugares con conectividad limitada.',
  },
  {
    p: '¿Necesito saber hebreo o griego para usar estas herramientas?',
    r: 'No es necesario. Las herramientas SWORD están diseñadas para ser útiles tanto para principiantes como para eruditos. Incluyen recursos como números Strong, traducciones interlineales y léxicos que te permiten acceder al significado de los textos originales incluso sin conocimiento previo de los idiomas. Sin embargo, a medida que aprendas más, podrás aprovechar funciones más avanzadas.',
  },
  {
    p: '¿Puedo crear mis propios módulos o contribuir al proyecto?',
    r: 'Sí. El Proyecto SWORD es una iniciativa de código abierto que acepta contribuciones. Puedes crear tus propios módulos utilizando las herramientas disponibles en la documentación, contribuir con código a las aplicaciones o ayudar con traducciones y documentación. Visita el sitio oficial de CrossWire para obtener más información sobre cómo participar.',
  },
]
