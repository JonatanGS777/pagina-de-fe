/*
 * Lo que la página nueva añade a la vieja. No hay texto doctrinal propio: los versículos son Reina-Valera 1960
 * copiados de Bible Gateway (18 de diciembre de 2026) y el mapa usa los títulos de cada página.
 */

/** Marcos 13:35 da nombre a las cuatro partes de la página. */
export const MARCOS = {
  texto:
    'Velad, pues, porque no sabéis cuándo vendrá el señor de la casa; si al anochecer, o a la medianoche, o al canto del gallo, o a la mañana;',
  cita: 'Marcos 13:35',
} as const

export type IdVigilia = 'anochecer' | 'medianoche' | 'gallo' | 'manana'

/** Cada vigilia toma sus palabras tal cual del versículo. */
export const VIGILIAS: { id: IdVigilia; nombre: string }[] = [
  { id: 'anochecer', nombre: 'al anochecer' },
  { id: 'medianoche', nombre: 'a la medianoche' },
  { id: 'gallo', nombre: 'al canto del gallo' },
  { id: 'manana', nombre: 'a la mañana' },
]

export const DERECHOS_RVR1960 =
  'Reina-Valera 1960 ® © Sociedades Bíblicas en América Latina, 1960. Renovado © Sociedades Bíblicas Unidas, 1988. Utilizado con permiso.'

/**
 * Citas de las preguntas frecuentes cuyo texto no está escrito en la página. La clave es la cita tal como
 * aparece en la respuesta; «Apocalipsis 20» muestra los versículos del milenio (20:4-6).
 */
export const VERSICULOS: Record<string, { cita: string; versos: { n: number; texto: string }[] }> = {
  '1 Tesalonicenses 4:16-17': {
    cita: '1 Tesalonicenses 4:16-17',
    versos: [
      {
        n: 16,
        texto:
          'Porque el Señor mismo con voz de mando, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero.',
      },
      {
        n: 17,
        texto:
          'Luego nosotros los que vivimos, los que hayamos quedado, seremos arrebatados juntamente con ellos en las nubes para recibir al Señor en el aire, y así estaremos siempre con el Señor.',
      },
    ],
  },
  'Apocalipsis 20': {
    cita: 'Apocalipsis 20:4-6',
    versos: [
      {
        n: 4,
        texto:
          'Y vi tronos, y se sentaron sobre ellos los que recibieron facultad de juzgar; y vi las almas de los decapitados por causa del testimonio de Jesús y por la palabra de Dios, los que no habían adorado a la bestia ni a su imagen, y que no recibieron la marca en sus frentes ni en sus manos; y vivieron y reinaron con Cristo mil años.',
      },
      {
        n: 5,
        texto:
          'Pero los otros muertos no volvieron a vivir hasta que se cumplieron mil años. Esta es la primera resurrección.',
      },
      {
        n: 6,
        texto:
          'Bienaventurado y santo el que tiene parte en la primera resurrección; la segunda muerte no tiene potestad sobre estos, sino que serán sacerdotes de Dios y de Cristo, y reinarán con él mil años.',
      },
    ],
  },
  'Hechos 17:11': {
    cita: 'Hechos 17:11',
    versos: [
      {
        n: 11,
        texto:
          'Y estos eran más nobles que los que estaban en Tesalónica, pues recibieron la palabra con toda solicitud, escudriñando cada día las Escrituras para ver si estas cosas eran así.',
      },
    ],
  },
}

/** Enlace propio de cada pregunta frecuente, en el mismo orden que la página vieja. */
export const ANCLAS_PREGUNTAS = ['fecha', 'rapto', 'vida-diaria', 'milenio', 'falsas-ensenanzas'] as const

/** Recursos quitados por decisión del usuario: el «Próximamente» sin enlace y el PDF de Daniel que archive.org retiró. */
export const RECURSOS_QUITADOS = [
  '#',
  'https://ia801604.us.archive.org/16/items/ProfeciasDelLibroDeDaniel/01%20-%20Cartilla%20de%20las%20Profecías%20del%20libro%20de%20Daniel.pdf',
]

/** Qué abre cada recurso, por su dirección. */
export function tipoDeRecurso(href: string): 'PDF' | 'Video' {
  return /youtube\.com|youtu\.be/.test(href) ? 'Video' : 'PDF'
}

const TF = '/page/Tiempo del Fin'

/** Las páginas de la sección con su título, agrupadas como están en las carpetas. */
export const MAPA: { grupo: string; paginas: { titulo: string; href: string }[] }[] = [
  {
    grupo: 'Fundamentos',
    paginas: [
      { titulo: 'Base profética', href: `${TF}/fundamentos/base-profetica.html` },
      { titulo: 'El retorno de Cristo', href: `${TF}/fundamentos/retorno-cristo.html` },
      { titulo: 'El plan divino a través de las edades', href: `${TF}/fundamentos/plan-divino.html` },
    ],
  },
  {
    grupo: 'Estudio',
    paginas: [
      { titulo: 'Escatología protestante', href: `${TF}/escatologia.html` },
      { titulo: 'Profecías bíblicas cumplidas', href: `${TF}/profecias-cumplidas.html` },
    ],
  },
  {
    grupo: 'Análisis escatológico',
    paginas: [
      { titulo: 'Avivamientos recientes', href: `${TF}/analisisescatologico/conversiones.html` },
      {
        titulo: 'Crisis económica global y el sistema financiero profetizado',
        href: `${TF}/analisisescatologico/economiaglobal.html`,
      },
      { titulo: 'Ezequiel 34: los masones impíos gobernando Israel', href: `${TF}/analisisescatologico/eze34.html` },
      { titulo: 'Mapa de mártires', href: `${TF}/analisisescatologico/persecusion.html` },
      { titulo: 'La marca de la bestia', href: `${TF}/analisisescatologico/tecnologia.html` },
      { titulo: 'El Tercer Templo', href: `${TF}/analisisescatologico/tercertemplo.html` },
    ],
  },
  {
    grupo: 'Actualidad',
    paginas: [
      { titulo: 'Noticias del fin de los tiempos', href: `${TF}/noticias-fin.html` },
      { titulo: 'El nuevo orden mundial', href: `${TF}/nuevo-orden-mundial.html` },
      { titulo: 'Los reptilianos y el Consejo de los 13', href: `${TF}/reptilianos-consejo-13.html` },
      { titulo: 'Las 13 líneas de sangre Illuminati', href: `${TF}/lineas-sangre-illuminati.html` },
    ],
  },
]

/**
 * Parte una respuesta en trozos de texto y citas con versículo, para poder tocarlas.
 * «Apocalipsis 20» no debe tomar «Apocalipsis 20:…» de otra cita; aquí no pasa, pero se exige el final de palabra.
 */
export function partirCitas(texto: string): ({ tipo: 'texto'; valor: string } | { tipo: 'cita'; valor: string })[] {
  const claves = Object.keys(VERSICULOS).map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const patron = new RegExp(`(${claves.join('|')})(?![\\d:])`, 'g')
  const trozos: ({ tipo: 'texto'; valor: string } | { tipo: 'cita'; valor: string })[] = []
  let ultimo = 0
  for (const m of texto.matchAll(patron)) {
    if (m.index > ultimo) trozos.push({ tipo: 'texto', valor: texto.slice(ultimo, m.index) })
    trozos.push({ tipo: 'cita', valor: m[0] })
    ultimo = m.index + m[0].length
  }
  if (ultimo < texto.length) trozos.push({ tipo: 'texto', valor: texto.slice(ultimo) })
  return trozos
}
