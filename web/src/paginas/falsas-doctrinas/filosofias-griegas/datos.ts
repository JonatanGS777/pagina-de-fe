/*
 * Texto de la página Filosofías griegas, tomado de la página original sin añadir contenido.
 * Marcas dentro del texto:
 *   *logos*               palabra griega (cursiva en rojo)
 *   [[teoria-ideas|teoría de las ideas]]   término con nota
 */

export const INTRODUCCION = [
  'La interacción entre la filosofía griega y la fe judeocristiana constituye uno de los encuentros culturales e intelectuales más trascendentales en la configuración del pensamiento occidental. Durante el período helenístico y romano (siglos III a. C. al V d. C.), las corrientes filosóficas griegas (principalmente el platonismo, neoplatonismo, epicureísmo y estoicismo) ejercieron una influencia determinante en la hermenéutica escritural y el desarrollo sistemático de la teología cristiana primitiva.',
  'El presente estudio examina metódicamente la incorporación de estos sistemas filosóficos en el pensamiento bíblico, analizando su doble impacto: por un lado, como instrumentos que enriquecieron y profundizaron la comprensión teológica; por otro, como elementos que ocasionalmente desviaron la interpretación de sus raíces hermenéuticas hebreas originales. La investigación aborda tanto el análisis textual de pasajes bíblicos que evidencian esta interacción conceptual, como el examen de los procesos históricos y contextuales que facilitaron este diálogo entre revelación y razón filosófica.',
]

export const NOTAS: Record<string, string> = {
  'teoria-ideas':
    'Según Platón, las ideas o formas son realidades inmateriales, eternas y perfectas que constituyen la verdadera realidad.',
}

export interface Escuela {
  id: string
  nombre: string
  lema: string
  /** Fundador y años, tal como aparecen en el texto. */
  fundador: string
  imagen: string
  parrafos: string[]
  verso: { texto: string; cita: string }
  comentario: string
}

