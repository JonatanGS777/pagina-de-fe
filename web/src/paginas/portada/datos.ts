// Contenido de la portada, el mismo que tenía index.html.

export interface Enlace {
  texto: string
  href: string
}

export interface GrupoMenu {
  titulo: string
  enlaces: Enlace[]
}

const fb = (carpeta: string, archivo: string) => `/page/${carpeta}/${archivo}`

export const MENU: GrupoMenu[] = [
  {
    titulo: 'Figuras bíblicas',
    enlaces: [
      { texto: 'Antiguo y Nuevo Testamento', href: fb('Figuras Bíblicas', 'at-a-nt.html') },
      { texto: 'Los nombres y su simbología', href: fb('Figuras Bíblicas', 'nombres-simbologia.html') },
      { texto: 'El templo y sus figuras', href: fb('Figuras Bíblicas', 'templo-figuras.html') },
      { texto: 'El tabernáculo y sus figuras', href: fb('Figuras Bíblicas', 'tabernaculo-figuras.html') },
      { texto: 'Los sacrificios y sus figuras', href: fb('Figuras Bíblicas', 'sacrificios-figuras.html') },
      { texto: 'Tipología del Cantar de los Cantares', href: fb('Figuras Bíblicas', 'tipologia-cantares.html') },
      { texto: 'Figuras de Cristo', href: fb('Figuras Bíblicas', 'figuras-cristo.html') },
      { texto: 'Galería bíblica', href: fb('Figuras Bíblicas', 'imagen-de-fe.html') },
    ],
  },
  {
    titulo: 'Falsas doctrinas',
    enlaces: [
      { texto: 'Falsas doctrinas', href: fb('Falsas Doctrinas', 'falsasdoctrinas.html') },
      { texto: 'Gnosticismos en la Biblia', href: fb('Falsas Doctrinas', 'gnosticismos.html') },
      { texto: 'Filosofías griegas', href: fb('Falsas Doctrinas', 'filosofias-griegas.html') },
      { texto: 'Masonería', href: fb('Falsas Doctrinas', 'masoneria.html') },
      { texto: 'Sociedades secretas', href: fb('Falsas Doctrinas', 'sociedades-secretas.html') },
      { texto: 'Sectas anticristianas', href: fb('Falsas Doctrinas', 'sectas-anticristianas.html') },
      { texto: 'Pseudoprofetas', href: fb('Falsas Doctrinas', 'pseudoprofetas.html') },
    ],
  },
  {
    titulo: 'Estudios exegéticos',
    enlaces: [
      { texto: 'Temas exegéticos', href: fb('Estudios Exegéticos', 'temas-exegeticos.html') },
      { texto: 'Hebreos 7', href: fb('Estudios Exegéticos', 'hebreos7.html') },
      { texto: 'Mateo 24', href: fb('Estudios Exegéticos', 'mateo24.html') },
      { texto: 'Romanos 11', href: fb('Estudios Exegéticos', 'romanos11.html') },
      { texto: 'Templo, sacerdocio e historia', href: fb('Estudios Exegéticos', 'templo.html') },
      { texto: 'Hebreo, arameo y griego en la Biblia', href: fb('Estudios Exegéticos', 'idiomas-biblia.html') },
      { texto: 'Enlaces de recursos', href: fb('Estudios Exegéticos', 'enlaces-recursos.html') },
      { texto: 'Diccionarios y comentarios', href: fb('Estudios Exegéticos', 'diccionarios-comentarios.html') },
      { texto: 'Software bíblico', href: fb('Estudios Exegéticos', 'software-biblico.html') },
      { texto: 'Meditación en la Palabra', href: fb('Estudios Exegéticos', 'meditacion-palabra.html') },
      { texto: 'Lectura anual', href: fb('Estudios Exegéticos', 'lectura-anual.html') },
    ],
  },
  {
    titulo: 'Tiempo del fin',
    enlaces: [
      { texto: 'Introducción al tiempo del fin', href: fb('Tiempo del Fin', 'introduccion.html') },
      { texto: 'Escatología', href: fb('Tiempo del Fin', 'escatologia.html') },
      { texto: 'Profecías cumplidas', href: fb('Tiempo del Fin', 'profecias-cumplidas.html') },
      { texto: 'Nuevo orden mundial', href: fb('Tiempo del Fin', 'nuevo-orden-mundial.html') },
      { texto: 'Noticias del fin', href: fb('Tiempo del Fin', 'noticias-fin.html') },
      { texto: 'Reptilianos y el Consejo de los 13', href: fb('Tiempo del Fin', 'reptilianos-consejo-13.html') },
      { texto: 'Líneas de sangre Illuminati', href: fb('Tiempo del Fin', 'lineas-sangre-illuminati.html') },
    ],
  },
  {
    titulo: 'Época de Jesús',
    enlaces: [
      { texto: 'Estudio contemporáneo', href: fb('Época de Jesús', 'estudio-contemporaneo.html') },
      { texto: 'Contexto histórico', href: fb('Época de Jesús', 'contexto-historico.html') },
      { texto: 'Grupos religiosos', href: fb('Época de Jesús', 'grupos-religiosos.html') },
      { texto: 'Estudios de contexto', href: fb('Época de Jesús', 'recursos-academicos.html') },
      { texto: 'Apología cristiana', href: fb('Época de Jesús', 'apologia-cristiana.html') },
    ],
  },
  {
    titulo: 'Estudios bíblicos',
    enlaces: [
      { texto: 'Doctrina básica', href: fb('Estudios Bíblicos', 'doctrina-basica.html') },
      { texto: 'Doctrina intermedia', href: fb('Estudios Bíblicos', 'doctrina-intermedia.html') },
      { texto: 'Doctrina avanzada', href: fb('Estudios Bíblicos', 'doctrina-avanzada.html') },
      { texto: 'Revelación del Espíritu', href: fb('Estudios Bíblicos', 'revelacion-espiritu.html') },
      { texto: 'Devocionales', href: fb('Estudios Bíblicos', 'devocionales.html') },
      { texto: 'El águila y los cinco ministerios', href: fb('Estudios Bíblicos', 'aguila-cinco-ministerios.html') },
    ],
  },
]

