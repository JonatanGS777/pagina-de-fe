/*
 * Texto de la página Enlaces y recursos bíblicos, copiado tal cual de la página original
 * (page/Estudios Exegéticos/enlaces-recursos.html), sin añadir ni cambiar nada. Solo se deja fuera
 * la etiqueta de la portada vieja («9 canales, luz que atraviesa vidrios distintos»), que describía el vitral.
 */

export const PORTADA = {
  titulo: 'Enlaces y recursos bíblicos',
  texto:
    'Descubre una amplia biblioteca de recursos y herramientas para profundizar en el estudio de la Palabra de Dios.',
  cita: {
    texto:
      '"Escudriñad las Escrituras; porque a vosotros os parece que en ellas tenéis la vida eterna; y ellas son las que dan testimonio de mí."',
    ref: 'Juan 5:39',
  },
}

export const MENSAJE = {
  titulo: 'Mensaje profético para el tiempo presente',
  texto:
    '"En este tiempo de confusión y tinieblas, mi palabra permanece como luz inmutable. Estoy levantando una generación de estudiosos que escudriñarán las Escrituras con diligencia y discernimiento, revelando verdades ocultas desde la fundación del mundo. Abriré tesoros de conocimiento para quienes buscan con corazón sincero. Lo que otros han pervertido, yo lo restauraré a su pureza original. No os conforméis con conocimientos superficiales, sino profundizad en mi palabra como quien busca tesoros preciosos."',
  versiculo: {
    texto: '"Fueron halladas tus palabras, y yo las comí; y tu palabra me fue por gozo y por alegría de mi corazón…"',
    ref: 'Jeremías 15:16',
  },
}

export const TELEGRAM = {
  titulo: 'Colecciones de Telegram',
  texto:
    'Accede a miles de recursos bíblicos, libros, comentarios y materiales de estudio a través de estos canales y grupos de Telegram.',
  subtitulo: 'Descubre una biblioteca virtual infinita',
  parrafos: [
    'Estos canales y grupos de Telegram ofrecen acceso a colecciones completas de recursos cristianos organizados por categorías, completamente gratuitos y accesibles desde cualquier dispositivo.',
    'Únete a comunidades de estudiosos de la Palabra y obtén miles de libros, comentarios bíblicos, concordancias, diccionarios y materiales de estudio que enriquecerán tu comprensión de las Escrituras.',
  ],
  rasgos: ['Libros electrónicos y PDF', 'Comentarios bíblicos', 'Cursos teológicos', 'Recursos en idiomas originales'],
}

export interface Canal {
  nombre: string
  texto: string
  datos: string[]
  url: string | null
  boton: string
}

export const GRUPOS: { id: string; titulo: string; canales: Canal[] }[] = [
  {
    id: 'biblias',
    titulo: 'Biblias y textos originales',
    canales: [
      {
        nombre: 'Biblias digitales',
        texto:
          'Colección completa de Biblias en diferentes versiones, traducciones y formatos digitales. Incluye versiones de estudio, interlineales y en idiomas originales.',
        datos: ['+5.2K miembros', '+300 archivos'],
        url: 'https://t.me/BibliasDigital',
        boton: 'Unirse a Biblias digitales',
      },
      {
        nombre: 'Isaías 59:59',
        texto:
          'Recursos centrados en el estudio profundo de textos bíblicos, con énfasis en los idiomas originales y análisis exegético del Antiguo y Nuevo Testamento.',
        datos: ['+3.8K miembros', '+250 archivos'],
        url: 'https://t.me/isaias015959',
        boton: 'Unirse a Isaías 59:59',
      },
      {
        nombre: 'Libros y Biblias',
        texto:
          'Amplia colección de biblias de estudio, concordancias, léxicos y herramientas para el estudio de las Escrituras en sus idiomas originales.',
        datos: ['+7.5K miembros', '+450 archivos'],
        url: 'https://t.me/librosybiblias',
        boton: 'Unirse a Libros y Biblias',
      },
    ],
  },
  {
    id: 'libros',
    titulo: 'Libros y comentarios teológicos',
    canales: [
      {
        nombre: 'Libros de la Sana Doctrina',
        texto:
          'Extensa biblioteca digital con literatura teológica clásica y contemporánea. Comentarios bíblicos, teología sistemática y apologética cristiana.',
        datos: ['+10K miembros', '+1200 archivos'],
        url: 'https://t.me/librosdelasanadoctrina',
        boton: 'Unirse a Libros de la Sana Doctrina',
      },
      {
        nombre: 'Libros Cristianos PDF',
        texto:
          'Repositorio de miles de libros cristianos en formato PDF, organizados por autores, temas y épocas. Recursos de los mejores teólogos y maestros.',
        datos: ['+12K miembros', '+2000 archivos'],
        url: 'https://t.me/Libroscristianopdf',
        boton: 'Unirse a Libros Cristianos PDF',
      },
      {
        nombre: 'Iglesia Orgánica',
        texto:
          'Recursos orientados al estudio eclesiológico y la iglesia primitiva. Libros sobre discipulado, ministerio y la vida de la iglesia según el Nuevo Testamento.',
        datos: ['+6.2K miembros', '+500 archivos'],
        url: 'https://t.me/iglesiaorganica',
        boton: 'Unirse a Iglesia Orgánica',
      },
    ],
  },
  {
    id: 'comunidades',
    titulo: 'Comunidades de estudio',
    canales: [
      {
        nombre: 'Cristianos Evangélicos Oficial',
        texto:
          'Comunidad activa dedicada al intercambio de recursos, discusiones teológicas y materiales de estudio bíblico. Grupo ideal para resolver dudas y compartir conocimiento.',
        datos: ['+15K miembros', 'Comunidad activa'],
        url: 'https://t.me/CRISTIANOSEVANGELICOSOFICIAL',
        boton: 'Unirse a Cristianos Evangélicos',
      },
      {
        nombre: 'Estudiantes de la Palabra',
        texto:
          'Grupo enfocado en el estudio exegético y hermenéutico de las Escrituras. Ideal para quienes desean profundizar en el análisis de textos bíblicos con rigor académico.',
        datos: ['Nivel avanzado', 'Estudio de originales'],
        url: null,
        boton: 'Próximamente',
      },
      {
        nombre: 'Recursos Ministeriales',
        texto:
          'Canal con materiales específicos para líderes y ministros cristianos. Recursos homiléticos, estudios bíblicos preparados y herramientas para la enseñanza.',
        datos: ['Recursos ministeriales', 'Para líderes'],
        url: null,
        boton: 'Próximamente',
      },
    ],
  },
]