export const ESCUELAS: Escuela[] = [
  {
    id: 'platonismo',
    nombre: 'Platonismo',
    lema: 'El mundo de las ideas y el dualismo cuerpo-alma',
    fundador: 'Platón (427-347 a. C.)',
    imagen: '/page/Falsas Doctrinas/images/platonismo.webp',
    parrafos: [
      'El platonismo, fundado por Platón (427-347 a. C.), propone la existencia de dos realidades: el mundo sensible (material y cambiante) y el mundo inteligible (eterno e inmutable). Esta filosofía estableció un dualismo entre el cuerpo como prisión temporal y el alma como entidad inmortal y superior.',
      'En su [[teoria-ideas|teoría de las ideas]], Platón sostenía que lo que percibimos con nuestros sentidos son apenas sombras imperfectas de las formas ideales. Esta concepción influyó profundamente en la interpretación espiritual y alegórica de las Escrituras que desarrollaron los primeros exégetas cristianos.',
    ],
    verso: {
      texto:
        'Ahora vemos por espejo, oscuramente; mas entonces veremos cara a cara. Ahora conozco en parte; pero entonces conoceré como fui conocido.',
      cita: '1 Corintios 13:12',
    },
    comentario:
      'Este dualismo platónico entre lo material e inmaterial fue interpretado por muchos padres de la Iglesia como compatible con la distinción bíblica entre espíritu y carne, aunque la visión hebrea original era más unitaria.',
  },
  {
    id: 'neoplatonismo',
    nombre: 'Neoplatonismo',
    lema: 'La emanación divina y la jerarquía espiritual',
    fundador: 'Plotino (205-270 d. C.)',
    imagen: '/page/Falsas Doctrinas/images/neoplatonismo.webp',
    parrafos: [
      'El neoplatonismo, desarrollado principalmente por Plotino (205-270 d. C.), tomó las ideas de Platón y las reformuló en un sistema que enfatizaba la emanación del mundo desde el Uno (la divinidad suprema). Esta filosofía proponía una jerarquía descendente de realidades: el Uno, el Intelecto, el Alma y, finalmente, el mundo material.',
      'Esta visión jerárquica influyó en la concepción cristiana de los ángeles y la estructura del cosmos, así como en la interpretación mística de la relación entre Dios y la creación. Pensadores cristianos como san Agustín recibieron una profunda influencia del neoplatonismo en su comprensión de Dios como ser supremo inmaterial.',
    ],
    verso: {
      texto:
        'En el principio era el *Logos*, y el *Logos* estaba con Dios, y el *Logos* era Dios. Este estaba en el principio con Dios. Todas las cosas por él fueron hechas, y sin él nada de lo que ha sido hecho, fue hecho.',
      cita: 'Juan 1:1-3',
    },
    comentario:
      'La concepción del *Logos* (Verbo) en el Evangelio de Juan muestra similitudes con ideas neoplatónicas, aunque reinterpretadas desde una perspectiva cristocéntrica única que identifica al *Logos* con Cristo.',
  },
  {
    id: 'epicureismo',
    nombre: 'Epicureísmo',
    lema: 'La búsqueda de la felicidad y la ausencia de temor',
    fundador: 'Epicuro (341-270 a. C.)',
    imagen: '/page/Falsas Doctrinas/images/epicureismo.webp',
    parrafos: [
      'Fundado por Epicuro (341-270 a. C.), el epicureísmo proponía que el objetivo de la vida era alcanzar la *ataraxia* (tranquilidad) y la *aponía* (ausencia de dolor). Para lograrlo, Epicuro recomendaba liberar al ser humano de dos grandes miedos: el temor a los dioses y el temor a la muerte.',
      'A diferencia del hedonismo vulgar, Epicuro abogaba por placeres simples y sostenibles, valorando particularmente la amistad y el conocimiento. Esta filosofía materialista y atomista se enfrentó directamente con el pensamiento cristiano en lo referente a la providencia divina y la inmortalidad del alma.',
    ],
    verso: {
      texto:
        'Entonces los estoicos y los epicúreos entablaron diálogo con él. Algunos decían: «¿Qué querrá decir este charlatán?» Y otros: «Parece ser predicador de divinidades extranjeras». Porque les anunciaba a Jesús y la resurrección.',
      cita: 'Hechos 17:18',
    },
    comentario:
      'Pablo se enfrentó directamente a filósofos epicúreos en el Areópago de Atenas. La negación epicúrea de la intervención divina y de la vida después de la muerte contrastaba fuertemente con el mensaje cristiano de la resurrección, razón por la cual muchos epicúreos rechazaron la predicación de Pablo.',
  },
  {
    id: 'estoicismo',
    nombre: 'Estoicismo',
    lema: 'La vida conforme a la razón y la virtud',
    fundador: 'Zenón de Citio (336-264 a. C.)',
    imagen: '/page/Falsas Doctrinas/images/estoicismo.webp',
    parrafos: [
      'El estoicismo, fundado por Zenón de Citio (336-264 a. C.), defendía que la felicidad se alcanza viviendo de acuerdo con la naturaleza y la razón universal (*logos*). Los estoicos creían en un universo determinado por la providencia divina, donde la virtud y la autodisciplina eran esenciales para alcanzar la verdadera libertad interior.',
      'De todas las escuelas filosóficas griegas, el estoicismo presentaba mayores puntos de convergencia con el cristianismo primitivo. Su énfasis en la virtud, la moderación y la providencia divina resonaba con las enseñanzas éticas cristianas, mientras que su concepción del *logos* como principio ordenador del universo ofrecía un puente conceptual para la comprensión del rol de Cristo.',
    ],
    verso: {
      texto:
        'Todas las cosas me son lícitas, pero no todas convienen; todas las cosas me son lícitas, pero yo no me dejaré dominar de ninguna.',
      cita: '1 Corintios 6:12',
    },
    comentario:
      'La ética de Pablo, con su énfasis en el autocontrol y la moderación, muestra paralelismos con la ética estoica, aunque fundamentada en la gracia divina más que en la autosuficiencia. Algunos eruditos han sugerido que Pablo estaba familiarizado con el estoicismo debido a su educación en Tarso, un centro importante de la filosofía estoica.',
  },
]

export interface Hito {
  titulo: string
  fecha: string
  /** Años para dibujar la escala: negativos antes de Cristo. */
  desde: number
  hasta: number
  texto: string
}