export const TARJETAS = [
  {
    titulo: 'Figuras bíblicas',
    imagen: '/images/figuras-biblicas.jpg',
    texto: 'Explora el significado profundo de las figuras y personajes más importantes de la Biblia.',
    href: fb('Figuras Bíblicas', 'at-a-nt.html'),
  },
  {
    titulo: 'Estudios exegéticos',
    imagen: '/images/estudios-exgeticos.jpg',
    texto: 'Descubre la profundidad de las Escrituras a través del análisis detallado de los textos originales.',
    href: fb('Estudios Exegéticos', 'temas-exegeticos.html'),
  },
  {
    titulo: 'Estudios bíblicos',
    imagen: '/images/estudios-biblicos.jpg',
    texto: 'Sumérgete en las enseñanzas fundamentales de la fe cristiana a través de estudios bíblicos profundos.',
    href: fb('Estudios Bíblicos', 'doctrina-basica.html'),
  },
]

export const ENLACES_RAPIDOS: Enlace[] = [
  { texto: 'Figuras bíblicas', href: fb('Figuras Bíblicas', 'at-a-nt.html') },
  { texto: 'Falsas doctrinas', href: fb('Falsas Doctrinas', 'falsasdoctrinas.html') },
  { texto: 'Estudios exegéticos', href: fb('Estudios Exegéticos', 'temas-exegeticos.html') },
  { texto: 'Tiempo del fin', href: fb('Tiempo del Fin', 'introduccion.html') },
  { texto: 'Época de Jesús', href: fb('Época de Jesús', 'estudio-contemporaneo.html') },
  { texto: 'Estudios bíblicos', href: fb('Estudios Bíblicos', 'doctrina-basica.html') },
]
