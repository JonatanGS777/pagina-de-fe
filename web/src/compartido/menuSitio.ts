// Menú de las páginas de contenido, el mismo que tenían en su HTML.

export interface GrupoMenuSitio {
  titulo: string
  enlaces: { texto: string; href: string }[]
}

export const MENU_SITIO: GrupoMenuSitio[] = [
  {
    titulo: "Figuras Bíblicas",
    enlaces: [
      { texto: "AT a NT", href: "/page/Figuras Bíblicas/at-a-nt.html" },
      { texto: "Los nombres y su simbología", href: "/page/Figuras Bíblicas/nombres-simbologia.html" },
      { texto: "Templo y sus Figuras", href: "/page/Figuras Bíblicas/templo-figuras.html" },
      { texto: "El tabernáculo y sus figuras", href: "/page/Figuras Bíblicas/tabernaculo-figuras.html" },
      { texto: "Sacrificios y sus Figuras", href: "/page/Figuras Bíblicas/sacrificios-figuras.html" },
      { texto: "Tipología Cantares", href: "/page/Figuras Bíblicas/tipologia-cantares.html" },
      { texto: "Figuras de Cristo", href: "/page/Figuras Bíblicas/figuras-cristo.html" },
      { texto: "Galería bíblica", href: "/page/Figuras Bíblicas/imagen-de-fe.html" },
    ],
  },
  {
    titulo: "Falsas Doctrinas",
    enlaces: [
      { texto: "Falsas Doctrinas", href: "/page/Falsas Doctrinas/falsasdoctrinas.html" },
      { texto: "Gnosticismos en la Biblia", href: "/page/Falsas Doctrinas/gnosticismos.html" },
      { texto: "Filosofías Griegas", href: "/page/Falsas Doctrinas/filosofias-griegas.html" },
      { texto: "Masonería", href: "/page/Falsas Doctrinas/masoneria.html" },
      { texto: "Sociedades Secretas", href: "/page/Falsas Doctrinas/sociedades-secretas.html" },
      { texto: "Sectas Anticristianas", href: "/page/Falsas Doctrinas/sectas-anticristianas.html" },
      { texto: "Pseudoprofetas", href: "/page/Falsas Doctrinas/pseudoprofetas.html" },
    ],
  },
  {
    titulo: "Estudios Exegéticos",
    enlaces: [
      { texto: "Temas Exegéticos", href: "/page/Estudios Exegéticos/temas-exegeticos.html" },
      { texto: "Cantar de los Cantares", href: "/page/Estudios Exegéticos/cantarcantares.html" },
      { texto: "Hebreos 7", href: "/page/Estudios Exegéticos/hebreos7.html" },
      { texto: "Mateo 24", href: "/page/Estudios Exegéticos/mateo24.html" },
      { texto: "Romanos 11", href: "/page/Estudios Exegéticos/romanos11.html" },
      { texto: "Templo, sacerdocio e historia", href: "/page/Estudios Exegéticos/templo.html" },
      { texto: "Hebreo, Arameo y Griego", href: "/page/Estudios Exegéticos/idiomas-biblia.html" },
      { texto: "Enlaces de Recursos", href: "/page/Estudios Exegéticos/enlaces-recursos.html" },
      { texto: "Diccionarios y Comentarios", href: "/page/Estudios Exegéticos/diccionarios-comentarios.html" },
      { texto: "Software Bíblico", href: "/page/Estudios Exegéticos/software-biblico.html" },
      { texto: "Meditación en la Palabra", href: "/page/Estudios Exegéticos/meditacion-palabra.html" },
      { texto: "Lectura Anual", href: "/page/Estudios Exegéticos/lectura-anual.html" },
    ],
  },
  {
    titulo: "Tiempo del Fin",
    enlaces: [
      { texto: "Introducción", href: "/page/Tiempo del Fin/introduccion.html" },
      { texto: "Escatología", href: "/page/Tiempo del Fin/escatologia.html" },
      { texto: "Profecías Cumplidas", href: "/page/Tiempo del Fin/profecias-cumplidas.html" },
      { texto: "Nuevo Orden Mundial", href: "/page/Tiempo del Fin/nuevo-orden-mundial.html" },
      { texto: "Noticias del Fin", href: "/page/Tiempo del Fin/noticias-fin.html" },
      { texto: "Reptilianos y Consejo de los 13", href: "/page/Tiempo del Fin/reptilianos-consejo-13.html" },
      { texto: "Líneas de Sangre Illuminati", href: "/page/Tiempo del Fin/lineas-sangre-illuminati.html" },
    ],
  },
  {
    titulo: "Época de Jesús",
    enlaces: [
      { texto: "Estudio Contemporáneo", href: "/page/Época de Jesús/estudio-contemporaneo.html" },
      { texto: "Contexto Histórico", href: "/page/Época de Jesús/contexto-historico.html" },
      { texto: "Grupos religiosos", href: "/page/Época de Jesús/grupos-religiosos.html" },
      { texto: "Estudios de Contexto", href: "/page/Época de Jesús/recursos-academicos.html" },
      { texto: "Apología Cristiana", href: "/page/Época de Jesús/apologia-cristiana.html" },
    ],
  },
  {
    titulo: "Estudios Bíblicos",
    enlaces: [
      { texto: "Doctrina Básica", href: "/page/Estudios Bíblicos/doctrina-basica.html" },
      { texto: "Doctrina intermedia", href: "/page/Estudios Bíblicos/doctrina-intermedia.html" },
      { texto: "Doctrina Avanzada", href: "/page/Estudios Bíblicos/doctrina-avanzada.html" },
      { texto: "Revelación del Espíritu", href: "/page/Estudios Bíblicos/revelacion-espiritu.html" },
      { texto: "Devocionales", href: "/page/Estudios Bíblicos/devocionales.html" },
      { texto: "El Águila y los Cinco Ministerios", href: "/page/Estudios Bíblicos/aguila-cinco-ministerios.html" },
    ],
  },
]