export const CRONOLOGIA: Hito[] = [
  {
    titulo: 'Traducción de la Septuaginta',
    fecha: '250 a. C.',
    desde: -250,
    hasta: -250,
    texto:
      'La traducción de las Escrituras hebreas al griego (Septuaginta) marca el primer contacto significativo entre el pensamiento hebreo y el helenístico. Los traductores utilizaron términos filosóficos griegos para expresar conceptos teológicos hebreos.',
  },
  {
    titulo: 'Filón de Alejandría',
    fecha: '20 a. C.-50 d. C.',
    desde: -20,
    hasta: 50,
    texto:
      'Filósofo judío que intentó armonizar la Torá con el platonismo. Su método alegórico de interpretación y su concepto del *logos* influyeron posteriormente en los padres de la Iglesia y en el Evangelio de Juan.',
  },
  {
    titulo: 'Pablo en el Areópago',
    fecha: '50-60 d. C.',
    desde: 50,
    hasta: 60,
    texto:
      'El discurso de Pablo en Atenas (Hechos 17) representa el primer encuentro directo documentado entre el cristianismo primitivo y la filosofía griega. Pablo se dirige específicamente a estoicos y epicúreos, adaptando su discurso a conceptos comprensibles para su audiencia.',
  },
  {
    titulo: 'Evangelio de Juan',
    fecha: '90-100 d. C.',
    desde: 90,
    hasta: 100,
    texto:
      'El prólogo del Evangelio de Juan introduce el concepto de *logos*, término filosófico conocido por estoicos y platónicos, reinterpretándolo como Cristo encarnado y creando un puente entre la revelación cristiana y el pensamiento griego.',
  },
  {
    titulo: 'Clemente y Orígenes de Alejandría',
    fecha: '150-215 d. C.',
    desde: 150,
    hasta: 215,
    texto:
      'Estos padres de la Iglesia desarrollaron una interpretación alegórica de las Escrituras fuertemente influenciada por el platonismo. Orígenes, en particular, utilizó métodos filosóficos griegos para sistematizar la teología cristiana.',
  },
  {
    titulo: 'San Agustín de Hipona',
    fecha: '354-430 d. C.',
    desde: 354,
    hasta: 430,
    texto:
      'Inicialmente influenciado por el maniqueísmo y luego por el neoplatonismo, Agustín integró elementos de la filosofía platónica en su teología cristiana, particularmente en su concepción de Dios, el alma y la teoría del conocimiento.',
  },
]

export interface Concepto {
  id: string
  nombre: string
  griega: string
  biblica: string
  pasajes: string[]
}

export const CONCEPTOS: Concepto[] = [
  {
    id: 'logos',
    nombre: '*Logos* (razón/verbo)',
    griega:
      'Para los estoicos: principio racional que ordena el cosmos. Para Heráclito: ley universal que gobierna todo cambio.',
    biblica: 'En Juan: Cristo preexistente, agente de la creación y revelación divina encarnada.',
    pasajes: ['Juan 1:1-14', 'Colosenses 1:15-17'],
  },
  {
    id: 'dualismo',
    nombre: 'Dualismo cuerpo-alma',
    griega: 'Platón: el cuerpo como prisión temporal del alma inmortal. La materia como limitación e imperfección.',
    biblica:
      'Reinterpretado como tensión entre carne (tendencia al pecado) y espíritu. El cuerpo no es inherentemente malo sino corrompido por el pecado.',
    pasajes: ['Gálatas 5:16-17', 'Romanos 7:14-25'],
  },
  {
    id: 'pneuma',
    nombre: '*Pneuma* (espíritu/aliento)',
    griega: 'Para los estoicos: fuerza vital material que permea el cosmos como fuego divino.',
    biblica: 'El Espíritu Santo como persona divina. Fuerza transformadora de Dios actuando en los creyentes.',
    pasajes: ['Juan 14:26', 'Hechos 2:1-4'],
  },
  {
    id: 'virtud',
    nombre: 'Virtud (*Areté*)',
    griega: 'Para epicúreos: medio para alcanzar el placer sereno. Para estoicos: bien supremo en sí misma.',
    biblica: 'Transformada en fruto del Espíritu. No depende del esfuerzo humano sino de la gracia.',
    pasajes: ['Gálatas 5:22-23', 'Filipenses 4:8'],
  },
  {
    id: 'inmortalidad',
    nombre: 'Inmortalidad',
    griega: 'Platón: inherente al alma racional que existe antes y después de su unión con el cuerpo.',
    biblica:
      'No inherente al alma humana sino don divino. Enfoque en la resurrección corporal más que en la inmortalidad del alma.',
    pasajes: ['1 Corintios 15:50-54', '1 Timoteo 6:16'],
  },
  {
    id: 'providencia',
    nombre: 'Providencia',
    griega: 'Estoicos: determinismo cósmico. El sabio acepta el destino con ecuanimidad.',
    biblica: 'Plan divino personal y relacional. Dios interviene activamente en la historia por amor a la humanidad.',
    pasajes: ['Romanos 8:28', 'Efesios 1:11'],
  },
]

