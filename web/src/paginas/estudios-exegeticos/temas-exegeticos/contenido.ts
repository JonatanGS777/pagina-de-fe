/*
 * Texto de la página Temas exegéticos, copiado tal cual de la página original
 * (page/Estudios Exegéticos/temas-exegeticos.html), sin añadir ni cambiar nada.
 */

export const PORTADA = {
  seccion: 'Estudios exegéticos',
  titulo: 'Temas exegéticos',
  lema: 'Explorando la profundidad de las Escrituras a través del análisis detallado del texto original',
}

export const INTRO = {
  titulo: '¿Qué es la exégesis?',
  texto:
    'La exégesis bíblica es el estudio meticuloso del texto original de las Escrituras para descubrir su significado histórico, literario y teológico. Este proceso nos permite entender lo que el texto significaba para sus primeros receptores y cómo esa verdad se aplica a nuestra vida hoy. A través de un análisis cuidadoso del contexto, el lenguaje y la estructura del texto, podemos extraer con fidelidad el mensaje de Dios para su pueblo.',
}

export const FILTROS = [
  { id: 'all', nombre: 'Todos' },
  { id: 'antiguo-testamento', nombre: 'Antiguo Testamento' },
  { id: 'nuevo-testamento', nombre: 'Nuevo Testamento' },
  { id: 'epistolas', nombre: 'Epístolas' },
  { id: 'evangelios', nombre: 'Evangelios' },
  { id: 'historia', nombre: 'Historia Bíblica' },
]

/** imagen: /images/{imagen}.webp; id: el archivo del estudio (cantarcantares → cantarcantares.html). */
export const ESTUDIOS = [
  {
    id: 'cantarcantares',
    categorias: ['antiguo-testamento'],
    etiqueta: 'Antiguo Testamento',
    imagen: 'cantares-exegesis',
    alt: 'Cantar de los Cantares',
    titulo: 'Exégesis del Cantar de los Cantares',
    texto:
      'Un análisis detallado del capítulo 3 de este poema hebreo, explorando sus imágenes del amor y su significado en las tradiciones judía y cristiana.',
    lectura: '25 min. de lectura',
    enlace: 'Leer estudio',
  },
  {
    id: 'hebreos7',
    categorias: ['nuevo-testamento', 'epistolas'],
    etiqueta: 'Nuevo Testamento',
    imagen: 'hebreos-melquisedec',
    alt: 'Hebreos 7',
    titulo: 'El sacerdocio según el orden de Melquisedec',
    texto:
      'Estudio profundo de Hebreos 7, analizando la figura de Melquisedec y la superioridad del sacerdocio de Cristo sobre el sistema levítico.',
    lectura: '30 min. de lectura',
    enlace: 'Leer estudio',
  },
  {
    id: 'mateo24',
    categorias: ['nuevo-testamento', 'evangelios'],
    etiqueta: 'Evangelios',
    imagen: 'discurso-monte-olivos',
    alt: 'Mateo 24',
    titulo: 'El discurso del monte de los Olivos',
    texto:
      'Análisis escatológico de Mateo 24, donde Jesús habla sobre la destrucción del templo, el fin de los tiempos y su segunda venida.',
    lectura: '35 min. de lectura',
    enlace: 'Leer estudio',
  },
  {
    id: 'romanos11',
    categorias: ['nuevo-testamento', 'epistolas'],
    etiqueta: 'Epístolas',
    imagen: 'israel-plan-divino',
    alt: 'Romanos 11',
    titulo: 'El futuro de Israel en el plan de Dios',
    texto:
      'Exégesis profunda de Romanos 11, analizando la relación entre judíos y gentiles en el plan divino de salvación y el misterio de la restauración de Israel.',
    lectura: '28 min. de lectura',
    enlace: 'Leer estudio',
  },
  {
    id: 'templo',
    categorias: ['historia', 'antiguo-testamento'],
    etiqueta: 'Historia bíblica',
    imagen: 'templo-historia',
    alt: 'Templo y Sacerdocio',
    titulo: 'Templo, sacerdocio e historia bíblica',
    texto:
      'Un recorrido por los templos de Jerusalén, los lugares altos, los Macabeos, la comunidad de Qumrán y el ministerio de Juan el Bautista.',
    lectura: '32 min. de lectura',
    enlace: 'Leer estudio',
  },
]

export const VERSICULO = {
  texto:
    '"Procura con diligencia presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse, que usa bien la palabra de verdad."',
  cita: '2 Timoteo 2:15',
}

export const INVITACION = {
  titulo: '¿Te interesa profundizar en las Escrituras?',
  texto:
    'Te invitamos a unirte a nuestros estudios bíblicos donde examinamos la Palabra de Dios en sus idiomas originales para descubrir su verdadero significado y aplicarlo a nuestras vidas.',
  botones: [
    { href: '/page/Estudios Exegéticos/meditacion-palabra.html', texto: 'Métodos de estudio' },
    { href: '/page/Estudios Exegéticos/lectura-anual.html', texto: 'Plan de lectura' },
  ],
}
