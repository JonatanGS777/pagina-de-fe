/*
 * Texto de la página Sectas anticristianas, copiado tal cual de la página original
 * (page/Falsas Doctrinas/sectas-anticristianas.html), sin añadir ni cambiar nada.
 * Marcas: **negrita** (la página vieja usaba <strong> en las observaciones).
 */

export interface Grupo {
  id: string
  nombre: string
  puntos: string[]
  info: string
}

export const TITULO = 'Sectas anticristianas'
export const LEMA =
  'Información sobre 15 grupos religiosos cuyas enseñanzas contradicen los principios fundamentales del protestantismo bíblico'
export const AVISO =
  'Esta información se presenta con propósito educativo. Cada individuo tiene libertad de creer o no la información presentada.'

export const INFO_TITULO = 'Información adicional:'

export const GRUPOS: Grupo[] = [
  {
    id: 'testigos-de-jehova',
    nombre: 'Testigos de Jehová',
    puntos: ['Niegan la Trinidad y la deidad plena de Cristo.', 'Enseñan que Jesús es el arcángel Miguel.'],
    info: 'Fundados por Charles Taze Russell en 1870, publican la revista "La Atalaya" y su propia traducción de la Biblia (Traducción del Nuevo Mundo). Rechazan transfusiones de sangre y celebraciones como Navidad y cumpleaños por considerarlas paganas.',
  },
  {
    id: 'santos-de-los-ultimos-dias',
    nombre: 'Iglesia de Jesucristo de los Santos de los Últimos Días (mormones)',
    puntos: [
      'Creen en la exaltación de los hombres como dioses.',
      'Aceptan el Libro de Mormón como Escritura inspirada.',
    ],
    info: 'Fundada por Joseph Smith en 1830, quien afirmó recibir revelaciones del ángel Moroni. Además del Libro de Mormón, consideran autoritativos "Doctrina y convenios" y "La perla de gran precio". Practican bautismos por los muertos.',
  },
  {
    id: 'ciencia-cristiana',
    nombre: 'Ciencia Cristiana',
    puntos: [
      'Niegan la realidad del pecado, la enfermedad y la muerte.',
      'Rechazan la expiación sustitutiva de Cristo.',
    ],
    info: 'Fundada por Mary Baker Eddy en 1879. Su texto principal es "Ciencia y salud con clave de las Escrituras". Enseñan que la enfermedad es una ilusión que puede superarse con la comprensión espiritual correcta, por lo que rechazan frecuentemente los tratamientos médicos convencionales.',
  },
  {
    id: 'iglesia-de-la-unificacion',
    nombre: 'Iglesia de la Unificación (moonies)',
    puntos: [
      'Fundada por Sun Myung Moon, quien afirmaba ser el nuevo mesías.',
      'Enseñanza contraria a la suficiencia de la obra de Cristo.',
    ],
    info: 'Establecida en Corea del Sur en 1954. Su texto sagrado es "El principio divino". Sus miembros son conocidos por sus matrimonios masivos arreglados. Combina elementos del cristianismo con conceptos del confucianismo y otras tradiciones orientales.',
  },
  {
    id: 'gnosticismo-moderno',
    nombre: 'Gnosticismo moderno',
    puntos: [
      'Niegan la encarnación real y la humanidad de Cristo.',
      'Proponen la salvación por medio del conocimiento esotérico.',
    ],
    info: 'Incluye movimientos como la rosacruz y algunos aspectos de la Nueva Era. Sostiene que existe un conocimiento secreto que libera al espíritu humano del mundo material, considerado como imperfecto o malvado. Combina elementos cristianos con filosofías esotéricas.',
  },
  {
    id: 'unidad-de-las-religiones',
    nombre: 'Unidad de todas las religiones / Universalismo unitario',
    puntos: ['Niegan la exclusividad de Cristo como medio de salvación.', 'Rechazan el juicio eterno y el infierno.'],
    info: 'El unitarismo rechaza la Trinidad, mientras que el universalismo afirma que todas las personas serán finalmente reconciliadas con Dios. La Asociación Universalista Unitaria actual (formada en 1961) promueve la búsqueda espiritual personal sin adherirse a un credo específico.',
  },
  {
    id: 'nueva-era',
    nombre: 'Nueva era (New Age)',
    puntos: ['Funde elementos orientales, el ocultismo y el panteísmo.', 'Promueve la divinización del ser humano.'],
    info: 'Movimiento espiritual occidental surgido en la década de 1970. Incorpora elementos como la astrología, la cristaloterapia, la meditación trascendental y las canalizaciones. Difunde la idea de una "era de Acuario" en la que la humanidad alcanzaría una nueva conciencia espiritual.',
  },
  {
    id: 'iglesia-de-la-cienciologia',
    nombre: 'Iglesia de la Cienciología',
    puntos: [
      'Enseñanzas esotéricas, centradas en la "limpieza" espiritual mediante técnicas psicológicas.',
      'Niega toda doctrina cristiana fundamental.',
    ],
    info: 'Fundada por L. Ron Hubbard en 1954. Su texto principal es "Dianética". Utiliza un proceso llamado "auditing" para eliminar "engramas" (traumas mentales). Sus enseñanzas avanzadas incluyen una cosmología que involucra a un gobernante galáctico llamado Xenu.',
  },
  {
    id: 'raelismo',
    nombre: 'Raelismo',
    puntos: [
      'Cree que los humanos fueron creados por extraterrestres (Elohim).',
      'Niega la creación divina y la revelación bíblica.',
    ],
    info: 'Fundado por Claude Vorilhon (Raël) en 1974, quien afirma haber sido contactado por extraterrestres. Reinterpreta los textos religiosos como malentendidos de tecnología alienígena avanzada. Promueve la clonación humana como medio para alcanzar la inmortalidad.',
  },
  {
    id: 'movimiento-gnostico-moderno',
    nombre: 'Movimiento gnóstico moderno',
    puntos: [
      'Reinterpreta a Cristo como un maestro iluminado, no como Dios encarnado.',
      'Rechaza la Biblia como revelación exclusiva de Dios.',
    ],
    info: 'Reavivamiento contemporáneo de antiguas enseñanzas gnósticas. Promovido por figuras como Samael Aun Weor. Combina elementos esotéricos, astrología, alquimia espiritual y prácticas de meditación. Enseña que la salvación viene por el autoconocimiento.',
  },
  {
    id: 'iglesia-mundial-de-dios',
    nombre: 'Iglesia Mundial de Dios (antigua línea de Herbert W. Armstrong)',
    puntos: [
      'Enseñanzas heréticas sobre el plan de salvación y el sábado.',
      'Enseñaban antiguamente un semiarrianismo.',
    ],
    info: 'Fundada por Herbert W. Armstrong en 1933. Publicaba la revista "The Plain Truth". Después de la muerte de Armstrong en 1986, la organización principal rechazó muchas de sus enseñanzas heterodoxas, aunque varias organizaciones derivadas mantienen las doctrinas originales.',
  },
  {
    id: 'espiritismo',
    nombre: 'Espiritismo (p. ej., Allan Kardec)',
    puntos: [
      'Niega las doctrinas del juicio, del infierno y de la salvación por gracia.',
      'Promueve el contacto con los muertos, prohibido en la Biblia.',
    ],
    info: 'Sistematizado por Allan Kardec (Hippolyte Léon Denizard Rivail) en el siglo XIX. Sus textos principales incluyen "El libro de los espíritus" y "El Evangelio según el espiritismo". Enseña la reencarnación como medio de progresión espiritual y la comunicación con espíritus mediante médiums.',
  },
  {
    id: 'iglesia-de-dios-smm',
    nombre: 'Iglesia de Dios Sociedad Misionera Mundial',
    puntos: ['Enseña que Dios es una mujer (dios madre).', 'Tiene prácticas autoritarias y doctrinas no bíblicas.'],
    info: 'Fundada en Corea del Sur por Ahn Sahng-hong en 1964. Después de su muerte, Zhang Gil-jah fue presentada como "Dios Madre". Enfatizan la celebración de festividades del Antiguo Testamento y rechazan la celebración del domingo, promoviendo el sábado como día de adoración.',
  },
  {
    id: 'nacion-del-islam',
    nombre: 'Nación del Islam',
    puntos: [
      'Rechaza la divinidad de Cristo.',
      'Fusiona el islam con elementos raciales y políticos antagónicos al evangelio.',
    ],
    info: 'Fundada por Wallace Fard Muhammad en 1930 y desarrollada por Elijah Muhammad. Enseña que los negros son la raza original y superior. Difiere significativamente del islam tradicional. Figuras prominentes incluyen a Malcolm X (quien posteriormente se convirtió al islam sunita) y Louis Farrakhan.',
  },
  {
    id: 'movimiento-humanista-secular',
    nombre: 'Movimiento humanista secular',
    puntos: [
      'Aunque no es una secta religiosa formal, propone una cosmovisión atea.',
      'Niega toda necesidad de Dios o salvación.',
    ],
    info: 'Consolidado con el "Manifiesto humanista" (1933) y sus sucesivas actualizaciones. Promueve la razón, la ciencia y la ética secular sin referencia a creencias sobrenaturales. Organizaciones como la Asociación Humanista Americana y la Unión Ética promueven esta visión del mundo.',
  },
]

export const OBSERVACIONES = {
  titulo: 'Observaciones',
  solas: ['Sola scriptura', 'Sola fide', 'Sola gratia', 'Solus Christus', 'Soli Deo gloria'],
  puntos: [
    'Estas agrupaciones están **catalogadas como sectas o movimientos pseudocristianos** porque **usan lenguaje bíblico o cristiano** pero **niegan doctrinas centrales del evangelio bíblico**.',
    'Desde una perspectiva protestante clásica (sola Scriptura, sola fide, sola gratia, solus Christus, soli Deo gloria), estos grupos **violan uno o más pilares fundamentales** de la fe.',
  ],
}