export const ADVERTENCIA = {
  texto:
    'Mirad que nadie os engañe por medio de filosofías y huecas sutilezas, según las tradiciones de los hombres, conforme a los rudimentos del mundo, y no según Cristo.',
  cita: 'Colosenses 2:8',
}

export const CONCLUSIONES = [
  'La relación entre la filosofía helenística y la revelación bíblica presenta una complejidad multidimensional que trasciende la simple asimilación o rechazo. El análisis histórico demuestra que ciertos elementos filosóficos funcionaron efectivamente como «pedagogos» (*paidagōgós*, Gálatas 3:24) que prepararon el terreno conceptual para las verdades cristianas, mientras otros constituyeron desafíos significativos para la integridad doctrinal de la fe apostólica.',
  'La admonición del apóstol Pablo en Colosenses 2:8 contra dejarse «engañar por filosofías y huecas sutilezas» no debe interpretarse como un rechazo categórico del pensamiento filosófico _per se_, sino como una advertencia contra cualquier sistema epistemológico que desplace la centralidad de Cristo en la cosmovisión cristiana. Esta postura equilibrada permite el diálogo con la filosofía mientras mantiene la primacía de la revelación divina.',
  'Los primeros teólogos cristianos no adoptaron acrítica y pasivamente los conceptos filosóficos griegos, sino que implementaron una transformación hermenéutica profunda a la luz de la revelación cristocéntrica. Un caso paradigmático es la reinterpretación radical del concepto estoico del *logos* en el prólogo joánico, donde adquiere una dimensión personal, encarnacional y salvífica ausente en la concepción helenística.',
  'La intersección histórica entre fe y filosofía establece un precedente metodológico sobre la importancia del diálogo crítico con las corrientes intelectuales de cada época. Si bien la verdad divina puede articularse mediante diversos lenguajes conceptuales culturalmente situados, la cristología y la autoridad escritural deben mantenerse como principios hermenéuticos normativos para cualquier inculturación teológica válida.',
  'El análisis de estas influencias filosóficas en la interpretación bíblica proporciona herramientas hermenéuticas para discernir entre los elementos esenciales de la revelación divina y las formulaciones culturalmente contingentes mediante las cuales se ha expresado a lo largo de la historia eclesiástica. Esta distinción crítica contribuye al desarrollo de una fe teológicamente fundamentada, históricamente informada y reflexivamente articulada, capaz de mantener un diálogo fructífero con el pensamiento contemporáneo.',
]

/** Posición de un año en la escala de la cronología, de 0 a 1. */
export const ESCALA = { desde: -300, hasta: 450 }
export function enEscala(anio: number): number {
  return (anio - ESCALA.desde) / (ESCALA.hasta - ESCALA.desde)
}

/** «-250» → «250 a. C.»; «50» → «50 d. C.». */
export function etiquetaAnio(anio: number): string {
  return anio < 0 ? `${-anio} a. C.` : anio === 0 ? '1 d. C.' : `${anio} d. C.`
}

export type Trozo =
  { tipo: 'texto' | 'griego' | 'cursiva'; texto: string } | { tipo: 'nota'; clave: string; texto: string }

const MARCAS = /\[\[([^\]|]+)\|([^\]]+)\]\]|\*([^*]+)\*|_([^_]+)_/g

export function trozos(texto: string): Trozo[] {
  const salida: Trozo[] = []
  let desde = 0
  for (const m of texto.matchAll(MARCAS)) {
    if (m.index > desde) salida.push({ tipo: 'texto', texto: texto.slice(desde, m.index) })
    if (m[1]) salida.push({ tipo: 'nota', clave: m[1], texto: m[2] })
    else if (m[3]) salida.push({ tipo: 'griego', texto: m[3] })
    else salida.push({ tipo: 'cursiva', texto: m[4] })
    desde = m.index + m[0].length
  }
  if (desde < texto.length) salida.push({ tipo: 'texto', texto: texto.slice(desde) })
  return salida
}
